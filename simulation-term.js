/* ============================================
   FIRST-TERM EXAMS (اختبارات الفصل الأول) — data only.
   Loaded before simulation.js, which attaches this to examData.

   How to add a paper:
     T(label, examDriveId, solutionDriveId, minutes, sourceName)
   and push it into simTermData[<stream key>][<subject name>].

   Stream keys:  math, science, tech_elec, tech_civil, tech_mech, tech_process,
                 management, literature, lang_german, lang_spanish, lang_italian
   Subject name: exactly as written in examData (e.g. "الرياضيات", "العلوم الطبيعية").
   minutes:      the paper's duration (omit / null = 120). Students can still adjust it ±15.
   sourceName:   shown as a small tag on the card (school, teacher...). Optional.

   Every paper below is a real first-term paper (source: نافع ²⁷, except the two English papers by الأستاذة سلسبيل, which have no solution).
   Durations are the ones written on each paper; two math papers (math 02, science 01) and one SVT paper (ع تج 07) print none, so they use 120. Physics papers all print theirs.
   ============================================ */
const simTermPU = id => `https://drive.google.com/file/d/${id}/preview`;
const T = (label, examId, solId, minutes, sourceName) => ({
    label,
    source: 'term',
    sourceLabel: sourceName || '',
    examUrl: simTermPU(examId),
    solutionUrl: solId ? simTermPU(solId) : null,
    duration: minutes || 120
});

