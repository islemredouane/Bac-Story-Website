/**
 * Cloudflare Pages Function — /api/upload
 * ==========================================
 * POST  → GAS proxy  (initiateUpload / completeUpload / submitWithLink)
 * PUT   → Drive proxy (resumable chunk upload / range query)
 *
 * The browser cannot PUT directly to googleapis.com from bac-story.com
 * because the server-created Drive resumable session URL does not carry
 * CORS headers for cross-origin browser access.  Routing every PUT
 * through this function eliminates the CORS problem entirely.
 */

const ORIGIN = 'https://www.bac-story.com';

const CORS = {
  'Access-Control-Allow-Origin':  ORIGIN,
  'Access-Control-Allow-Methods': 'POST, PUT, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Content-Range, X-Drive-Session-Url',
  'Access-Control-Expose-Headers': 'Range',
  'Access-Control-Max-Age': '86400',
};

// Errors must carry a real HTTP status (4xx/5xx). The browser code decides "chunk accepted /
// upload finished / failed" from the status alone, so an error sent as 200 looked like success.
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });
}

export async function onRequest(context) {
  const { request, env } = context;
  const method = request.method.toUpperCase();

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS });
  }

  // ── PUT: proxy a resumable-upload chunk (or range query) to Google Drive ──
  if (method === 'PUT') {
    const sessionUrl = (request.headers.get('X-Drive-Session-Url') || '').trim();

    if (!sessionUrl.startsWith('https://www.googleapis.com/upload/drive/')) {
      return jsonResponse({ success: false, code: 'bad_session', error: 'Invalid or missing Drive session URL' }, 400);
    }

    // Only the two shapes the page sends: "bytes START-END/TOTAL" (a chunk) and "bytes */TOTAL"
    // (a status query). A chunk is at most 8 MB, so the proxy cannot be used as a free relay.
    const contentRange = request.headers.get('Content-Range') || '';
    const m = /^bytes (?:(\d+)-(\d+)|\*)\/(\d+)$/.exec(contentRange);
    if (!m) {
      return jsonResponse({ success: false, code: 'bad_range', error: 'Invalid Content-Range' }, 400);
    }
    if (m[1] !== undefined && Number(m[2]) - Number(m[1]) + 1 > 8 * 1024 * 1024) {
      return jsonResponse({ success: false, code: 'chunk_too_big', error: 'Chunk too large' }, 413);
    }

    const driveHeaders = { 'Content-Range': contentRange };

    try {
      const driveResp = await fetch(sessionUrl, {
        method: 'PUT',
        headers: driveHeaders,
        body: request.body,
        // Drive answers 308 ("chunk saved, send more") with no Location header; never follow it.
        redirect: 'manual',
        // duplex needed in some runtimes when piping a streaming body
        duplex: 'half',
      });

      // Forward headers the client actually needs
      const respHeaders = { ...CORS, 'Cache-Control': 'no-store' };
      const range = driveResp.headers.get('Range');
      if (range) respHeaders['Range'] = range;

      // Pass Drive's status + body straight through
      // 308 → chunk accepted (empty body, Range header carries offset)
      // 200/201 → upload complete (body is JSON with .id)
      return new Response(driveResp.body, {
        status: driveResp.status,
        headers: respHeaders,
      });
    } catch (err) {
      return jsonResponse({ success: false, code: 'drive_unreachable', error: 'Drive proxy error' }, 502);
    }
  }

  // ── POST: forward to Google Apps Script backend ───────────────────────────
  if (method !== 'POST') {
    return jsonResponse({ success: false, code: 'method', error: 'Method not allowed' }, 405);
  }

  const GAS_URL = env.APPS_SCRIPT_URL_CONTRIBUTE;
  if (!GAS_URL || !GAS_URL.startsWith('https://script.google.com')) {
    console.error('upload: APPS_SCRIPT_URL_CONTRIBUTE is missing or invalid');
    return jsonResponse({ success: false, code: 'not_configured', error: 'Backend API not configured' }, 503);
  }

  let bodyText;
  try {
    bodyText = await request.text();
  } catch (e) {
    return jsonResponse({ success: false, code: 'bad_body', error: 'Could not read request body' }, 400);
  }
  if (!bodyText || bodyText.length > 8192) {
    return jsonResponse({ success: false, code: 'bad_body', error: 'Payload too large or empty' }, 413);
  }

  // Check the request here, so junk never reaches the Apps Script quota.
  let payload;
  try { payload = JSON.parse(bodyText); } catch (e) { payload = null; }
  const ACTIONS = ['initiateUpload', 'completeUpload', 'submitWithLink'];
  if (!payload || typeof payload !== 'object' || !ACTIONS.includes(payload.action)) {
    return jsonResponse({ success: false, code: 'bad_action', error: 'Unknown action' }, 400);
  }
  if (payload.action !== 'completeUpload') {
    const email = String(payload.email || '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return jsonResponse({ success: false, code: 'bad_email', error: 'Invalid email' }, 400);
    }
    if (!String(payload.name || '').trim() || String(payload.name).length > 120 ||
        !String(payload.subject || '').trim() || String(payload.subject).length > 120) {
      return jsonResponse({ success: false, code: 'bad_fields', error: 'Invalid name or subject' }, 400);
    }
  }
  if (payload.action === 'submitWithLink' && !/^https?:\/\/\S{4,2000}$/i.test(String(payload.fileLink || ''))) {
    return jsonResponse({ success: false, code: 'bad_link', error: 'Invalid link' }, 400);
  }
  if (payload.action === 'initiateUpload' && !(Number(payload.fileSize) > 0 && Number(payload.fileSize) <= 1024 * 1024 * 1024)) {
    return jsonResponse({ success: false, code: 'bad_size', error: 'Invalid file size' }, 400);
  }

  try {
    const gasResponse = await fetch(GAS_URL, { method: 'POST', body: bodyText, redirect: 'follow' });
    const responseText = await gasResponse.text();
    let result = null;
    try { result = JSON.parse(responseText); } catch (e) { /* not JSON, handled below */ }

    if (result && typeof result === 'object') {
      return jsonResponse(result, result.success === false ? 502 : 200);
    }

    // Not JSON. An Apps Script deployment that is deleted, not shared with "Anyone", or over its quota
    // answers with a Google HTML page (a login page can even be HTTP 200), never with our JSON.
    // Keep the facts in the Cloudflare function log, so the cause is visible, instead of guessing.
    console.error('upload: backend sent a non-JSON answer', gasResponse.status, gasResponse.headers.get('content-type'), responseText.slice(0, 200).replace(/\s+/g, ' '));
    const looksLikeHtml = /<\s*(html|!doctype)/i.test(responseText);
    if (gasResponse.ok && !looksLikeHtml) return jsonResponse({ success: true });
    return jsonResponse({ success: false, code: 'backend_bad_response', upstream: gasResponse.status, error: 'Unexpected response from upload database' }, 502);
  } catch (err) {
    console.error('upload: could not reach the Apps Script backend', err && err.message);
    return jsonResponse({ success: false, code: 'backend_unreachable', error: 'Could not reach backend' }, 502);
  }
}