const simTermData = {
    math: {
        "الرياضيات": [
            T('اختبار الفصل الأول 01', '1V168BhsVBpUJwJOIlc5TxlNi4Bgi0QtY', '1dEVMZg7p9l8hk9XmnTHBnqyJHcbqFWTh', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1BwH3dC9qZdhBsuUMG8JRlv-Ad1KL9AzD', '1y-VcK9H5dmUItvWGpeul4xWiDVNERKiH', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1j7zFsrYhbuqdTWsC1a3ftFsjqRiHr0Mg', '1JCJK7xN6orR_tih_18xoV2a99XbF2_Rb', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1ir5Dwa2XLAGeAYb_W90HyhcNXXM7JPw7', '1AYdlpNj53JvqQYs-etBXqObAimwgpKF_', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1UwNI3c5TITtgP7GFDh4EqqkleVMl_NZA', '1vigN9cJZVVDmrZ8OBdw1LeStfSTyFRtp', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '18uhxhxx-sVJ6kFuS2bIL067UWG7k97kb', '1byWrg4AR8OKI4_zPjAzEoYJs11xOAc3S', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '1L3-D-VAvrkweXmpOZvW-sVMybFdB4mOg', '1UmM_6k6MctvSBGkbnrhUdJWxfUBnusnm', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1CY4SC37A4-SXuH2r5pUEqj9gahMU3d9-', '1gRkgRATbQGrkyCOb84ut8hugU5gE9dxX', 150, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1_J1Tb-oDNbdJCIAYNcWcyTggtbN-CBMM', '1Rx6a28vggVP5Nc8-wFjBSx15Xn9IW0Mt', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '1MiPPszihgyF8mVht_q8VXPQw0qh0fmN4', '1fzzeFwIkASu-lnahnHHj5TzKuIDw1KEV', 120, 'نافع ²⁷')
        ],
        "العلوم الفيزيائية": [
            T('اختبار الفصل الأول 01', '1Wnaf3dGnUKsxC7qHe_lBMM2mrspIF8_c', '119ImWopi8NPb4U36degZbdHOlqZJBuLw', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1EAR91GN9L9E4rc_hY5aJdH1UclWfJL43', '1vXPMIpw0LiScT6xx8tMcyHEJ3Ol8MDCW', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1YSFSM3ijp7MY5O1wXPmj_3uSm4nsoPiW', '1_3vy0-4kvw5_qq2xG62rNFSJHcq5SU68', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1YtBtZQ8ainMgSXdXg1HC-2GLImrnPBCj', '1cpHxLlr0YxtK7BGetrl14cD-I-QNJnaq', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1ea7idj46E5t0cTuRsAB1tU0KGd459sLe', '1U8n-aRZH5PlfBPEwyvHGpkl5oxB8acjo', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1s8XY7KVhAZCq2KMcVSGw23Ojb2mliWso', '1TdBvkeHRLNBJWB3wuFTu4CvY5h9RA2s9', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '1KEm0j3UwI3cTbdeoVhq7cVB47PP8M884', '1vH-NPCPM0sEHKIs3UcC8IbIqfISw1VUd', 150, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1qzYJ7ASbnkRst15CRGfnlgoltInyuawB', '1v-LwlUaLMU63RwtqvNTccJG2DlpDNGvr', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1jTy3Yw0PcZLWgCdGlXZGK_uQEuu6xTRI', '1IlqUcMA81iTa2TKnYPJvuhPJz83HgbPy', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '1mdDBLwhzFY8eaShsCExEXGFHVa5E1_4j', '19nmfF8G57kGMiX--d05VwpuS4QOXjHRY', 120, 'نافع ²⁷')
        ],
        "العلوم الطبيعية": [
            T('اختبار الفصل الأول 01', '1dSEfi-jaqzXWLeUwkZ2qfkCzqKzfSBBC', '1lf-yIlxQj3-p3QV7b2Q64U2bs5570QJQ', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1ktx9CeXHs46qAaQ3S6YOYzKUD5Ro1_V9', '1vecmc0P93uXrn1yDoktzucJ0bvr59KG0', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1xhwXzl2bpTHm2ChvtmtYSYYI9HIu7-aO', '1TZlsZIClXMiJtve3-yis29PqdzVk4uqI', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '19LK0EbMy1KyyQpxqW1IRwxwFIlQN5NKP', '1Ls4Ptu8bv7-z6XYHkXiqGFkiBTCb_6vM', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1xieBQS0qHLQJLAhxi4papWgRNAe7DkWZ', '1-ma1YAjoUIv_gf9ZeNhV5E9d34-1ywMX', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1OvLfQ4veiiksDIDBOoKe7br2jygnDaBJ', '15AU4Ui_q-JwUQadGb78eP5DxBWNLs1_B', 120, 'نافع ²⁷')
        ]
    },
    science: {
        "الرياضيات": [
            T('اختبار الفصل الأول 01', '1_5CtmvC5myNhwwPc-RPB83cQq46yajrZ', '1PeveGI2TNE3DUdFZaBvVAhr19DsRpFs3', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1B9O3qpsOuB_VwFFj0K5gWGMGhHBHmKZK', '1aE7RLFTopZRhNEIC3Br2cj93TZTB2Ikz', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1jeza9vckIaJmJTsSgnBTPzPyrRR4t2RA', '1RKCLSFBVyTv2WgkyGOXZvt5WfwvE2mJ9', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1qfiHdmwp1uRQZt2yrh8rK1ur8ZQojlzj', '11YcJYW9Wqh5OzLOITaNNa7ecW4L0296Z', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1TwIJsHN6Ta5NZog_kYeEfr0_NcQ-XPIS', '1bl-eB7bFBznhpPioAwWpmyR_nhA5oT4h', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1nbNVDFSiW2-pr8CO_KHCaBYxY9435KQo', '1rp6hXv2butxSPA2qo128ovEI6F1j8wTH', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '1HPEjcppILZSlSY9Rql7SWRn0_BgGf8TV', '1tMeveVnenbfVxtVesq-PCRxMRzPB9Xpv', 150, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1Mabf5y48AU8F2PyfqMNwjGlEZy4oSBNU', '1I9rdREMMSxauOEmZHwibzkvb1s68rH7h', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1t01GczjzPh3-rHCj3jXA5yltnzQeVjaw', '1aquk4f23GznYn31mZh9dJOabz19N4H88', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '1v_Bf9tuyjjjI6wqC1Su4oU7xnK17nb6L', '1PRDhB5shn7DpiaSZhIAWVqR1ATvEGvXd', 150, 'نافع ²⁷')
        ],
        "العلوم الفيزيائية": [
            T('اختبار الفصل الأول 01', '1Wnaf3dGnUKsxC7qHe_lBMM2mrspIF8_c', '119ImWopi8NPb4U36degZbdHOlqZJBuLw', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1EAR91GN9L9E4rc_hY5aJdH1UclWfJL43', '1vXPMIpw0LiScT6xx8tMcyHEJ3Ol8MDCW', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1YSFSM3ijp7MY5O1wXPmj_3uSm4nsoPiW', '1_3vy0-4kvw5_qq2xG62rNFSJHcq5SU68', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1YtBtZQ8ainMgSXdXg1HC-2GLImrnPBCj', '1cpHxLlr0YxtK7BGetrl14cD-I-QNJnaq', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1ea7idj46E5t0cTuRsAB1tU0KGd459sLe', '1U8n-aRZH5PlfBPEwyvHGpkl5oxB8acjo', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1s8XY7KVhAZCq2KMcVSGw23Ojb2mliWso', '1TdBvkeHRLNBJWB3wuFTu4CvY5h9RA2s9', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '1KEm0j3UwI3cTbdeoVhq7cVB47PP8M884', '1vH-NPCPM0sEHKIs3UcC8IbIqfISw1VUd', 150, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1qzYJ7ASbnkRst15CRGfnlgoltInyuawB', '1v-LwlUaLMU63RwtqvNTccJG2DlpDNGvr', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1jTy3Yw0PcZLWgCdGlXZGK_uQEuu6xTRI', '1IlqUcMA81iTa2TKnYPJvuhPJz83HgbPy', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '1mdDBLwhzFY8eaShsCExEXGFHVa5E1_4j', '19nmfF8G57kGMiX--d05VwpuS4QOXjHRY', 120, 'نافع ²⁷')
        ],
        "العلوم الطبيعية": [
            T('اختبار الفصل الأول 01', '1rl6DpCBE7fc4Ekt5QI4xUMR3qHsmAiD2', '1weYp9ABR8ZBhbN4qC6QYHMiju2fe155I', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1a7ApzaMBSmxwJDL_3wjYr-LMjUE33tY4', '1o52EWDq_ZEDUYd0_GE-0ogmvTWTrPyEY', 180, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '12Oe1FrU0l75cQck1Hiu4Vx29efEHiSnd', '11OYanSHC9iR0ChYACPkPocOdGb22M5ON', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1yeCRONFwdaws8Gh922lYo4icWb2LYVzW', '1rf0xPasYWZRdqIDK0DpCqx87qDkm66_h', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '16_fZI0IDsg_I-32YzSYNuX4kifwysRP_', '1klLm5GQyoqCghwlKiDEIjhV8U1Nx55I_', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1f0xkNu33XckLcADIo9YfMZn78_RIPklN', '19U2o40thZy-9xSIBCxjqRk0bdXy-ommx', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '1VwXI4k-f4Uetx-Vp8QQYIV5JEe1tZ5Sf', '1TcscPIc4IILxK5dk68LLeQUUbLOFGa-v', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1hJZhS2Vrq4vv6io19-yF1qwzEa_2Q8Ia', '1hewhXaa9knBdTigzpE0OE4xTRbugyFBd', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1HrPrR3b-vyiBDFCRTZW5HnegqFkzdq7V', '14Py0_2NDytOTke1_3ENs3k6JV0bd3bPa', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '1X-DvPv8AgTkdLw5chutbTKPh7g-UtUkT', '19WrBQdhkWuCVG8ypR9ypG02Q-CzJJz9T', 120, 'نافع ²⁷')
        ]
    }
};

const simEnSci = [
            T('موضوع الأستاذة سلسبيل', '1muDeIxSa55bAnRCN4vOzH2M2PKSF-XQ3', null, 120),
            T('اختبار الفصل الأول 01', '1AEDA5CBLmirS1oDbW8tb7VaseBTzqo80', '1Y4gB62h3Umb3bv8llNAypbBFYLRi-Cw2', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '19iyNUgKjj5gdreiVF0io7hd-6GmVeCRi', '1HjAhfiGaA9w5h0tklEGwK1cUvOK3WnjK', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1Ei92Q5EAu-9UqXp_AnBF79n_1s_JifgL', '1Ri847kjJd-o5u-oF7KHKFSA7LA8U5oV4', 60, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1_k55WqDAQuPBfCPxcwV2lSokm50ez9tS', '1B7mHWL_NhctBH83O84JSzWiVV72GywFC', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1RfODNhWBo889UTi7nEcyl_KU1ECMpymZ', '1oI28N5iuY5HnWQOQV-EdVPjkApgNBqUS', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1QH0Mhbvsw_HDW6qm2Drs8PTkGJr15b-7', '1Uw5cTxz8bo4Fkq1264dAJkz38U03YQBQ', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '16me9WmyBMTuOl1ydhGLQf8C-EJbkEGKW', '16Zsp93JBfmEhgYM2pwqJ3cJ28vI47XKG', 60, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1ianzreN9nHfcLuCXOYwMt5OMWzFa1iRs', '1xSnijvFlRFgFfIVzOExOhkpnu6r14AqW', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1tlcxcmqNRKBRs7F3STZn0vE9nYGor1-H', '12So0VmRRt2IFnl4hH43fziBDivAsi7Zy', 60, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '14mlUhsZL_l3icp-3fsJkfSCG11R0OmaO', '1QVewEzhU3ht_ShgH5qS6yXIPUzckASMl', 120, 'نافع ²⁷')
        ];
const simEnLit = [
            T('موضوع الأستاذة سلسبيل', '1jEBJt64tgV6WTDU0A3p6vOx4LmoinhiP', null, 120),
            T('اختبار الفصل الأول 01', '1IcmZZsSAIl778EBLbTrhzHwzfktNbMAx', '1iGy7Tyl-sAMAyJu9JFkytTmaQLBtP_9D', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 02', '1uhL_h4L7cQe625ZrvDF3sIIAHYdnVr2T', '1bv7qtgRmcID6iBbDldBXlE-WZjJkXw_u', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 03', '1xu7Wk2CUH3FiAlVCKzOOMj4SA8KuNc2J', '13R0Jzb9zzaB3nT5VCt_L1j0d2IohJXK1', 150, 'نافع ²⁷'),
            T('اختبار الفصل الأول 04', '1gHgOxVHt6Xc60VXIMnTlpIN_ttH1MXVh', '1QUD17vHtBHs41tCOk1U3u2tg_oxWyXKj', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 05', '1-G5bKz7mzPKKze3Y9o62arryTuj8XIm5', '1HrJLdFkGODh1_7Et5qforN7LOCLMMvE_', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 06', '1ortOG1uVrKRkcBhnIo4MIs43fwmo6cZ9', '1HuzUg5D0OzVWGSD8lsUscNnQxKT2THzE', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 07', '1QZ5bQCeG5HZPT6syaPIubQrSNO6C2WMS', '11sxfQ4I_PF_Lqlwa7VTkx1m-BYJ9V1iO', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 08', '1wOZ1taLXx_6ZOdAMj9HklKn29S_lVh1I', '1fpx99SKZRyFxiIH9YMIIVULnJklaKs-_', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 09', '1tIo6OGz5e6wdmapB4ywQsa71ZCRFKIbe', '1B07c5abRPPzoO4yngs0Jsvt27w_UaAfP', 120, 'نافع ²⁷'),
            T('اختبار الفصل الأول 10', '1fv2tlyHT8mnTRA7cglBZuIw4PIIwbYrF', '19qm1RA1Ubk_BuBBk6eO1L5k-qOOcjJb3', 120, 'نافع ²⁷')
        ];
simTermData.math["اللغة الإنجليزية"] = simEnSci;
simTermData.science["اللغة الإنجليزية"] = simEnSci;
['management'].forEach(k => { simTermData[k] = { "اللغة الإنجليزية": simEnSci }; });
['literature','lang_german','lang_spanish','lang_italian'].forEach(k => { simTermData[k] = { "اللغة الإنجليزية": simEnLit }; });

/* Tech-math streams share the same papers as the math stream */
['tech_elec','tech_civil','tech_mech','tech_process'].forEach(k => { simTermData[k] = { "الرياضيات": simTermData.math["الرياضيات"], "العلوم الفيزيائية": simTermData.math["العلوم الفيزيائية"], "اللغة الإنجليزية": simEnSci }; });

/* العلوم الإسلامية — the same papers for every stream. All ten print a 2-hour duration. */
const simIslam = [
    T('اختبار الفصل الأول 01', '1MpJREu8fHAJ8mUF9YRBgAh9nzl246Y_H', '1d7gwqP9h9KGxrNFJ_6E5rzNvYcdyxR7m', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 02', '1-LVJa8BIsouq8utNB9M3r-4z4qyyu44Q', '1AGF_zug9aXQJUcCfAfY2Ab6FQ34VGy-n', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 03', '1RWAL8VqK0bRGGjoCpEC6ZMrjqkhvKJjm', '1cE_FDuhZXLEG53xT7eKe295kA_1nC0pp', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 04', '1SA9QmFpbcYRn_3YlsX1m1Y7muA5vKJ-R', '1dr9bfzEft8riZJ408clqOaqvRTtZzY9A', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 05', '1SSZzNG7vPe6bCyXAeeXiUqz8vDChOi5a', '1vlbs_0LUW9O1iLH3lzMFmMpdmJUU9hiS', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 06', '1zlTSGqUyI4HRv9AHYPeG3DF8yAP3eVpS', '1AKnJBomBII8G5Vhx7-h76jWP9ymRuXF1', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 07', '1-GMNYsyhV2okxH77vbl_4torx0HYu_px', '1wvIJLXuEOJxQjuIqgyvOvJc73NO6psjZ', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 08', '19RydrPKcw6JNZ-7CMv1Xd6dxnYb43Ypa', '1wDZw8oUsWSRyRTLREds8Uc7_5h8Fio9T', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 09', '1QB2hzUDldWIbLuXzd5C8kfR2hHW57QLU', '1P5H56zzBj7MabXPBTWfH1BEJX-AfPLlC', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 10', '1qdiUccWh7b2B3v4OhFMLLP0f0YieS6LX', '1ZrdTq1GGMnPRzquaX_KQOCfmcRBPjUVP', 120, 'نافع ²⁷')
];
['math','science','tech_elec','tech_civil','tech_mech','tech_process','management','literature','lang_german','lang_spanish','lang_italian'].forEach(k => { (simTermData[k] = simTermData[k] || {})["العلوم الإسلامية"] = simIslam; });

/* الرياضيات — شعبة تسيير واقتصاد. All ten print a 2-hour duration. */
simTermData.management["الرياضيات"] = [
    T('اختبار الفصل الأول 01', '1iYTZ-5VVhu40uaZQ1Ho1HNiahp3swPjp', '1PruQSs83WYjLzz2qTNjN5yVINtbp68P3', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 02', '1qigHpAz-IbgLoP0D-LY-qs_v8o7WntAM', '1InjwkCr054PxOGctjYWpUDQ4ghlINygm', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 03', '1OyALCU_KEl2bWSHjtXnWHrD7yluMjq29', '12D1q1aPAhSX6wdt479b9Vp7uJHOVYlIf', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 04', '1ixTIryCnFzesqk7eWdqqUq2X0Q0c7KqG', '1g-xm4_Dn3UDyUVTIgV5Z0FgfxfLdId5F', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 05', '1P2VDNT3f3ffzpSNolm-ZbEn8OHRJ3dHy', '19uUuWTDpwVaR3f30WqdSR27WnmAo57-U', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 06', '1FO_GPDeFv71C75GLaygkp3MkNXUy2Tq9', '1jb87ykFgKUx5n23Fo90tWQk_bZWyH060', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 07', '1uUrwqNiEBgwHSHtdR8pJjTS3gXnVEtGG', '1Ecc7AOx6SWwGqlGvO6v0kc-Txs1PfbiE', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 08', '11hrYHDvuzs5f8TSYBhr7x_WIpXtXLvYJ', '1PCNbLbg_f2Tk2XayrbXC2xdUw6eLFlu5', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 09', '1257MfG6XRHYyymN7lM_jAE_6UI-DVE3j', '1ihNkogGeEtieNp6zUi2WXgcH9Aq1zHpc', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 10', '1qkeoA3JT5BSOimz1YV1vyaGJg3d46HrL', '1HjGQFjSezLMaKcL0msiviIbnwh25QqLf', 120, 'نافع ²⁷')
];

/* الرياضيات — الشعب الأدبية (آداب وفلسفة + لغات أجنبية): the same papers for the four streams. All ten print a 2-hour duration. */
const simMathLit = [
    T('اختبار الفصل الأول 01', '1HRgTIEPppw063_vafwrZBvYpigM3ck4G', '162RciIEAXSsRnm_tcZsEqhiHUbgKTbBy', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 02', '1zWGaSdqAKf8y0sPpLTc0v4aPmb-eBgfy', '15maxH_Nn9N3qbdkjjXBbmX6KPcLIrZma', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 03', '1RDBLWdOZIdFb2Z_BGwmpT8qWDIBm0thy', '1lwLxmQTczIAHoUR58-JjkQxGfDwm9e7A', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 04', '1blxxdlCm-nxy-b9Op1SYLSrh2lI6MZmU', '1qNSSuH8veHNPUkkboeOPp0UkBNuto7yU', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 05', '1k2RwNzcEw2ZJDzfDZICNFsJoOp4Szz5P', '1BSxB70cXmHxcM-BZ0aGu6IVDkUnTunm0', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 06', '14U4LmK_CAUDNx-kyaqYvvChnOAqkDO33', '1Wq-7seltfIhGXBtLWf8g9_HEdIuj8akj', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 07', '1gFsJlQCjDLNi1ztIeESax-TBkI7A9Leq', '11CGF8A3Mr2EgogAdrzjytzU7mfRUFeDQ', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 08', '11d4Wyxc9a_hk9AL5WzONG0OKH0qaP1p0', '1_sO18CWWp1rE0fvaGZ4hyoiNyJcE51vE', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 09', '1OM43iU49AIlPjNDP5jJtPt1wN21475J4', '1O2RDPDRTjKOike4biVDKwXmX_t-lSw95', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 10', '1ubkjeYdoyRsVUifwxlvc1olzKLDWN2vD', '1XTcAhQ38EgqHp6LbRcSLOJ9KgV3Aamxh', 120, 'نافع ²⁷')
];
['literature','lang_german','lang_spanish','lang_italian'].forEach(k => { simTermData[k]["الرياضيات"] = simMathLit; });

/* اللغة العربية — scientific streams (math, science, tech x4, management) share one set, literary + language streams another. Durations are the printed ones (lit 1: 3h, lit 6: 4h, lit 10: 3h); papers that print none use 120. */
const simArSci = [
    T('اختبار الفصل الأول 01', '1GdjOsoXAH07XIOT9RGHp0ioObWYP6FQo', '17FTI7yVckdtjuc2G6ncOL_vJedBoubq6', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 02', '1FAnX09k6nuVyqE2lNfy1WOrlYJ3ZXQzx', '16a1430VzwmuTqBAyFFm96ItnE87vbk_K', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 03', '1XuPM-JnYSYcOa_my98KaLXQBP24szwRN', '1N1tdeC7KRNw4N4LchMU9XxXlQsJ4MMvm', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 04', '161XOLV_3lLS9wI6h9yP7yiR245z_88sE', '1SR2DN3pAiMkGzHRZBO8kBmBJ0DdZBRgF', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 05', '15yF5jwxL9JOYsuN2LrZiygyn-rPOpvx8', '13PWdCS6Inq3AcAlm2qf0am65uJymjcej', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 06', '1x9PvZqbkrDOqakjwcIOF2Vi5rQrud8D_', '1WeZZD8RzE6Dy36f-9XmpAWtewY91TZLi', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 07', '1dVnNePOxXBFdztvaejGNrOPZWdR4XlUN', '19uJxlpml0fAvWjleJcd_ekgSnsZQSsZt', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 08', '1CQD3VN5ZebcFvE4QU3kSK0PuXf7cp3Va', '19i37Ou_fSOClxkf8NYD76qgci5PTpEe1', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 09', '1I8e4DnXB-v6ysSLNb9T4psaxznx66_LJ', '107R5XXmopSCt_lnLObQGYKY_jAUg0YbV', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 10', '1r1XP00-cPr170mzrAxA0MQndin2g0NKR', '1ij5pemA9k26aAuyCqKyVeG0uy8Z22Ym0', 120, 'نافع ²⁷')
];
const simArLit = [
    T('اختبار الفصل الأول 01', '1rX3j0Fe4Ni4T0dFuJQeu4OZG_I1_K49F', '170n0wwaydrf1M__t4uv1QUDWTG2r57GE', 180, 'نافع ²⁷'),
    T('اختبار الفصل الأول 02', '1aLT7EJG7u2H2Z_ZeQERz35gIPBXN4Xj-', '1DieFKfQbzgF23D0AfZZqLuuo708MQp9C', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 03', '147sjgjnWIgLXrk-7bbZP_gWeFLRtHU35', '1YzEh9Lz4FQSb1FpdU_MwKZ_rdyd4aqyI', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 04', '1ycF3lnHCtJAZvIsZWBZkkh1yU0m41p7K', '1CnmCIfnM3mqHNb_U-C-w69Ws7K4x0DlF', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 05', '1J0ksgZO1QqgC2N4Ax46wlyxZMyhqYK2d', '1VxAlekkyn1O1F8PCGVmVoH0AgKJ94q6L', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 06', '1F1NHm_BfBEtFzYAZLCBZzyu-yMrlOW6F', '1hIrLqUfJueArp7HC1gV6Sq2hkpbzin7v', 240, 'نافع ²⁷'),
    T('اختبار الفصل الأول 07', '1Ea_KE40ZRNBmIuc8bAypcz3-9L4az0Yr', '1d4YVjpueRRnvyLBiTyaOoURF2T2-ja5q', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 08', '1EPKkV-jiL1LnvL1HybNe1zNu1uCrjc-9', '1UCUYZoTMm1-2kWx5abrzgSq54yu5WRbz', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 09', '1FIAheGURPvucLKvYtgVWGA57jyGCX-Bw', '11-67gosg1thoWZNP7pjOrTVGk14ELanS', 120, 'نافع ²⁷'),
    T('اختبار الفصل الأول 10', '1SKaYqmsnLZmmSp1D6k1PC3AY7GKdbMsv', '16dv2KxRoGSTFI6OexObqcOdrfB5HYX0u', 180, 'نافع ²⁷')
];
['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(k => { simTermData[k]["اللغة العربية"] = simArSci; });
['literature','lang_german','lang_spanish','lang_italian'].forEach(k => { simTermData[k]["اللغة العربية"] = simArLit; });

/* التكنولوجيا (هندسة مدنية) — first-term papers, الهندسة المدنية only. Durations are the ones printed on each paper; papers that print none use 120. */
const simCivil = [
    T('اختبار الفصل الأول 01', '1dW14_DIzuZX52OyX58-H0ixxVilh8fKv', '172VtQBd3VIfpapJyjkInmTz5CVWz3ylQ', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '18OipufFBv_Poh-oEelCrn9U60w-fFh_I', '1OhQzDyTV5Juo13Rq2472Aw_NqWARgaQ0', 135, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1ysbOFcnkzQ7TxTJoGN91B_k4POtiT36i', '12TnNL3Sf39mt5mB3kNuwUi0doHF_kdu1', 240, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1RShqQSG0ZevolU9Uy-1iNvlUUzdtYS5T', '1K1Frez8qtXb1AQlcu9xqJQheCsHDyR3P', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1X8dD_u8HYqxjDR5N1-SPIhQMC3ZtYL4u', '16aTaYlHhlMdnPuExSSmWHFCNSH8cWIZz', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '16vfsEG7_hAFjFRwvZLtcA-JhD_oOiJmf', '1cdyam6uFr6zc3DX66nKAGQ6A1MzSvTdc', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1QYpUcV0LnPUucMdRspNCGX_l7rBrz5Fn', '1vcHfIRJUyEWfd5XCPhXaPcqoLVgWKEBF', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '177gz7HTg_QbTMT6hyRIo0cA7bKCMtEZD', '1aMWDVthO20TOmG_Pe2tGdqcqWAcg5WML', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '1uEsm02BGOBf0ZMrPQkuD943GZyGU8h13', '1YFfZHtWbAdcxYT2LC1lBnozrZ3HeCZ7N', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 10', '1crdLVJ8MUXUWI2B1V6y-IxWmBVM6woNK', '1JOlm-kPzGIhNPHKSsb34efDMNqHfTNX6', 120, 'BAC STORY')
];
simTermData.tech_civil["التكنولوجيا (هندسة مدنية)"] = simCivil;

/* التكنولوجيا (هندسة كهربائية) — first-term papers, الهندسة الكهربائية only. Durations are the ones printed on each paper; papers that print none use 120. */
const simElec = [
    T('اختبار الفصل الأول 01', '1F2H6ny5xLZlr2BkQkwgerxJgYy7aZPjZ', '1PAhSsf9d8GSWF7d2u2FEk9o73hbTlbSi', 240, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1oWVoK7K03H75hAlsRTwzatMn063CSMPO', '1CUGC7d-DQxxWxnvlThHWFU0aowo0oxrr', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1AbdoqDt_8pAQg50oAcz5djP4lUrPLuqm', '1PqGOdcnEK7SwY5mUguE8cEdLRXoih7Od', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1Qp02BmNDenE20m55PaRj1MEEScQ_2AY_', '1h2zTQE7bqyRq4ZqBTtxzcNZE6QrKOsDH', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1VOCMCvLG0dMlTXrh4t1fDhnUVFHvMf63', '1ueLbDrWnCFV0LQINovvMstd78AFj5lyX', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1VelvvzAZnN-nrdg_uDn2JNXs1PSPyFUa', '1uDJQK_WT9nL-1SI82eBM54UNQ8WS-M-a', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1zg4z44y2k9xP_MFX5iWRxDWfLJU0mXYD', '1WvGkO_vd4TSE0lLnkgr_6MaZ6fLW3JSa', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '192Dqsg-sBuQm8fS74BFQ-tzHBlf1fus5', '1bNWBGLhDaUtDMViGUDwMWLLPLeuek0B1', 240, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '1-cA9WE-MmO-syZSqzcUsbLgpREHxmtUY', '19mLKg6A3N18BpT4Ed_xc7kTpkddw_jSp', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 10', '1hYMoTJdebQEJ0qblwaWltt-ScUGPPmZc', '1mWcpJv88lAC0ax1_DZ2N2xCfC9guQKXe', 180, 'BAC STORY')
];
simTermData.tech_elec["التكنولوجيا (هندسة كهربائية)"] = simElec;

/* التكنولوجيا (هندسة ميكانيكية) — first-term papers, الهندسة الميكانيكية only. Durations are the ones printed on each paper; papers that print none use 120. */
const simMech = [
    T('اختبار الفصل الأول 01', '1CiL2IP1-zpiMtHHwKL4PGr1OpbWizvhF', '11cV9e5LqXvK5ulM9lSb2ko6e6A3FIug7', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '17fU5SAP0sTJHnIkBFIgIviTp2ml4i6RR', '1mxTwHNHQ0eEjYRIAWloO4sg4X31AaatF', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1eyMlWKwoGoRbr5cHFgK2FQAc83Z3L3Bh', '1CgqHbAn5TZICfrb0bktCSDbNRQu-JNpj', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1SFF6nzZc_sGI3lfI5jSSedA3XaMRyzPH', '1d53ckrwHC9ARKubNAXx8FiSd7VItHXj-', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1erEMpA1iwJpP_yQPK3rdDV10lDrxw6yY', '1gRYlVQsLTA5I81ZYUk-qrCOyqaqBpoyP', 240, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1viGzcMDIbFEnjOXP5J75sC-vsfD89YR9', '1sJi11ENzwK0b6PLdhIoGqQ08xpV066fW', 120, 'BAC STORY')
];
simTermData.tech_mech["التكنولوجيا (هندسة ميكانيكية)"] = simMech;

/* التكنولوجيا (هندسة طرائق) — first-term papers, هندسة الطرائق only. Durations are the ones printed on each paper; papers that print none use 120. */
const simProc = [
    T('اختبار الفصل الأول 01', '19Y2ER-OlJlYY-NQhrIwpJy3ifp4wKg58', '1ZUpZRfyxx-GUjOS1bGTrphPXyWKmK3d6', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '10CbXs0wjIaPe14ei6_dQ6bjYLUX_aS2B', '1UI6ZaGH_uyyt9_hOxOVUW-1ck5MZMzL9', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '158Yfg5Btus1KnESihs1RACkUMQy3dP2J', '1cVGYwcXHWgmZIJU_ztv1ooze22XAvZax', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '16sA8BhchQpb_0aesy5iWmW1rKTRG50gB', '10AO5Zu5hIqITaauQ7y7_Rl5eEpuq7bpF', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1GwMAoSJfJqPTokYROrePtNksftYNqFiv', '1LmdqMuecq46BHppKEK3kawMPm3jl25Wv', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1fXtVlAu6kuDDthVA5bw6A0uHmH984jjp', '1YVPSywIQt_Yn_PxDBtkOWXrLJ6kvDcs0', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1Q1CnR-tWrGskhm-qKvZZOXCn0i4SnxFt', '1KSHXDddrt0UQKYRyzjeJe4JtVqGyhTmf', 150, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '10RFqGygwkMP8NpjhZ_U0m8a_rQ0_7Ms-', '1XDthzkGeBDYe3PQFWV4GEq8HZjeNoPL_', 270, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '1Oh1CfMbjGs8fJiyd1zlNMsU3D-ive85S', '1N6SqH4MWbdYs8b7JXCep0j5eaDADxZLN', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 10', '1QTPztlZegJ98TNJcp-44tRpIvLQr8IZs', '1Wo_ObbiiwX1Gl_yVSInYk9bnv4iV6s9I', 180, 'BAC STORY')
];
simTermData.tech_process["التكنولوجيا (هندسة طرائق)"] = simProc;

/* القانون — شعبة التسيير والاقتصاد. First-term papers; durations are the ones printed on each paper (120 where none is printed). */
const simLaw = [
    T('اختبار الفصل الأول 01', '12s4KGdeaPVvc2hNk6ezSJ7-mmK_qVuQP', '1gSOCytdzDdb3BJ1GI74QRZQJsg0o0rK1', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1wuuSCzt0UoJ9KfG5eVig_rv7GSwCkEv4', '1xCfOxD5IfIP9sKadoL9WmFSOAIoy-JyP', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1XblnG9bgbPmIPZZQ-V37uAgcqzxk8aC1', '18ny_eRM_CeDeLh5bT_CZnLhpZ_Om7r_0', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1Kx3_FyW7n64Zt6-lEt_yloLQA4pY6Tty', '1TAdMRHd1cEI31JQkwCRkeWcPyuFu_SPx', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1n8zDB_fwBk1fsZ7dXspFCCCyEAfRKwyr', '1h7vnnTU4x0_OvSU4dC1wIhU72Hpowd1r', 60, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '14DXYl8vADk0uhmkmKLn-KhX6TdZQZj2N', '1gfXo4Ul3GmSKOU_71J9QlReZVpEXwkqj', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1dOR51vTAlUffcqM1gvQ9_e_awMJOZgQr', '19p6iajyQB1grZRXvps-e-Pmj2jhkTh7u', 120, 'BAC STORY')
];
simTermData.management["القانون"] = simLaw;

/* الاقتصاد والمناجمنت — شعبة التسيير والاقتصاد. First-term papers; durations are the ones printed on each paper (120 where none is printed). */
const simEcon = [
    T('اختبار الفصل الأول 01', '1yAz0tLHMySjuzwywol6claEg-0fZpIdj', '1vhskGcSJ8Nn3mPPNl_smdjjm34MtAiV6', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1C-BO7ca5Ps4UBJOKlVkWKSRNz0pp_OSd', '1aMOKl1G_WuKO1mo7-7Rxx1dD12XyH_Dt', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '13tQFojUlpvcO8m9TI00HhBpJhFDEPEG8', '1fU-eMuVY-CRPBGQ2bbb08xaODJ3qphJt', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1l47t2WfP1ey3Igg34RWCBZZ39y_HP5UE', '1rj6JHZ192DRjPDew6pzs4cr8UK3uNRhE', 150, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '163trv2J5aZk2nZ4DKaAaBs2lO-oAn5hb', '1cu-jAFRlHLtOIRB3EKaW0E7XfgMENJoZ', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1KVYXdTLtgyAUcBFipQfk3EH3hMXjKjri', '14lPnSpkcol0s-lC0Ro2vpDTzXJcuQlgL', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1wcQzivOrBBcgEkRtGeQjtZN8ojMdveko', '193YET5oC3ib_FhFv7AxMOi0gsuJVGG1C', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '14JButYfeImDu7zJIxacSpOiQ85FJWwhq', '1AFyTs-ZHl13HUiPNifd54v8_mWh0AUqG', 180, 'BAC STORY')
];
simTermData.management["الاقتصاد والمناجمنت"] = simEcon;

/* التسيير المحاسبي والمالي — شعبة التسيير والاقتصاد. First-term papers; durations are the ones printed on each paper (120 where none is printed). */
const simAcct = [
    T('اختبار الفصل الأول 01', '19gLliCtZamyLXmMkyWNWtX__cdOFzWSS', '1P5hJwEmdO60p7Q3aloFJQc4KANEBj_M0', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1jZgXbttCPi0k-edGOsraOfkG8e-qPjJT', '1gQ5FL9WfT_X6SRbwlZpIaF8N1YAuZFf6', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1D8uYUiiWCJabw9eMC8hU4J3pp83oMIDN', '1ghrmmlCMBYhOaO1bB76-ParOrGTQ4nDL', 210, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1USr6CfG9JX0h-O9S9yyZW8ZQBt7q-tXL', '1I1kgVzBmOhPMgiFec7lz51G35D5GQiJP', 240, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '17O-jZpeBwsdEG0_OoE4zqjMDrKvi2dgZ', '13pE5FJNeLjbYEErKSkGjPwglH_Pnyr0F', 150, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '134tjRasF4CegtxpdCH1qdGBHpKNKkmwB', '1AUeYxEqNd6MYqQMTh012XIyTwQ8Wrf3K', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1_oie72QZAi6Q8RkxylBFjEr359nOtoBr', '1Fadsawl-vt-UIqieKQpXrrRn4svcNhsV', 150, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '1KCj5eW1IwscYWwyPJU-3WG6Qux_vllCW', '1ieMp0LiYpPmjqEHyXre8EKJlHEW_K35B', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '1mkOA6cfAyuWiB0uvUX7tF7HezguyDG99', '1hleGOWrGdfJ-sva_o6EpJCri2sOG3EAQ', 120, 'BAC STORY')
];
simTermData.management["التسيير المحاسبي والمالي"] = simAcct;

/* اللغة الألمانية — شعبة اللغات الأجنبية (ألمانية). First-term papers; durations are the ones printed on each paper (120 where none is printed). */
const simGer = [
    T('اختبار الفصل الأول 01', '1wsAnNOOw6vtdRctBkpJC1YyBf-QcD0_8', '1EUydqn7N03H4b15VB4gkPBiop9TuB-Yr', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1ubwf89x2f_ViA1rGrT9jVzsK2l1kuQJ2', '1tFOOOHopJYZLOW0BsuxHtSoA0Fwky9pf', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1GxSPT2F7gepPzLMKGJFi31Bf1mlNZ8Vv', '1RDOr3O9SMSCzf1uw39TirulOTSueAnPv', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '19ha1vq13CZtiWbxAHxqflCYIkce_rddm', '1iyXK4lYkIB8PiX4Li1SdVcB2MmsNmQh-', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1zMmkABENaiHDy6MraVlmCCjZdiDsy_wY', '14Rp3Pt0lDs45zUirBXs6oF84MXQubUK8', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1LwbeHydZuoSl7fcwLnD4AT-6gyiURSaJ', '1K0xWM4GPT6U7ZhiudynAIAlcNNVBT9s3', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1Hy1WO_PhTzHD4Ay4ZVlzUSBBGtvH8Eng', '10CMCdYRJfaMK97LAiGDX8tRMfeVjGoJc', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '13CxBWbbk0LuihxZeyRRbx9xT7IXY2MtR', '1GzivrxFV0EX_-CCffGfi9cgPXY-__MPw', 180, 'BAC STORY')
];
simTermData.lang_german["اللغة الألمانية"] = simGer;

/* اللغة الإسبانية — شعبة اللغات الأجنبية (إسبانية). First-term papers; durations are the ones printed on each paper (120 where none is printed). */
const simSpa = [
    T('اختبار الفصل الأول 01', '1rz5iFV2_zHCd_-B5Ws07Weq-KsGwkE7_', '1poNqsJoTgxPgeQbyYnpqlWSfeV2au4ta', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1ui_RXBO4ISN74mvZQFJWXWjm8YD8jQsw', '1Wql1xhICH-ukp4u4YngUkVCJp1hnkbzw', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1ZXHE3GQnyV08bUoc80cOj4UB4oqHeOHD', '10maneHObXBP19uo5dT9p9skqpmJjNGY6', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1Ji_Ldt1d0kXhYdr0Y4-yuuxszI47mAXq', '1TZcEMowWnmjyVeqH3qUZSa58f8N0c0DR', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1CLg9CCpjGtap9zs21R-qXQMP01wHfz4A', '1kgjsUGPpMzlurkD-TK03uC6YK8g5cWp0', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '15M4mSUnVTGI1ZaCwIW0MVU6WKQq-a2Kp', '1exubgeRNZmOQhdvsETKsTDGV0Ll0vEwt', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1hVbtQyGwzvwlqzM-mXpfW9ZLTxA8qwUk', '1C9opXMdwbBxGQBCh3dta99zgfvPYsm2_', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '1A7dPrMU8YhVNU5i8DxkTwzQnAuABR2DV', '1yZKaNHrOVqlIQKJnBJ8ywUimMfOJKi1P', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '1w401fq7jrm-FuaK1LiQHts1YZMUHrFGN', '15NF8cQUpsVbBROggrGv5kmri9GcKXirZ', 180, 'BAC STORY'),
    T('اختبار الفصل الأول 10', '1ThXub92BHapSe704BftZKHiwJnBoLfJp', '1J85cRAjiFZ2hEx3Acx0POa3x7lDGRv-U', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 11', '1v5f0c2b78CxDvPVNlxoeNp8UNKZ1TESq', '1QquePNof_YsM5Jant4tXmjx9HSQ4PMBU', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 12', '1NjbLvvnqrI1wdj2qSnBMWmWkOxWY9TVT', '12fUKOiSpCPb7CZf76bzoZ41DcL6zvNmD', 120, 'BAC STORY')
];
simTermData.lang_spanish["اللغة الإسبانية"] = simSpa;

const simIta = [
    T('اختبار الفصل الأول 01', '1yDwa9ei4xHkRgsFQdhHXb-IcAtLmCupH', '1RxWZqSelE_GRF4L1G5n0PDCJdLadZ3kq', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1XBntiPpQ654QWFvSB3Jl-OHLz-ZWS-zZ', '1AJe2YbaFDRWJ4s-l-nsfVYE_p85ty8JU', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1f4Belt0-L7Bi5jcbgASs1S2wuznUPzfO', '19DwpUO-p-4yv1ORHdtQhNEeU2sEFqrqd', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1JLGLqjTMWCHKhdfiMK2kzqSOIXARby7E', '1JJLX2tpQytTa4swudmcNvN3SN4aH8okg', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '13qfyTDhyzSIpBwIpK6907JKksEgqagde', '1wV_LCN_NPXpa9ZS_bnwSIjJ9eokW7gpV', 60, 'BAC STORY')
];
simTermData.lang_italian["اللغة الإيطالية"] = simIta;

/* اللغة الفرنسية — الفصل الأول. Two sets: the languages streams (German/Spanish/Italian) use the الشعب الأدبية set; every other stream (incl. آداب وفلسفة) uses the الشعب العلمية set. */
const simFrLit = [
    T('اختبار الفصل الأول 01', '18Dz-k95Zq-rUkUx-OgXwladqbdLR8isg', '15fLXPmaE40CJUKPmUiqAOvEhYIOS7cuK', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1Nq9Wm_w13LTXQQgA2BLpfCTJFzBM_Mcr', '1yjsQ4KNnNcmhY-yxKLy9fk5UrzxfvFBW', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1383wVC9lYRNgQ-R5qA0Ni41tIJJH0MDs', '1mZwgxGDqv8GKhfXqVUDwtdetajNATbcS', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '15R0CvDsa0lyGeWKnNh3N1kl0CYNOxalN', '1iwdg04MGD-dyqlFuOSyodMkTc5fJCXOx', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1gvxAltLxEfL-ZIubBUuw6XG-OoguA2gV', '18OyhJbuWfE_10Wyr4zzUpt0YNIW1AVo9', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1T4K9hvDgmyE_r6GMnX5Kj7Ab8hWRPp1v', '1vKqU2ELBefR3a8TjI_WcTE9R61H_4MeG', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1pCApOsA7bK9ZZq0ZdOY0xhAVYl4a4Eg2', '1dfz2EcXTqKUE6QzArRGwyI6HD0l9eyvB', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '1L8lDehTrVZNuaWpnBpH__wkDxO-sJJQ4', '1T3ooAAVLBtHzwyELVZ4MelGllXMKKuoK', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '1KfsH1kMRYFrUWEOjt1LMuhau47Kft0R4', '139Rsgi37qbTuStmHKiRTEHRxIcGqpu6U', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 10', '1gUN87ca2FMJwwkByp7U0syA-8xNup8FP', '1jxjmvVkr6R4xv4o8wGfj8W8GA8ljVAY3', 120, 'BAC STORY')
];
const simFrSci = [
    T('اختبار الفصل الأول 01', '1LZk5LnejuwQ-B3hNhNPV58GBKUXpTdM0', '1_MVzuvieDBdi8Jus0sZJB9oI7s4F7NOI', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1Pw6KHum_89ywYzOimFDAJlZl_seH0DzT', '1CBfVivVxYw0L451EnbJYgVFs9vnF3IMb', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1BReXxaRuFcbIiVh9HveBjhU8nl3KKIxv', '1g2WosbC7kFrhKfmCoR_4bNgzE-L4etqo', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1e-C3Nq2LBS-ztDjv0Uml3zK9GbjdFVkG', '1FiVXUdh_WRESC-ACztUotNNjfvc-gNxT', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1aVKUsv9XOebHYwSaeSPHgEVBK-Mh3a9z', '1IoaKPUxa4ZcRnMRwAD4Z3AuX_Alrk2-_', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 06', '1XqiKet4xkxkU0m92RzuFSGMjD0uWcmwq', '1rhnbHI1jVURAy63nI2L5Dk3fm4Yz2W4S', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 07', '1BbSXjYwzu8nlpq3vbvmWO57RRykEdSWB', '13B-pPwRwYJZfxefvfH4_iWU2Y_b-xDEr', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 08', '1daLKyDSRu9a8r9K1VOdbTZw0Rav0hg47', '1rSSvzdkUT3nd5MT8OaFbCcEjTp6-Hg6I', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 09', '124dCKcqrE1R_BFwvstMCzH_LOA-J8BR9', '1hsW5ah2EtbsNdI2aPszSN76VfFovgsGS', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 10', '1A9kuJiwAfI4gsbMc-L7gUqG8C1uBaw4c', '1fHWHPSczMd-IqFjRukBM9hiSm622ws2n', 120, 'BAC STORY')
];
['lang_german','lang_spanish','lang_italian'].forEach(k => { (simTermData[k] = simTermData[k] || {})["اللغة الفرنسية"] = simFrLit; });
['math','science','tech_elec','tech_civil','tech_mech','tech_process','management','literature'].forEach(k => { (simTermData[k] = simTermData[k] || {})["اللغة الفرنسية"] = simFrSci; });

/* تاريخ وجغرافيا — الفصل الأول. Three sets, matched by the paper titles: الشعب العلمية (math, science, tech streams), شعبة تسيير و اقتصاد (management), الشعب الأدبية (آداب وفلسفة + the three languages streams). */
const simHgSci = [
    T('اختبار الفصل الأول 01', '113JICF83zpi0z7Jk4S-tK4zxewddYWuA', '1Dxh3jXINxKmUMKNSWnromHcu0YsPWUmk', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1-QEOtt3gjU9pHiIIpylrLGVRKCMZbn-g', '1F2lrgMdpkW14DaqDI_135rcTjcKd8AeK', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1jvwtO4dtGfVu1qsetGQz9RACCWn8cLn-', '1sjjT0AgY7CxTftJY6zhdK5qKFosLVGNE', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1oVN2xIBjbyimafE7br6S5fXAgQm8OA1M', '1aLGlVcJzEnEK6BdzBhA2P7iJIuc_IaC7', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '199juKHRzdeb1v6OGBf3Gc8vrNRGcB723', '1MhbSKPcSIDFgm1521-lgw7ZMLRPjWtR7', 120, 'BAC STORY')
];
const simHgMgt = [
    T('اختبار الفصل الأول 01', '1a5SUGkyDKP0T_5ecU8X6nhs5gD2tV6Me', '1UeIOBoG1YZnYdNGQEdPGKZ1wBp9HKU7h', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1F8ebDU8LwgF09O7fUqgCB_mFV0RpFxXM', '1mxOwBNXBERIWUvt8ABGKWJbzGDJ7A2Vr', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1MlWDs7Ulz37j24nq0ETH6kADsRc2b4Me', '1DUWbD_Ep6_kGnxtmPhKLMH0SUIDeMQzA', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1EmyMoyCuQXnBQ9o-b3NApmMD_P2wwhfV', '1z3Bwl1lZYV2ZVtcRAbcakvV7ZEj2QM6i', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1aKF0_neOBAhjAuF8aDdak5w3ZeAXgnZI', '1Js00MCGulDfxYoMlVdNrfkUweg7HxPaV', 120, 'BAC STORY')
];
const simHgLit = [
    T('اختبار الفصل الأول 01', '1GFZ7QADvLHGiGNH7GIeVFGgw04cVw3vG', '10TACSZh5v0ZE3anLcF2wsJX6EAMVwTA4', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 02', '1pkGZYZO3Hool_yQOx4S5UKufj0-QB1Kq', '1sUnNp8gqD4zweAxY9C-BNRHFmM_UdYfw', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 03', '1pEpkpLLYvb-yYOMwurFsxeoR_Wi-q9kZ', '1ykOaxBFGSONKZGV3rwQuBTlpgJ7DUhUF', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 04', '1vh259QzCyLtqwJhjtIitd0fyBLgSt74m', '1ISn4QfANzvGish45GKJnUg7lLjD1N1fI', 120, 'BAC STORY'),
    T('اختبار الفصل الأول 05', '1YonWsvdDkz8KptJJQ5GUfid2x1GQQgmv', '16Bdyvz0kn7Cgs-k8nywgzu6tU_b0GC1m', 120, 'BAC STORY')
];
['math','science','tech_elec','tech_civil','tech_mech','tech_process'].forEach(k => { (simTermData[k] = simTermData[k] || {})["تاريخ وجغرافيا"] = simHgSci; });
(simTermData.management = simTermData.management || {})["تاريخ وجغرافيا"] = simHgMgt;
['literature','lang_german','lang_spanish','lang_italian'].forEach(k => { (simTermData[k] = simTermData[k] || {})["تاريخ وجغرافيا"] = simHgLit; });
