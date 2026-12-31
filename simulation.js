/* ============================================
   BAC SIMULATION ENGINE — simulation.js
   ============================================ */

const examData = {
    math: {
        label: "رياضيات", color: "#2c5cc5", icon: "fas fa-calculator",
        order: [0, 1, 3, 2, 4, 5, 7, 6],
        subjects: [
            { name: "الرياضيات", duration: 270, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1G4J-ccY-qikJK5pimxzXgaRiuYrdFcXu/preview", solutionUrl: "https://drive.google.com/file/d/1IQp4pFPm1clMIrKfIlu7IQPBi3ogxkli/preview" },
            { name: "العلوم الفيزيائية", duration: 270, icon: "fa-solid fa-atom", examUrl: "https://drive.google.com/file/d/17EZX9WNeV5uFrNwpNKuXUUOFu7QwQ6-F/preview", solutionUrl: "https://drive.google.com/file/d/1LzgcoYk3Vc2AFjO8UmM19HV13YxzIj-H/preview" },
            { name: "العلوم الطبيعية", duration: 150, icon: "fa-solid fa-dna", examUrl: "https://drive.google.com/file/d/1iWRaeTH4K0ITGn5yLGGaEidhJcPY193v/preview", solutionUrl: "https://drive.google.com/file/d/1d2XefeyNPn8w5S_FQ4TWeBGR1hJi2nM-/preview",  },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nl3vZkHrWN3ITAJWmTDIsNWg4Jc_-KUW/preview", solutionUrl: "https://drive.google.com/file/d/1O-dbnO9S5OOrnDXimDt0dieXQe2RC0D-/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    science: {
        label: "علوم تجريبية", color: "#28a745", icon: "fas fa-flask",
        order: [0, 1, 2, 3, 4, 5, 7, 6],
        subjects: [
            { name: "العلوم الطبيعية", duration: 270, icon: "fa-solid fa-dna", examUrl: "https://drive.google.com/file/d/1DAqJnxqPgJXKWKOaBKNthCaC0U611sNl/preview", solutionUrl: "https://drive.google.com/file/d/1dsXZZmamv1oYB13vlXQ2kemdDS4c4aI4/preview" },
            { name: "الرياضيات", duration: 210, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1XkxKLbgNfdqeiyR9hhOiro9bFyI6BucF/preview", solutionUrl: "https://drive.google.com/file/d/1IMYqPJE_q4mHtnErhnHbq_d9iTx8fRv9/preview" },
            { name: "العلوم الفيزيائية", duration: 210, icon: "fa-solid fa-atom", examUrl: "https://drive.google.com/file/d/1jcmPtJnvMdLN8__NIyl8yzGWXz--ujqI/preview", solutionUrl: "https://drive.google.com/file/d/1281tFAO53RmODuSoaKTgUQiyhM5TW55q/preview" },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nl3vZkHrWN3ITAJWmTDIsNWg4Jc_-KUW/preview", solutionUrl: "https://drive.google.com/file/d/1O-dbnO9S5OOrnDXimDt0dieXQe2RC0D-/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    tech_elec: {
        label: "تقني رياضي - الهندسة الكهربائية", color: "#f39c12", icon: "fas fa-car-battery",
        order: [0, 1, 2, 3, 4, 5, 7, 6],
        subjects: [
            { name: "التكنولوجيا (هندسة كهربائية)", duration: 270, icon: "fas fa-car-battery", examUrl: "https://drive.google.com/file/d/1RPb8yxD8pwp34lmuKuPDSAlLY8oMBsF4/preview", solutionUrl: "https://drive.google.com/file/d/1k-3Sb8Sda5m3ooMq0o6dIfj2btAuAiKW/preview" },
            { name: "الرياضيات", duration: 270, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1zLNcWx2rksnEqgmZO3-XVu7M6BQgP7S-/preview", solutionUrl: "https://drive.google.com/file/d/1qKQISWZhJbpN9nSy5wTsBtE8DDbyUvtT/preview" },
            { name: "العلوم الفيزيائية", duration: 270, icon: "fa-solid fa-atom", examUrl: "https://drive.google.com/file/d/17EZX9WNeV5uFrNwpNKuXUUOFu7QwQ6-F/preview", solutionUrl: "https://drive.google.com/file/d/1LzgcoYk3Vc2AFjO8UmM19HV13YxzIj-H/preview" },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nl3vZkHrWN3ITAJWmTDIsNWg4Jc_-KUW/preview", solutionUrl: "https://drive.google.com/file/d/1O-dbnO9S5OOrnDXimDt0dieXQe2RC0D-/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    tech_civil: {
        label: "تقني رياضي - الهندسة المدنية", color: "#f39c12", icon: "fas fa-hard-hat",
        order: [0, 1, 2, 3, 4, 5, 7, 6],
        subjects: [
            { name: "التكنولوجيا (هندسة مدنية)", duration: 270, icon: "fas fa-hard-hat", examUrl: "https://drive.google.com/file/d/1KyCdMfFgV0TG40kJkXQfp9apCfykSZ3M/preview", solutionUrl: "https://drive.google.com/file/d/18DmSEoOalCDtQBGZ_CQSU8dQADVeREN3/preview" },
            { name: "الرياضيات", duration: 270, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1zLNcWx2rksnEqgmZO3-XVu7M6BQgP7S-/preview", solutionUrl: "https://drive.google.com/file/d/1qKQISWZhJbpN9nSy5wTsBtE8DDbyUvtT/preview" },
            { name: "العلوم الفيزيائية", duration: 270, icon: "fa-solid fa-atom", examUrl: "https://drive.google.com/file/d/17EZX9WNeV5uFrNwpNKuXUUOFu7QwQ6-F/preview", solutionUrl: "https://drive.google.com/file/d/1LzgcoYk3Vc2AFjO8UmM19HV13YxzIj-H/preview" },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nl3vZkHrWN3ITAJWmTDIsNWg4Jc_-KUW/preview", solutionUrl: "https://drive.google.com/file/d/1O-dbnO9S5OOrnDXimDt0dieXQe2RC0D-/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    tech_mech: {
        label: "تقني رياضي - الهندسة الميكانيكية", color: "#f39c12", icon: "fas fa-tools",
        order: [0, 1, 2, 3, 4, 5, 7, 6],
        subjects: [
            { name: "التكنولوجيا (هندسة ميكانيكية)", duration: 270, icon: "fas fa-tools", examUrl: "https://drive.google.com/file/d/1zYx3agyuvK3hoe4-pa3P-ANzJkXJ_21A/preview", solutionUrl: "https://drive.google.com/file/d/17UPsfdgYsRgqQY2ym8ZYMbF_hgnIxhh4/preview" },
            { name: "الرياضيات", duration: 270, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1zLNcWx2rksnEqgmZO3-XVu7M6BQgP7S-/preview", solutionUrl: "https://drive.google.com/file/d/1qKQISWZhJbpN9nSy5wTsBtE8DDbyUvtT/preview" },
            { name: "العلوم الفيزيائية", duration: 270, icon: "fa-solid fa-atom", examUrl: "https://drive.google.com/file/d/17EZX9WNeV5uFrNwpNKuXUUOFu7QwQ6-F/preview", solutionUrl: "https://drive.google.com/file/d/1LzgcoYk3Vc2AFjO8UmM19HV13YxzIj-H/preview" },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nl3vZkHrWN3ITAJWmTDIsNWg4Jc_-KUW/preview", solutionUrl: "https://drive.google.com/file/d/1O-dbnO9S5OOrnDXimDt0dieXQe2RC0D-/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    tech_process: {
        label: "تقني رياضي - هندسة الطرائق", color: "#f39c12", icon: "fas fa-road",
        order: [0, 1, 2, 3, 4, 5, 7, 6],
        subjects: [
            { name: "التكنولوجيا (هندسة طرائق)", duration: 270, icon: "fas fa-road", examUrl: "https://drive.google.com/file/d/1U7TPPiMT6kRRuAktbzUCeyQRVFnk1FCv/preview", solutionUrl: "https://drive.google.com/file/d/13sUQKa5yIfok-yqfipzmXIfjzoJzJCDv/preview" },
            { name: "الرياضيات", duration: 270, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1zLNcWx2rksnEqgmZO3-XVu7M6BQgP7S-/preview", solutionUrl: "https://drive.google.com/file/d/1qKQISWZhJbpN9nSy5wTsBtE8DDbyUvtT/preview" },
            { name: "العلوم الفيزيائية", duration: 270, icon: "fa-solid fa-atom", examUrl: "https://drive.google.com/file/d/17EZX9WNeV5uFrNwpNKuXUUOFu7QwQ6-F/preview", solutionUrl: "https://drive.google.com/file/d/1LzgcoYk3Vc2AFjO8UmM19HV13YxzIj-H/preview" },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nl3vZkHrWN3ITAJWmTDIsNWg4Jc_-KUW/preview", solutionUrl: "https://drive.google.com/file/d/1O-dbnO9S5OOrnDXimDt0dieXQe2RC0D-/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    management: {
        label: "تسيير واقتصاد", color: "#8e44ad", icon: "fas fa-chart-line",
        order: [0, 1, 3, 4, 5, 2, 6, 7, 8],
        subjects: [
            { name: "التسيير المحاسبي والمالي", duration: 270, icon: "fas fa-file-invoice-dollar", examUrl: "https://drive.google.com/file/d/1lglWie7KOgJ5AH8XqpbKkodP1pOf15oi/preview", solutionUrl: "https://drive.google.com/file/d/1Lb-erDiwfGWgmXKvpod_jkR_mLF2HiZg/preview" },
            { name: "الاقتصاد والمناجمنت", duration: 210, icon: "fas fa-chart-line", examUrl: "https://drive.google.com/file/d/1WfaJ_UCy1K8OQvRq20HnrIiidmvSDgYb/preview", solutionUrl: "https://drive.google.com/file/d/1QUNB05Gvo9gDVNBth7QjQslKGImnzie4/preview" },
            { name: "القانون", duration: 150, icon: "fas fa-gavel", examUrl: "https://drive.google.com/file/d/1HZjg0JTD4juK-Tyx4LkgETCqI4domYD1/preview", solutionUrl: "https://drive.google.com/file/d/1LnqgNlawVgxj8CDY-_agbTKyTCqPI5vi/preview" },
            { name: "الرياضيات", duration: 210, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1QHeNhbOnzd77x9WMrdwg1G-FvPJtPtac/preview", solutionUrl: "https://drive.google.com/file/d/14tl8cUMVQ7rf8O3mLymhE3t110KH2Izx/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1nZQeDE1JRY7cS-xeyv1D7zxgDxSWwrF6/preview", solutionUrl: "https://drive.google.com/file/d/1YC4exLpxk1AJjsrK72iTkXVN7o9qzc03/preview" },
            { name: "اللغة العربية", duration: 150, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1lfIXDuPheU68cIz4RU1nLosn_pwp7et9/preview", solutionUrl: "https://drive.google.com/file/d/1J1ED3nxvnN3yGnvWgs4R446Q3W9KT6te/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/17-4u8xcL5hLLJRgTYusXQUj-dOyT17L6/preview", solutionUrl: "https://drive.google.com/file/d/1e_0IT0m1itjegNQ_lnDsTr1WbkffFZ06/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1r9LEVgy2HwV8B8JCabJpVrdzRysZvw-H/preview", solutionUrl: "https://drive.google.com/file/d/1D7I4GYzifVhzV0iQucemW3SKu8tj7sB8/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" }
        ]
    },
    literature: {
        label: "آداب وفلسفة", color: "#e74c3c", icon: "fas fa-pen-nib",
        order: [1, 0, 2, 3, 4, 5, 6],
        subjects: [
            { name: "الفلسفة", duration: 270, icon: "fas fa-brain", examUrl: "https://drive.google.com/file/d/12Y_wk1eFhLOGM2MfkFyEJ8kmlDrgTmeE/preview", solutionUrl: "https://drive.google.com/file/d/1gCwKhsRlS7PeJ5_9g9ez_HcBimsQjxjc/preview" },
            { name: "اللغة العربية", duration: 270, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1LBcnE-aHFigFoX83hZwaJ0cxLHvVoFHj/preview", solutionUrl: "https://drive.google.com/file/d/1Ws1EtpQ9BFy3LN4cqVyOKMngszUvzR4h/preview" },
            { name: "تاريخ وجغرافيا", duration: 270, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1cw49tUoyYTYul-3XU_-mcROjj2L_32SL/preview", solutionUrl: "https://drive.google.com/file/d/1XOPp3fdgk8reD7nvmzFsBuqbpw9a_4YZ/preview" },
            { name: "اللغة الفرنسية", duration: 150, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/1wm3N7u6uS9141pjthC-LnUR1FXnT2ZwB/preview", solutionUrl: "https://drive.google.com/file/d/1q8wKYQs4DP7looZHDsPs6HZMmadduS2R/preview" },
            { name: "اللغة الإنجليزية", duration: 150, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1XQG_JG6NxLTSu2rygH4AdF_dTMslcxRJ/preview", solutionUrl: "https://drive.google.com/file/d/1YhgCr2uz_OT7co81_6t-ETY7kOZ2HSPw/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" },
            { name: "الرياضيات", duration: 150, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1V3Cgq03y-coRYy9he3_JbAA32JlO-KMP/preview", solutionUrl: "https://drive.google.com/file/d/1vwkFcP1n74OL7Ku3FFCPQnXHOb4OHC8e/preview" }
        ]
    },
    lang_german: {
        label: "لغات أجنبية - ألمانية", color: "#16a085", icon: "fas fa-globe",
        order: [3, 0, 1, 2, 4, 6, 5, 7],
        subjects: [
            { name: "اللغة الفرنسية", duration: 210, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/1wm3N7u6uS9141pjthC-LnUR1FXnT2ZwB/preview", solutionUrl: "https://drive.google.com/file/d/1q8wKYQs4DP7looZHDsPs6HZMmadduS2R/preview" },
            { name: "اللغة الإنجليزية", duration: 210, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1YgpvZrn0Z4qZyDDSaevsh2Tau3FfVga-/preview", solutionUrl: "https://drive.google.com/file/d/1DoziOVaNbogf2MzrF-ZQt7CzW08NleMN/preview" },
            { name: "اللغة الألمانية", duration: 210, icon: "flag:de", examUrl: "https://drive.google.com/file/d/12D9Zth_njs3YXZJX8nT43DiWa7NE9cUX/preview", solutionUrl: "https://drive.google.com/file/d/1Nx24z8IEO64rmAdd0q6Iw2nV2DTVqGyX/preview" },
            { name: "اللغة العربية", duration: 210, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1eWJBioO7WIl3nN32KycPRAwDsDG76VBv/preview", solutionUrl: "https://drive.google.com/file/d/1NO3eqI5KuIBtTId_04OrdZ7ntJhbLELz/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1t6tJ9jEB8KHLDvPpcx-HFjH5q12Ip0OV/preview", solutionUrl: "https://drive.google.com/file/d/143IixWiSj4h9Iv_SEpKYRhc5R78BMzJW/preview" },
            { name: "الفلسفة", duration: 210, icon: "fas fa-brain", examUrl: "https://drive.google.com/file/d/10M79Tvm7C12IwiQ9gVa936AgX6ktGJ48/preview", solutionUrl: "https://drive.google.com/file/d/178dn4Kt4CLBo7lEtHLsChPInuS_5XXBg/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" },
            { name: "الرياضيات", duration: 150, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1V3Cgq03y-coRYy9he3_JbAA32JlO-KMP/preview", solutionUrl: "https://drive.google.com/file/d/1vwkFcP1n74OL7Ku3FFCPQnXHOb4OHC8e/preview" }
        ]
    },
    lang_spanish: {
        label: "لغات أجنبية - إسبانية", color: "#16a085", icon: "fas fa-globe",
        order: [3, 0, 1, 2, 4, 6, 5, 7],
        subjects: [
            { name: "اللغة الفرنسية", duration: 210, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/1wm3N7u6uS9141pjthC-LnUR1FXnT2ZwB/preview", solutionUrl: "https://drive.google.com/file/d/1q8wKYQs4DP7looZHDsPs6HZMmadduS2R/preview" },
            { name: "اللغة الإنجليزية", duration: 210, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1YgpvZrn0Z4qZyDDSaevsh2Tau3FfVga-/preview", solutionUrl: "https://drive.google.com/file/d/1DoziOVaNbogf2MzrF-ZQt7CzW08NleMN/preview" },
            { name: "اللغة الإسبانية", duration: 210, icon: "flag:es", examUrl: "https://drive.google.com/file/d/1tlgAn7PwOtoR-oH-QuFxL-wbFzJUMl3P/preview", solutionUrl: "https://drive.google.com/file/d/1YXXeCPbzF0hrEW6MHyU14IkKGv4kpOSg/preview" },
            { name: "اللغة العربية", duration: 210, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1eWJBioO7WIl3nN32KycPRAwDsDG76VBv/preview", solutionUrl: "https://drive.google.com/file/d/1NO3eqI5KuIBtTId_04OrdZ7ntJhbLELz/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1t6tJ9jEB8KHLDvPpcx-HFjH5q12Ip0OV/preview", solutionUrl: "https://drive.google.com/file/d/143IixWiSj4h9Iv_SEpKYRhc5R78BMzJW/preview" },
            { name: "الفلسفة", duration: 210, icon: "fas fa-brain", examUrl: "https://drive.google.com/file/d/10M79Tvm7C12IwiQ9gVa936AgX6ktGJ48/preview", solutionUrl: "https://drive.google.com/file/d/178dn4Kt4CLBo7lEtHLsChPInuS_5XXBg/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" },
            { name: "الرياضيات", duration: 150, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1V3Cgq03y-coRYy9he3_JbAA32JlO-KMP/preview", solutionUrl: "https://drive.google.com/file/d/1vwkFcP1n74OL7Ku3FFCPQnXHOb4OHC8e/preview" }
        ]
    },
    lang_italian: {
        label: "لغات أجنبية - إيطالية", color: "#16a085", icon: "fas fa-globe",
        order: [3, 0, 1, 2, 4, 6, 5, 7],
        subjects: [
            { name: "اللغة الفرنسية", duration: 210, icon: "flag:fr", examUrl: "https://drive.google.com/file/d/1wm3N7u6uS9141pjthC-LnUR1FXnT2ZwB/preview", solutionUrl: "https://drive.google.com/file/d/1q8wKYQs4DP7looZHDsPs6HZMmadduS2R/preview" },
            { name: "اللغة الإنجليزية", duration: 210, icon: "flag:gb", examUrl: "https://drive.google.com/file/d/1YgpvZrn0Z4qZyDDSaevsh2Tau3FfVga-/preview", solutionUrl: "https://drive.google.com/file/d/1DoziOVaNbogf2MzrF-ZQt7CzW08NleMN/preview" },
            { name: "اللغة الإيطالية", duration: 210, icon: "flag:it", examUrl: "https://drive.google.com/file/d/1dWEC9EDYV-yVV7_TYafkboujGLFNzbVd/preview", solutionUrl: "https://drive.google.com/file/d/1cFrTcVPbt1cRGFi5MoXqsMhiTwZOM56p/preview" },
            { name: "اللغة العربية", duration: 210, icon: "fa-solid fa-language", examUrl: "https://drive.google.com/file/d/1eWJBioO7WIl3nN32KycPRAwDsDG76VBv/preview", solutionUrl: "https://drive.google.com/file/d/1NO3eqI5KuIBtTId_04OrdZ7ntJhbLELz/preview" },
            { name: "تاريخ وجغرافيا", duration: 210, icon: "fas fa-landmark", examUrl: "https://drive.google.com/file/d/1t6tJ9jEB8KHLDvPpcx-HFjH5q12Ip0OV/preview", solutionUrl: "https://drive.google.com/file/d/143IixWiSj4h9Iv_SEpKYRhc5R78BMzJW/preview" },
            { name: "الفلسفة", duration: 210, icon: "fas fa-brain", examUrl: "https://drive.google.com/file/d/10M79Tvm7C12IwiQ9gVa936AgX6ktGJ48/preview", solutionUrl: "https://drive.google.com/file/d/178dn4Kt4CLBo7lEtHLsChPInuS_5XXBg/preview" },
            { name: "العلوم الإسلامية", duration: 150, icon: "fa-solid fa-mosque", examUrl: "https://drive.google.com/file/d/1fhOrK51LPssye7Cd755yUeCkdRwF8dZs/preview", solutionUrl: "https://drive.google.com/file/d/1wLaZhLISXi3c84H1laUYO3Gx4UktAA69/preview" },
            { name: "الرياضيات", duration: 150, icon: "fa-solid fa-calculator", examUrl: "https://drive.google.com/file/d/1V3Cgq03y-coRYy9he3_JbAA32JlO-KMP/preview", solutionUrl: "https://drive.google.com/file/d/1vwkFcP1n74OL7Ku3FFCPQnXHOb4OHC8e/preview" }
        ]
    }
};

// ─── NAFI EXTRA EXAMS ─────────────────────────────────────────────────
// Combined exam+solution PDFs from نافع ²⁶. examUrl = solutionUrl (same file).
(function attachNafiExams() {
    const pu = id => `https://drive.google.com/file/d/${id}/preview`;
    const ne = (n, id) => ({ label: `موضوع ${String(n).padStart(2,'0')}`, source: 'nafi', examUrl: pu(id), solutionUrl: pu(id), duration: null });

    /* ── MATH: شعبة رياضيات ──────────────────────────────────────────────── */
    const mathMATH = [ne(1,'17uLPDZz5ObEXwXL5La0_5ZLdQJWnrqd0'),ne(2,'15NfJO6AJIkPt7Jc8LHhSliNggvsaZjIF'),ne(3,'1ysLozkt6hDo-7RF3SZ_DfhumhjRI2lOC'),ne(4,'1umWCs3WJOe_YeSdti0C76mLf-lJX53x1'),ne(5,'1ytOyTTUZnsg2WPjssUFuxEFOdwupyN6F'),ne(6,'1_6lew7VqenvwFQjZVfmHwRoutwG3Rt5D'),ne(7,'1ir49WZBT7x0J8L15ns7fduIryVKT6-9J'),ne(8,'1ZhKjoSA9n0riYEfWMMbbDn4oIcKnXrJo'),ne(9,'1QOOX-qufUKtR6B39J1CaWttBgzCMqNMn'),ne(10,'15hDZI585-ZAFzc_kstFHdgrVN26Zd7eH'),ne(11,'18M6kpzcjdROz1GnuJkh6uWg51HqCIN8O'),ne(12,'1IZO_Ju0dIo3BssPxW2zSR-mtWU9k8MFh'),ne(13,'1y3Y1odAJhl-4s7nGZQ-APC_HZ3ILZ4pp'),ne(14,'1QVP2YSXEh4XIiMRJIqorkjP8dAYY9SDm'),ne(15,'17c2u_kxV48CLL0SbyxAsu3S65Bsm2Lhx'),ne(16,'1aCUeu5utGCugux_SjMxGehTOAzwm9gTq'),ne(17,'1QNGyImW6l2b0A96x_xJyOQpdS3kVzdGh'),ne(18,'1ziKFqfGnu5HZBCZX8qgnG3pVC_gosS8L'),ne(19,'1YtvPdc5iu456P9_ykpVWcRaU3tDweGWc')];
    /* ── MATH: شعبة تقني رياضي ──────────────────────────────────────────── */
    const mathTR = [ne(1,'1U5RpE4yFCVgqDsodQTxK7GD53FWlflZD'),ne(2,'1ZEmbT-Kcax_XP6CJwVkXcfkDMxNInVn7'),ne(3,'19KUuS5xOaAwP-AmXnZzWDF0A9zUVjEdL'),ne(4,'1QhY29z0Y9iV-nNN5IazNiXOHNqEZRNgC'),ne(5,'1TyWOfeeWDdL2b1L8tQlvcVa9wbIhxUug'),ne(6,'1I7JSBlPrYN6QKCBEzHA3OCVMzwhRU0mo'),ne(7,'1pDp29dx95EbbVmzm2PEXdkqvlpjSzD6H'),ne(8,'1myvP6ZlfRCEBdjGcAnuFsRjlBZ2hjvlf'),ne(9,'1nvCurR4ZF0nlMECqiiW3-mHsX-0PhpRR'),ne(10,'1VzEcMG8YQgvLnN32_rj5NHN-84PyC6LX')];
    /* ── MATH: شعبة علوم تجريبية ────────────────────────────────────────── */
    const mathSC = [ne(1,'1Jr_zsbkvu3BG_KjL2zVTokpDMJIMzZ60'),ne(2,'1RD9joXRLa1L3XnCdpmJu4WJeczYS1wXi'),ne(3,'1JMVI3AQ6vOvKDIh2i_QnrApmi0MdElDq'),ne(4,'1J-bfnXGrF3gquZdVLWgQpLdow5dj7l4x'),ne(5,'1A74vFZYP5lBeVof5--ndSBKq5R0dZH6i'),ne(6,'1go-y98kuz9-wzHJa79oYjFVqw5wnIef'),ne(7,'1wD2Yl3PqfgbCnsniBtvSAW8hk1jZblV5'),ne(8,'1FbgBu-3K3s7MtzRRa_HzpQJnCRuQ6cBv'),ne(9,'1UHYaP1SjaIdQPZxDyHrw2HzpIg9V4HLG'),ne(10,'1Pids0BB7OfiKVlWPDASWKjbEk7iJhpb2'),ne(11,'1QtIp_S_k9iBP76nTXNwr1SoOMcqb4GRE'),ne(12,'1IbuPxcSnRtoRLi7nYnpa5iixJ0Ak8qVx'),ne(13,'1qSx7WacE0tt303bfDHOmSoFrNu2Y73Wh'),ne(14,'1sYwtIE8FY8HOXLExnM2xsO3DyfkhEPKh'),ne(15,'1SEM2gJTHqjUvjwci6Ukw0jo6I50WFHVw'),ne(16,'17FaLmNX-ALF0TCRjQT2Hr2NKglhTisO1'),ne(17,'1czWAtw3Pz0YZHyR3nF_5BrMCDhxZfp3A'),ne(18,'12zE-c3oMRKV3kewuWwO4AxhrTYEqSOqA'),ne(19,'1PWbGfoYj1XZ2OfwkUe8od1NzHy93USH4'),ne(20,'1Oqs-4ULStb5WNfEz-HJxPimPR5H1FeRU')];

    /* ── PHYSICS: علوم تجريبية ──────────────────────────────────────────── */
    const physSC = [ne(1,'1ZH6jVpejgKB2Wkv3YYQ9IErMEvQJA9eV'),ne(2,'11pQxpzMVSnsg1Hkzqx6fz4ZOlfqkUHxM'),ne(3,'18VdAsjJ1txcGkc6USbcuSxp2pMAOra_M'),ne(4,'1BGwNm9BTaZzxPP65q8h9FsCuUBx3Eidk'),ne(5,'120oDDBKkQVbWJ3SxanxrShnWif25aQLP'),ne(6,'1Zu2yautSmL3mad9x-pbvD5ex1WS_N7wd'),ne(7,'1lyau-0w8yg-IuOy96xPlqJdWsKfb6Hbr'),ne(8,'10xlW1hM2Ncw8WQ4xgPndlEG8dEUllkYs'),ne(9,'16lAKnIPqdj9FzRSS-ijocyIIpLyip9Zk'),ne(10,'1J_12SBL8p1fM6NEmiDVOq_-rU1QxTxs7'),ne(11,'1g1-nH9dwl5booLBCLu9FI5XySm_GzMec'),ne(12,'1KJ8yH79j6n8r2YuG5aWsWI93fVX0z9xq')];
    /* ── PHYSICS: رياضي + هندسة ───────────────────────────────────── */
    const physRT = [ne(1,'1h59Uq0EkRv9tK9V3NklNk3YAvxIIdPfy'),ne(2,'1-EqCafk1p7Ikp4GGtZqX5tE7oZ9Yb16S'),ne(3,'1NAqt2FUd2CkdRs0Tb_AMqyZ-Ivet4pcj'),ne(4,'1ti956-Jwgtmyy5Dmwglfnwme15CRQYr_'),ne(5,'1EYoL72kxJLXuz0jt3g3JZtpKW4HJ4lsr'),ne(6,'1dVyJkuE_aiREJ54y1KsIJ3Zhj3sg8Iq_'),ne(7,'1sPYwfa2WcEudAMJ-JdN0KxOIRZmIRhjf'),ne(8,'1u5dSiXJZYaHZ_4UdeqHH8ArciHhqUb6l'),ne(9,'1nYoCtlCitGg0o1ksyLI6qNyGE1Az191Z'),ne(10,'1nI7hdOgq01v56Y_j4lzSSC5UGnhj8WeS'),ne(11,'1xLr5co6T-BheT01nlYft4hgFllHuwqFI'),ne(12,'14j6DPh8rNAczQ28JTyZgHGpVVnxg_VL2')];

    /* ── NATURAL SCIENCES: علوم تجريبية (25 exams) ─────────────────────── */
    const sciSC = [ne(1,'1edeUQY116GYomHBfXQLHi-TxpKh3MneS'),ne(2,'1eeWfs0CNRhGVI7Bz6lQj3yEzI1EJfE8l'),ne(3,'10N4K8Pjbtu9x3v69KAL4wC358eFRhDlN'),ne(4,'16x-ot20mkPSjJRtBTCigG9Zz9m3nojUI'),ne(5,'1WGPmUN33hRRJzKC5nSoBw9s_JsfzfcaV'),ne(6,'17Q6FqZlF-yrCVY3GXK6-Kbb7bu_r_57E'),ne(7,'1ig-dG2evkj-dDyUgOUWxAb2uDlsjXqTe'),ne(8,'1kgh-yGJ45_BgxiWBKXCz0DKyMN2FL6q9'),ne(9,'1NnQzMnNQRP4QwgVsU4M8BvXCDTvORN3C'),ne(10,'1rZUIJHArGjhGHRd2997JyzM644ocFaJj'),ne(11,'1P4IE6SA7eRNvwU-_HDlH-E136fyWcI0y'),ne(12,'1QyRLlGijFvUeszFYGUV90vkK0gwZ0KRW'),ne(13,'1aa3SHvYLQNKsNbi1bwE39Nj7sqrm3yA0'),ne(14,'1puYGeVWTmKLsltIWlogRy6kTrH-xZwuQ'),ne(15,'1TLXxjbLG5fGg9Dytef03Xh80hbK1CqmM'),ne(16,'1u5rxBbbcMCf3zXrHlhRXfU_ls4JA5jZo'),ne(17,'1mJGD0ink8_3OxLB0lSD7jgvoXW3v-N7D'),ne(18,'10PBqGnnNYH6zXVcKaoSygIagSootPQLf'),ne(19,'13yrQYaD7jasXDQHtUGg8S5oeYgQvJySJ'),ne(20,'1Vu28hJCjia1egUlxORkNIKA8xpDkGp3n'),ne(21,'1p1aKw8jNM6ehFr8KKmdi_alRNJF_IWuE'),ne(22,'1GUsG9zm1MTrz7oBWkZHQgz5zdrYPURXW'),ne(23,'1l2mCYn4OG1-gqW_GJvSoX7T5yfgeWS_J'),ne(24,'1RIYAAS7kfhP2TkRJDJeJF6OxBGZ4ZUjQ'),ne(25,'1toWs3rpsh4yEppTJkmJgi8PeYIMml_-W'),ne(26,'1jo1Wv6ssVK-x30R86VIS0mFoy6uZc1NH')];
    /* ── NATURAL SCIENCES: رياضي (5 exams) ─────────────────────────────── */
    const sciMATH = [ne(1,'1v7EPT2Fp6eseSF2G1lczwccR6NxXFBUU'),ne(2,'1YM_dLWfTH56htc-_4VXzDJEuW0_UW5b_'),ne(3,'133ZrE-dcg_8jf9e8e332ufR4CDBDaB_c'),ne(4,'19-w9Q_kdJWRiedw-Ri6ErSeHHzG2fpBY'),ne(5,'18AU0DNjdFiJLKiQyhyYTuCdhWMnMj2xS')];

    /* ── ARABIC: علمي ───────────────────────────────────────────────────── */
    const arabicSci = [ne(1,'1mM2ysRQQNAsHkjC053cCrdj7L8P6T5Aj'),ne(2,'14Dr-RSuYl_ufsbANiy9wCu7XUtCSdqvo'),ne(3,'1PioSric6PnWeWxoZ533Jfs8k1S78s_J2'),ne(4,'1dpltTCDezpQuJNjoqpqJAqn5SKoJpfga')];
    /* ── ENGLISH ─────────────────────────────────────────────────────────── */
    const english = [ne(1,'1B9lSLnTn1sEhoAaXPuIHdMYNGCLZRnna'),ne(2,'1YnaTgYh5qwrctNsBybMH3u4COIKeFTUg'),ne(3,'1I910vX_Ex_XkFsgwZbN0dq_MPm5wiY8d'),ne(4,'1vWObfGInJtqgyK5ARMaezjEukyScCzC4'),ne(5,'1K9tomL8wV8Mbznv97vNehZntCXzP8_3B'),ne(6,'1Z0gBCfrxA8hvtSuyWVfCi59IDD9sWeAy'),ne(7,'1CSqnqdz3zZK_pXYsICLKxnPRenCHdECr'),ne(8,'1FB9bzSx1viaPQV8RvXBPJiVyzEzbchj4'),ne(9,'1bwyPJI33KMJIKKjQmY32jirtJBxoQuhx')];
    /* ── FRENCH: علمي ───────────────────────────────────────────────────── */
    const frenchSci = [ne(1,'1yLf9qvkVDyBMM5nlBXsN2P6TaDMbIkBQ'),ne(2,'1eiN1bVK5sbWFMnGzKXXKzXzwfqSpYXhR'),ne(3,'19GYOjoBQ7qcHMVQCR-gxtWC1DOWoF4WU')];
    /* ── HISTORY / GEO ──────────────────────────────────────────────────── */
    const histGeo = [ne(1,'1uUDN16SbCqSlSDNYBN6T4GEM1VxdpkZx'),ne(2,'1o1gl767QVYPk6sAiKb1ppAyrycLH0Gw8'),ne(3,'1wdhzBUb3UOoWdbBPkafkqYgTDtK4ToHR'),ne(4,'1iw-Owa3j3TiLYQHeV5o77pSeB0HyB-Hy'),ne(5,'1pv0kWQdkKJ9JWbtZR3Ws3xCYsxu_Y_2a'),ne(6,'1_piGelsEnlyLFzgtEq9MA-Yz0d2DIkk1'),ne(7,'1FrO_OQIRIclfhn7tuHg9FkLtUkm8j7AO'),ne(8,'1WfqGbp0k-zO26Re9Mnpo4fvmHZnJW2ny'),ne(9,'1hhmNtU_F7BNmHARezscv6t3x_lZdyo0R'),ne(10,'1zw6xcGGs3J3yoUw9n-l-YhHzHkIRcEPZ'),ne(11,'1ZQNahmcR5IcCtv0JBY6mpFQUsBVGsgj_'),ne(12,'1QHe-NHOSbnQOWKxuxeluPIY6ieb0Vygt'),ne(13,'181fO1frE7db9i9Oje0jQN_Fbx5UGOE8P'),ne(14,'1PLtvWOM-6MhqzjFSvDSBgkmc1uSX31jv'),ne(15,'1vYDyHmnqyQhRnfuGa8r6zf-L5379OqhT')];
    /* ── ISLAMIC SCIENCES ───────────────────────────────────────────────── */
    const islamic = [ne(1,'1bLx5mjQ0EMuXkRFU3Yw6Wk_829thb9C2'),ne(2,'122NA-hsaTkjwt-ffpsDjoXVtrSBSvZmD'),ne(3,'1q5wONkT-MeMcuKBJSAkYcljHUaa3cWpf'),ne(4,'1r6Mgpd8rItfwgH7ch9qbuMUZC65fZWG-'),ne(5,'1b-TggM5wzncQGv0ZOawiXKWMOUd7daKD'),ne(6,'1gVcj-WaN_NpAWZTQQNzncTqUIgebhUmC')];

    /* ── TECHNOLOGY ─────────────────────────────────────────────────────── */
    const techElec  = [ne(1,'1jGjTZ-Tx-ca-7HxAa_QcG93IW4hTTP5p'),ne(2,'1v8CmiPV-xB5LWfEx7Vxr-apu5NdBWXAs'),ne(3,'10weOvZwk4IJlFnVba28SjjqoDIsvRaqv'),ne(4,'1fjzvj4IVz4ej2vdHrXYuodb2ZrxSlV7C'),ne(5,'1GK8-pp4bESuHiIYR_EBJLrkVqYmXu5GX'),ne(6,'1jofXTChrp_GSpbU7Vs2OXdOovAaNS-Ci'),ne(7,'1v193KJaGCl-gg0JQPocApE0jP2DImSyP'),ne(8,'1MTJch6mBIsUhEkSvwrxSU0m_3aVX18pM'),ne(9,'1mEOLZ00ay8C_wyAXmvmYcZ7CoeCksroV'),ne(10,'1sdew7eb5ADKRCBh7avjBLN7ZdVVL00xG')];
    const techCivil = [ne(1,'1uW0Ww7PEuvyxl4dLpyB7qLJi4NgaWzJ6'),ne(2,'1njQ3Pq8yQkN03kO_IwuGGDLciLehKGUz'),ne(3,'18yeTOcfzg1gwkcJdbLlvOhQsisjeNzo9'),ne(4,'1LjClcowURF_HcFXjGuyB6yY9013OuL5m'),ne(5,'1zmeYnAMkgY2-pg5Uq7vcPUh9OQXqKdvW'),ne(6,'1yQusDrYyJm-jHqE433eoZMaxKpquCpzx'),ne(7,'1_DyDxRC_by3Y9aJuPefoTuJxvjG-_ZIe'),ne(8,'1yFi0UqaYWqurH2_qgb11ibyiMX1EHoGS'),ne(9,'1V-QLU7nliR4J3Yx0Wnj8xzm90xVHL3dO'),ne(10,'1E-Qc_BTjflFcqgjDx8xxRMOh_mq2Tm8Z'),ne(11,'1pJvaVh3ixD7rAe2fpVztH4PGbt36uBFG'),ne(12,'1RvGVxfnUwWW47SaLBQJBzKJFR1N-x6kr'),ne(13,'1g6RREzwcaeVrpFcJjw3d4soVSiFBv34y'),ne(14,'1YD-Oqo01_wxGIiTuWmhXB5E15Fr8IPcL'),ne(15,'1Jm8mYCTwhgvgX7yCbkX4XlAjIR6srSSg'),ne(16,'1FpZdvpcE4rzB9FVyqnMay87kWO2atvhM'),ne(17,'1iR8UTn45V2LXfFdX-R6a79IOTbzqHqrL'),ne(18,'18ZDeHyTXM-bw4O5kPAzY3xj-MHYvrdfX'),ne(19,'1e_d3qwuBbV-c5JI45clx0BuN95jAgLRt'),ne(20,'18jQM_CuwsotBcFE_kPpRyoam-O7iMZ2n'),ne(21,'1F0ToI2ND76SXT8fdqPhv9MgzZZjPVC5N'),ne(22,'1gvRKBQ4iY2gY1MsaXmyBv0-Za6MxE74s'),ne(23,'1xgjzhE3WuG-HkbfIgVfQK5EYNaz-x-Up'),ne(24,'1w0rnnOftGcSlFJHhCDYH8UDRrZmaPPfg')];
    const techMech  = [ne(1,'1pXq0_q1D0v0g9m7f5jxU8uKZ6pLdwpSE'),ne(2,'1qLVQVDArYpqkQIWYr2JpMVNRxmjF0i5T'),ne(3,'1Sw7a6LL7zDm_LpVl0pqPckb014soENiw'),ne(4,'1RcHp0TE7P-Oborqnll1BYPafyaPjk_4g'),ne(5,'16bfkoPCHR6HPy7AWBpb_lamHWzDb6BWZ'),ne(6,'1VV8HC5oLtPZwhrmcieJz4Ur2xGNhrS2f'),ne(7,'11UNWeFi2VjF3JWlt2fp55bJZZL9d2rvU'),ne(8,'1_-K4N4IXas58QFKHtJUb7aVjeldfgIrF')];
    const techProc  = [ne(1,'1OZD1MRbc3gM60X6Fb-q6TUz2oi9iZOX0'),ne(2,'1XuTsoR3PV142CA0bUpIBOiuoIbd-iuXT'),ne(3,'1z6XWkj3myXiT3etOj5aqE9Nc5ZQ-TlHZ'),ne(4,'1JreY1Khn-4r05ePckrQv8KJMlp84o9Bi'),ne(5,'1SO_uLrrNzvhXIv3ZVfE3KgIdlai1fnhK')];

    // Helper: find a subject by name in a specialty
    function gs(spec, name) { return examData[spec].subjects.find(s => s.name === name); }

    // ── Islamic Sciences → ALL 11 specialties ────────────────────────────────
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management','literature','lang_german','lang_spanish','lang_italian'].forEach(sp => {
        const is = gs(sp,'العلوم الإسلامية'); if (is) is.extraExams = islamic;
    });

    // ── arabicSci + frenchSci + english + histGeo → sci specialties + management ─
    // (math, science, tech_*, management — NOT literature/lang_*)
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(sp => {
        const ar = gs(sp,'اللغة العربية');    if (ar) ar.extraExams = arabicSci;
        const fr = gs(sp,'اللغة الفرنسية');  if (fr) fr.extraExams = frenchSci;
        const en = gs(sp,'اللغة الإنجليزية'); if (en) en.extraExams = english;
        const hg = gs(sp,'تاريخ وجغرافيا');   if (hg) hg.extraExams = histGeo;
    });
    // ── frenchSci → literature/lang specialities too (same Nafi exams for all) ─
    ['literature','lang_german','lang_spanish','lang_italian'].forEach(sp => {
        const fr = gs(sp,'اللغة الفرنسية'); if (fr) fr.extraExams = frenchSci;
    });

    // ── Physics ──────────────────────────────────────────────────────────────
    gs('science','العلوم الفيزيائية').extraExams  = physSC;   // ع تج only
    gs('math','العلوم الفيزيائية').extraExams      = physRT;   // رياضي
    ['tech_elec','tech_civil','tech_mech','tech_process'].forEach(sp => {
        gs(sp,'العلوم الفيزيائية').extraExams = physRT;        // هندسة
    });

    // ── Math ─────────────────────────────────────────────────────────────────
    gs('math','الرياضيات').extraExams   = mathMATH;            // رياضي
    gs('science','الرياضيات').extraExams = mathSC;             // ع تج only
    ['tech_elec','tech_civil','tech_mech','tech_process'].forEach(sp => {
        gs(sp,'الرياضيات').extraExams = mathTR;                // هندسة only
    });

    // ── Natural Sciences ──────────────────────────────────────────────────────
    gs('science','العلوم الطبيعية').extraExams = sciSC;        // ع تج only
    gs('math','العلوم الطبيعية').extraExams    = sciMATH;      // رياضي only

    // ── Technology ───────────────────────────────────────────────────────────
    gs('tech_elec','التكنولوجيا (هندسة كهربائية)').extraExams   = techElec;
    gs('tech_civil','التكنولوجيا (هندسة مدنية)').extraExams     = techCivil;
    gs('tech_mech','التكنولوجيا (هندسة ميكانيكية)').extraExams  = techMech;
    gs('tech_process','التكنولوجيا (هندسة طرائق)').extraExams   = techProc;
}());

// ─── TAMAYOZ EXTRA EXAMS — مواضيع التميز ────────────────────────────────────
(function attachTamayozExams() {
    const pu  = id       => `https://drive.google.com/file/d/${id}/preview`;
    const nt  = (n, id)       => ({ label: `موضوع ${String(n).padStart(2,'0')}`, source: 'tamayoz', examUrl: pu(id),  solutionUrl: pu(id),  duration: null });
    const nts = (n, eid, sid) => ({ label: `موضوع ${String(n).padStart(2,'0')}`, source: 'tamayoz', examUrl: pu(eid), solutionUrl: pu(sid), duration: null });
    function gs(spec, name) { return examData[spec].subjects.find(s => s.name === name); }
    function add(subj, arr) { if (subj) subj.extraExams = (subj.extraExams || []).concat(arr); }

    /* ── MATH: شعبة رياضيات ──────────────────────────────────────────────── */
    const mathRIADHI_T = [nts(1,'1ZNTBvTIHZhy09pQxV0-RIt5urV9SiZPe','1uqJGhqfXa8TIKmZSH3oJNEKJZVnf6Q8e')];
    add(gs('math','الرياضيات'), mathRIADHI_T);

    /* ── MATH: شعبة علوم تجريبية ─────────────────────────────────────────── */
    const mathSCI_T = [nts(1,'1DeoXRstUciuHOIbEFAaivBLhp0wZOSi3','1a4-vv6y2jWrDF0c4wUYRwy5HTfX0wri0')];
    add(gs('science','الرياضيات'), mathSCI_T);

    /* ── MATH: شعبة تقني رياضي ───────────────────────────────────────────── */
    // Note: mathTECH_T Tamayoz exams removed as requested.

    /* ── MATH: شعبة تسيير واقتصاد ───────────────────────────────────────── */
    const mathMGMT_T = [nt(1,'1TuVVqudw4eFaXELMRFJ_qVwWXb5Sp0LT'),nt(2,'1cgI8t4uX8MdZaSRarQdcFJfRofl-BYW7'),nt(3,'1atka8hJVqDX300fHybcLP2_2CDUJkGVG'),nt(4,'1u3YeFMsxZylkM8_rYE1PIRnuVnWBhWCI'),nt(5,'1d32XyCrNRBYBuL0sk4GEBgl-ORBbmcw4'),nt(6,'1E1E-XWiDbSL3DogjhO6wdy511XkUvKu0'),nt(7,'1pn3YdRgHh2-eSc2GX8t1BKFRXgrTmcaI'),nt(8,'1v-3OyF4Pi1d1ofZLDj--ig6IXxBiWUdo'),nt(9,'1mlYVwCfmFlj4UhDM4on93HiEIa6naDTB'),nt(10,'1cUdivD2vcCgAYsNfWdZCR3rhq7pH3klR'),nt(11,'1ncCOvpqYLvB79wZBkPqRoh12zmBq9hMD'),nt(12,'1NzSn-N6HVPrWKnhWMqaqxU6tpCAaVBFS'),nt(13,'1LPUKjpL654Bus1S-c9HVmgHLmfCfwc1G'),nt(14,'1BKyqJuLsZ4qoDZY3ff0muqvvFpPhz7yg'),nt(15,'1wu8Xoz5wenuqKm53vv6ob4gGWjgQATUd'),nt(16,'1XGRvA3yJ2cg2u82Yv0r2yOXWsqZAOnP0'),nt(17,'1vNBm5rWpCJEvgOJnK5R4Ew3IvarjMaFD'),nt(18,'1pmlac12cXzQRBDB2BsPCn_I1lu0NrkCA'),nt(19,'12jnv0xL46ug335eotH66ebDmu3w4tb78'),nt(20,'1gjHnVDHyABOpcUC-aZqPnj1WpgKN0mGE')];
    add(gs('management','الرياضيات'), mathMGMT_T);

    /* ── MATH: آداب + لغات ───────────────────────────────────────────────── */
    const mathLIT_T = [nt(1,'1Z0BThIEeBVzSXPEyAlZuwyHr6YTEmozQ'),nt(2,'1rcH0-RNROx0OwLR8pF8Og0hU6oC3Ln_y'),nt(3,'1hunKpUmPPJkuIRx-uoeU33Q5FMJI1KxX'),nt(4,'12OlW1-csahSAnttdyCeXz1_jgiNU6NpF'),nt(5,'11pgFgemllPPm04vf4iHCRuXzXXNwBk_8'),nt(6,'1F6ndz6yE9LGWqZl1tB8qyk6pddjGgK2J'),nt(7,'1nBU0--2Efjdh4hiVtwBE6bl9MpxyJZgS'),nt(8,'1t69o8gKmLhB0VfWQnJtXGyWYSXPaQgeV'),nt(9,'1P9HW9V-sKAqBrpxuU7ulOv23juJgW1eX'),nt(10,'1CI1SYHruxXTTkkAZ5-ybq6iD2u3jYDPv'),nt(11,'1z9WSXudHXuHkQGlMJrH-YSI8HJMlPqAh'),nt(12,'1W6aNum0TepX8V1FhvCt5Xc94dCu4vNzd'),nt(13,'15EFQAO2OjtIHf7PJoiX4PqX99fyU07mW'),nt(14,'1fNUDZUuVjtC3WHTQ4Sy2CHFyQ2-L7RnX'),nt(15,'1XmDTYmFzDjPcw7HFkcPq6f-kb1s5Ra-Q')];
    ['literature','lang_german','lang_spanish','lang_italian'].forEach(sp => add(gs(sp,'الرياضيات'), mathLIT_T));

    /* ── NATURAL SCIENCES: علوم تجريبية ─────────────────────────────────── */
    // Note: Tamayoz exams for science removed as requested.


    /* ── PHYSICS: رياضي + هندسة ────────────────────────────────────── */
    // Note: Tamayoz exams for physics removed as requested.

    /* ── PHYSICS: علوم تجريبية ───────────────────────────────────────────── */
    // Note: Tamayoz exams for physics removed as requested.

    /* ── ACCOUNTING: التسيير المحاسبي والمالي ─────────────────────────────── */
    const acct_T = [nt(1,'1_JXKrLxiGfYL2cW4D8h0FLz5FOwpqlAY'),nt(2,'1K7XIZO_R-IkflAFItyix81Ju5x2vCioB'),nt(3,'1WTBt-h7IWGnvcHTr6Az-hKpW-LyTQWxC'),nt(4,'1EDIjGYn6RJ4fYcfHKITtKrFRWf2R3hyj'),nt(5,'1ovQie4xbfaqINdMRFWRm9XkOEHWHKt0V'),nt(6,'10nW5lsTPNzrIM7d28ZJwmCclGuClSXY7'),nt(7,'1p5efBgCfxoHYG-vefQe5UjBa1YjglYxm'),nt(8,'1c55Y6qEahattY2K0x-XKc_LGa_ob2fpS'),nt(9,'1E2O1mCwmdbgfaqhFO7yp4jmGLs5crcRj'),nt(10,'1GxtMEebIukcs0CODI4wcfdVrR2xPOanb'),nt(11,'1ktaYUR6bHXIedom0MpzQodfwTBJZV4-L'),nt(12,'1tatTAKKZREBs07Y_bjMdSE2f566a-eH4')];
    add(gs('management','التسيير المحاسبي والمالي'), acct_T);

    /* ── ECONOMICS: الاقتصاد والمناجمنت ─────────────────────────────────── */
    const econ_T = [nt(1,'1fnYWUun5Q4srWDHu7cvNgAFPS4V0uOBu'),nt(2,'1Zvr8NLgddBf776KEUz4GUtxa6MRA5tMf'),nt(3,'1tEEnKpyPF-Hj2NeVf5fBH-WV75t6kFUv'),nt(4,'11u39GXLGHzHtb5iRMbXs7DxD7BFtNSwL'),nt(5,'12cum1ZJLRxOB0e2IBYoXqhZ320TnKP8g'),nt(6,'1CA4M0QtTyR4kZRay5twe1ZjhxqWZhtXr'),nt(7,'1dIeeAOpAn0-lDFgwul98Hd9qxk8ZjaFZ'),nt(8,'1ZZ2Ng3lHLHuMBUXEeiQtA6uQWZ5L5t-j'),nt(9,'1BHLFYJnCqDQA72R3oL2pYG7yMQCfPzEp'),nt(10,'1QHRog82xfj88we3cd9f0ZY0GsMq9fXlV'),nt(11,'12CCpNf1rmHCZWFdKW8j9dAk4K37eUVSZ')];
    add(gs('management','الاقتصاد والمناجمنت'), econ_T);

    /* ── LAW: القانون ────────────────────────────────────────────────────── */
    const law_T = [nt(1,'1L0HfzMxwqUcQ0xFM1ye65MiwVpBxd-_v'),nt(2,'1BS5owyIgSnzwh42kWoahxR163X1CjHUP'),nt(3,'1X48UCiRBse1KyL8UWm72ZkZgH-IO4KCk'),nt(4,'1aCipOD5PTiCjHROruGqET9ArIgx_7xu6'),nt(5,'12U2W5CU6nmUcv3yXqJYO6lNR7NmBTZcu'),nt(6,'1EIB5Pgn2KyC7puH9uJql6utvOVl4gJlB'),nt(7,'1CzT58GDUlVo4CwukIy8Tt-EIgOkSKMs3'),nt(8,'18r2NDYE85xvv9aXpDHsD7heX6dCD-Toc'),nt(9,'1t0K5KghqeVNeyLNC1f_JknkWO1pFITZr'),nt(10,'1956YWjWBKiKRtDKYgHk5YD3cmj0wjYxV'),nt(11,'1hU_dY38gMBmMFffpiuPWbv52DULtGe58')];
    add(gs('management','القانون'), law_T);

    /* ── ARABIC: math+science+tech+management ────────────────────────────── */
    const arabicSCI_T = [nt(1,'1ao2WLuJKihdBmFxQGQSfwS__GLfhazfs'),nt(2,'1Irg3oJDFc5WvKSJpn1LYZciI3vqibA8_'),nt(3,'1-hbqxKH35FzOM_HLX7fy3pT-sCLWDD-a'),nt(4,'1thGENKTnpL04Z9VqiFKvZptm9v5pgcTs'),nt(5,'13o73kmOtquhoOWR4ZBR6Y67f5gecDotZ'),nt(6,'1Q8MStdMJ0qiNYRXh8pyQv0qeNYRPo3cC'),nt(7,'11lY3a8yaJaxCVIbCE9DjLah7crZE2Cly'),nt(8,'1hCcUCbXOvGg3ebD0QQgvy_FSvD0QwzbV'),nt(9,'1OFYNPpKY4RR1i9ut0tPVCN3JsvEbKAw-'),nt(10,'1zgdwmnIsfStBMgofPI8yPglUPoCYDemv'),nt(11,'1cMn2bQFGuGHw3-Q6ojtGRioZzc-cBy1B'),nt(12,'1BeZx8DsCiGMbkFwXFeqBeUVzDU1FVDM0')];
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(sp => add(gs(sp,'اللغة العربية'), arabicSCI_T));

    /* ── ARABIC: آداب + لغات ─────────────────────────────────────────────── */
    const arabicLIT_T = [nt(1,'1nAHVmzQBSvp3iRjxB9kYSreNzv9gmFTQ'),nt(2,'1-Y0liJORwidXeQue6Sw4989i5cd6en8S'),nt(3,'1PSirtHjxyzziXZbyRDrlU0STrLzHJBA2'),nt(4,'1u6TH9B6Uc9bZ9TGJ3dU4fl9HPpc4fwtO'),nt(5,'1MojwPfb1vFLIa5kODVM5yvy5QRYt8HlD'),nt(6,'1V5I8Uc2mBSRWccVYNCCw_XiGS69i9JyT'),nt(7,'1Kmpo8Cg8TWE_ZkTLbYmvu1lsfoSB83WL'),nt(8,'1zM4aa5LngREWjLnhuJdq0gvA0qrepDSa'),nt(9,'1crRjKLvHdmPnqXy6dPc9KMrd7kovCFHz'),nt(10,'16X3TK3zXTa5_umjf9uk058lrkG3_V-HP'),nt(11,'10uaJJSGCV4idNOWDlhYBytbtIogyNCRZ'),nt(12,'175uNZElnnsLtAT2Ygj5Vu3Owk6ijvXbE'),nt(13,'1SzAK1A9HOD-FwiYscIUdPUt2JqySAjNZ'),nt(14,'1MmTVRoBJutRnyaHaKEt9VovjRWWTyl1q'),nt(15,'11DEtu_AwZtD4_5E0Hv6D4e4mlHHBktIw'),nt(16,'17D9FCfbV5xgktUR8EfDZ4Kbpf7-K52Qh'),nt(17,'1JMggtFQ0CjvYgK1e62eK-L5bNxAmauUP')];
    ['literature','lang_german','lang_spanish','lang_italian'].forEach(sp => add(gs(sp,'اللغة العربية'), arabicLIT_T));

    /* ── FRENCH: ALL specialties ──────────────────────────────────────────── */
    const french_T = [nt(1,'1pw1dFZN9j3oIqhn8d9OCtvC2ndFz27wG'),nt(2,'1V2xErXPhypJXWge0PothInQ9RwwPeyyJ'),nt(3,'1jnnddeN_Ypa92a4w_xz0_U4UgOQXPR2L'),nt(4,'1HzPcyLaVHh24Zim9XYYlm13JIDOuSzf9'),nt(5,'1hEuO_ICZz6XpZL9u7gHzhyXj_1iwOEId'),nt(6,'17CgD7g_RvcqCCqAU-crbdhpe_-DKwOZx'),nt(7,'1wa0q_WEJCNyMRgv8mK8UPU3f8LiJGQai'),nt(8,'1B3BpcIAUSp4WJczL6QROXcVz1BuHCTYl'),nt(9,'1o2ZHbqb495qnQRyOs9ObkFCKmI9dLd4f'),nt(10,'1cKLmep4pOOElhcjSPOf7kGoiUDD3-loC'),nt(11,'1UiUPo2FN485BHuPpaCIaaKWz1GFQiyc4'),nt(12,'1AA0Utc1h0gR-eioQ5YcchQuu2n4-Zarq'),nt(13,'1PYQTBuv2ZtmLLqv5c47eBv-CpgdSHK2Y'),nt(14,'1p5UuQDaicBYXDvTzepF4GFAfTnou3iDj')];
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management','literature','lang_german','lang_spanish','lang_italian'].forEach(sp => add(gs(sp,'اللغة الفرنسية'), french_T));

    /* ── ENGLISH: math+science+tech+management ───────────────────────────── */
    const englishSCI_T = [nt(1,'1aKmeqtqo7FpjHEt5peWVETKsL2M0GhOS'),nt(2,'1JRUFRrLlr0uyZV_AcoF1BqkLvHwYkogi'),nt(3,'1STX0J94qa4pldlM5shgcZT6A2v3fuKg2'),nt(4,'13fRbSFepFF8JjGahqQS3GCtXYQHXBNR4'),nt(5,'1oQSZsvj_zYUjtFJpaZSrkmUmJ6nQ_4hZ'),nt(6,'1WeM6ijkTy8qkgzTv4psIAsARTG7DIB5w'),nt(7,'1weU3nYvRfjay7K68U70chgS6-ivlS006'),nt(8,'1fcIWnX2lNv2sVYsZ0OuReXcaYsNO8cMO'),nt(9,'1LZs1rVq6heb7fzIgU2GcFkonlK98NAmi'),nt(10,'1MVHBz_1SxIbPgDSHnQFYh1mFz0QQMUEC'),nt(11,'1hJ_QYNlii80O-gDDzdufh48hsGNm8eyp'),nt(12,'1QLQ6XUAZOnv2V-Agmhf6TS1r7YYmU_X6'),nt(13,'1E6Iab48I3eOceNmUXpFIlvyshtWJtBGH'),nt(14,'1jdsUzcJV-ET2iXqgscwj8D1jxNZIff0V'),nt(15,'1O11qjtx4No1Xk4piJWp7a6KjSUHtQ4Xa'),nt(16,'1j7VCI0Ze9vi2blHrspxcrJVZEI3gGjnj'),nt(17,'1tqhPYaoaKF6VockWYCeq3K5fpTimTQ00'),nt(18,'1-nKSAulFNyMBLgKfvH9WMaEtKTO9cfMq'),nt(19,'1dEa5dAR8ClY5paeBVTHAdtC1NQOj-i1n'),nt(20,'1BHzV9S0mWAZQtWEJDwlIbxN6AVUasRTg'),nt(21,'1r_GHqXWGtxFRvzaxazqZHqquvi146W0t')];
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(sp => add(gs(sp,'اللغة الإنجليزية'), englishSCI_T));

    /* ── ENGLISH: آداب + لغات ────────────────────────────────────────────── */
    const englishLIT_T = [nt(1,'1eaJa6Tw44Vat_bx8IYhTk0t3vU0Fu8u8'),nt(2,'1i4yv54qCt7DBDksS46bF4bg8VD4v42Iy'),nt(3,'19giGAYXowGTZcRuZ8e4h0TWSLJRXYLC9'),nt(4,'1S572huiBfF2o9_KbI5FX0C-a7sAHw9mJ'),nt(5,'1PHU-7I3xLt7-_CQYfoJQw-Ntfe0XvIHP'),nt(6,'1vT5Yd-v1uEGicY_r87Up1vRGkFqipFVT'),nt(7,'1syHjts3Mg-WGwn_2vgZwH-5XkBWTLJYd'),nt(8,'1moMCO-wijbLSbJzjj-4HBbCS45T_ZALI'),nt(9,'1i4yv54qCt7DBDksS46bF4bg8VD4v42Iy'),nt(10,'1_ztUBDCkAF288Z4WYSn0jtBBs6USKxSZ'),nt(11,'1S572huiBfF2o9_KbI5FX0C-a7sAHw9mJ'),nt(12,'1Kof7-eVaKZ1xTyCQVlRgJZ7hOtu-LZih'),nt(13,'1RR6FGOtQNBBCxfpI4-TWbhjlMZj1bD3A'),nt(14,'1bAjoW4EA-wm3Gm_s2l8Ol28-NnAfENs-'),nt(15,'1JCC7gcyeriFIxqTU-saLwcQ_Xc4AEAuN'),nt(16,'1fVarXI1-JJellafmaAkogkxV765HYAxz'),nt(17,'1huSKD_tKi-tyCe4lf57kS521sd7FtTl3'),nt(18,'1YwHF3bEv1Qt574hV8QpymzggeRw9S3G4'),nt(19,'1CFmbvhrNJ2OWNpyDqOoYVRol8ZWThtTw'),nt(20,'1WXzGVcIVr2C4T2uPrromgrXZToyC7o9j')];
    ['literature','lang_german','lang_spanish','lang_italian'].forEach(sp => add(gs(sp,'اللغة الإنجليزية'), englishLIT_T));

    /* ── HISTORY/GEO: math+science+tech+languages ────────────────────────── */
    const histMAIN_T = [nt(1,'1shR4wx96tbYm_pTjrQqvmG_msf0E3RsM'),nt(2,'1DAH1c5uCDtNcp_w_xB36C2LlB3HYBSwx'),nt(3,'1Z71tt9Ba1HhBQWfpCO87_PFoy37tEXI4'),nt(4,'1F6yK-8LBAZuoLnnxRgTRrR6dhiBizokS'),nt(5,'1IX3XPc_x6WhK2FtOP3AUBc2w2m-OCvko'),nt(6,'11apIPoCodL1oS87EizwsRuuN1813Gtui'),nt(7,'1rQ_o1QWtmFGvrj-v6bG7bgDQGDbVNnd6'),nt(8,'1ZsjwbEePmNRGPxPIpMI2UFl7RJxlOddK'),nt(9,'1fAs-n0eSFqiJInxuQh_HSiNX1YiS1UNW'),nt(10,'1ZnDDZIhfLvDRLxSxgBPUNf56AdmKIuGx'),nt(11,'1W-G0G1ME2tLQIA_b-7IRZEce9B23tjtJ'),nt(12,'1rZGEyFzq48NKjq7kJcdACxMMkVCOfwha'),nt(13,'18Ouw9DOLo5nPvsHa-GohvKVDDhY6c38n'),nt(14,'1ZL12VhMgt5rE8PQeisq2-3k-dn_X5H5w'),nt(15,'1mxLXXF2osxvGcd9TiMRc7aVgrXxlzCCP'),nt(16,'17HXsm3B6ENbTuIqgy4JU5eXpG8v0hMGz'),nt(17,'1_HjRLBpAS76r7ThSVqHufFdqW8KSO5wK'),nt(18,'1y4iCpFSjfQRqVJu6i3eiI8tNbU72w9j9'),nt(19,'10ciJ7I3Lj5Rh-XEan0Bqyv3wyqzd439L'),nt(20,'1HVIBI1ykwqgGfXVKxSq_WJ75-7_IzYBF')];
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','lang_german','lang_spanish','lang_italian'].forEach(sp => add(gs(sp,'تاريخ وجغرافيا'), histMAIN_T));

    /* ── HISTORY/GEO: آداب وفلسفة ───────────────────────────────────────── */
    const histLIT_T = [nt(1,'1a-ZicAUgeeq1e0IUlMRvCcdiWtDUtcs1'),nt(2,'13zgtz3okpp960pIUr_4vFLjJ2vgnPsmX'),nt(3,'1cOiW0h0xgA3BxsBHgsIukFvGkP46rj8W'),nt(4,'1-318Gdbtp83HFvRIgwVotf6b6zauRB_z'),nt(5,'1DCjW0tXnEEe4ye_lpMBL6aegkfUhq-W6'),nt(6,'1uCc_DgS7l6xjufbHFGtTLunsMDOVdJGV'),nt(7,'1MIPLWjVFvMqkKU40V_ybXZfzUm-wYLI_'),nt(8,'1JLReu61mj9kYdxAh4eCPR0gPQVKY0uu_'),nt(9,'1tuHB0TjAuxVhpXqLeE_hkSxhegyG9GB1'),nt(10,'1FaxovmTrfAspp8r83M90P-mtZa5BCQea'),nt(11,'1tqqN_AcdTEaFQIAKj40J2V771JigvHj3')];
    add(gs('literature','تاريخ وجغرافيا'), histLIT_T);

    /* ── HISTORY/GEO: تسيير واقتصاد ─────────────────────────────────────── */
    const histMGMT_T = [nt(1,'1KkYG46rB6fnrWhOnmqOlk7SufTxTPD6u'),nt(2,'1Ad82OGWYSbg2HXlTh0Xt8uZbF1lW0vbP'),nt(3,'1POUNF6AzRx8IKhQUwwGYvSQj_D_S007U'),nt(4,'1NLhSchm9ul9xV5BiGvIbjc8zM9sDBpR_'),nt(5,'1_tWJ3ASqfGePTzX-S5NG5Wmv4uWMe1do'),nt(6,'12ihxHEa9FFdyLswNgjzBF0XESHdiil4w'),nt(7,'1BIMqQrnFLl3qXvkm27qJ-qRZwsRyo41L'),nt(8,'18NHilI76wruIdmDBNXV4CDkROgPVk_NM'),nt(9,'1ipRl_VPTK3PZhKA5uCFkzHqvX53G26QJ'),nt(10,'1UZgZPISuAzLUXFMMdJiiIIs_92XvKlWw')];
    add(gs('management','تاريخ وجغرافيا'), histMGMT_T);

    /* ── ISLAMIC SCIENCES: ALL specialties ───────────────────────────────── */
    const islamicALL_T = [nt(1,'1yuziwlq2LHKdvjuMXQ8_TUUZh44ZnTfh'),nt(2,'1HjIJZVgdAHB5vg-HUmvvfk87VT8YmeGn'),nt(3,'1jwaTPfxA6AKoGo8nzP8P-VrgFjtnzDGn'),nt(4,'1s4TZK79comK3qvs26kA0n-4dCHySymQs'),nt(5,'1J8l3VGeD3iKF4J-xmsRpH-sQqdDDT0Hq'),nt(6,'1yX4z6zXDpQ6sOKTt6Mz2LkAsLfWk7gKT'),nt(7,'1J_xtrlMoy6Dupj9Qfqmfp1X5roaMkp-P'),nt(8,'1X3stsxO65-u30xOc-fThSV71J4G8JyME'),nt(9,'1-fKAxpyBsJsfp4EposY9o74j4zzo9CQK'),nt(10,'13wzGB0R4rJmcpCSewR4VM_al1fE6Os9w'),nt(11,'191L1o1p5SRwm_km0x2VTepE5tdQZpRD4'),nt(12,'1ejqoBA-DmvVlAQMLFfVY5UUXNvXm6Q5I'),nt(13,'1iQVsItkKyunB3DSWcrMtZADYJICflWDb'),nt(14,'1d0tEXSeXTJdiyth3U9VtuTbnmhEcTAoR'),nt(15,'1jZMXNA07mpUJKwHRGFqzxgFek106_Mey'),nt(16,'1aKHiFrs06sm5eO6g3QvV8Lf6DEM78b20'),nt(17,'1FBUU-dhc-Z9ySbduzpg1OXH_Tj_Ze82f'),nt(18,'1fx_ICbIcObCe4hH3bjuam1LA0-TzUr6l'),nt(19,'1IRuHnr-0qQex9ICFmo0lZdtAw6-Tlhk_'),nt(20,'1f9qh--HDelkwyHlxW_KNdHqnKXkKukU0')];
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management','literature','lang_german','lang_spanish','lang_italian'].forEach(sp => add(gs(sp,'العلوم الإسلامية'), islamicALL_T));

    /* ── GERMAN ──────────────────────────────────────────────────────────── */
    add(gs('lang_german','اللغة الألمانية'), [nt(1,'1kru-2bvSib3laiBrFQs4rKToXpZy43O4'),nt(2,'14ATmj_Mh3Rc4ljUy4EKw4TJ_I3uT25ec'),nt(3,'1EzHShz4PzdPvvK8BIy2y-M-9iUdjIt1f'),nt(4,'1qTQXIsIGAFQo3WvC6MelNAP4USGSzt8p'),nt(5,'1GrkzkMJQ-peWOS-yCD5sj6uefVQHe3YL'),nt(6,'1-VjX3fMYUbdywdZ1URn80fZ-jZwgc4A4'),nt(7,'10APiNszJgSenkb8l60bc1lsrSvJsnk-x'),nt(8,'1ykuGnHSSOichWwq-0ilHYSVT9vU3YTe1'),nt(9,'1Kcfa8rXzw-27aie7Jr0BFPo3j0zQOU6Q'),nt(10,'1PyJbs1wOyQ1oC-fjP3oMI15Gql8z3up_'),nt(11,'1jO7qP4YBFK2L4oCptAsUSn_pAKgKipUc')]);

    /* ── SPANISH ─────────────────────────────────────────────────────────── */
    add(gs('lang_spanish','اللغة الإسبانية'), [nt(1,'1Q62BpqZXNEAsgz1bDxP4vbPq127C2pBL'),nt(2,'17zY4ZHwTv5O1QJd2DfkGkaeB-vN62eLI'),nt(3,'1P6dlCb2qDybEOONB0-GatkTCMQ89349T'),nt(4,'10QRfz8R6M6LjrUxU0m4LK60azlayOPAQ'),nt(5,'1UYwXo3MZe1nReMCZAd0I2nJNZX5x_-wT'),nt(6,'1kq90BTmPjYYYUjZ0uUO3affK171bIWIO'),nt(7,'1LKxOJkMErkOGyGfNDlWVekSVssc-R69N'),nt(8,'1nGD_yuGj2aHkVxEdPRWAyk5B9sbvCPnK'),nt(9,'1dIc3wBGb23ar-6m3K6EIlYyE0YVRjGkT'),nt(10,'1y0b5EnIVLD_GDEqtwrAGmlAru4AiTyEs'),nt(11,'1aaNgNzdI1UmBdVA5DPjFlmudoNiSZrPO')]);

    /* ── ITALIAN ─────────────────────────────────────────────────────────── */
    add(gs('lang_italian','اللغة الإيطالية'), [nt(1,'1x4EqWbp8fPnON8qYqXBRhrfapns_GRHg'),nt(2,'16-gQM6nH6vT0rCGBkhby-ZQHiSyJLTPx'),nt(3,'1HoXJEnfP8IUU_CKw6cv6eYcixY8Fkqto')]);

}());

// ─── EXTRA EXAMS (نافع additions + مواضيع التميز) ─────────────────────────────
(function attachExtraExams() {
    const pu = id => `https://drive.google.com/file/d/${id}/preview`;
    const ne = (n, id) => ({ label: `موضوع ${String(n).padStart(2,'0')}`, source: 'nafi', examUrl: pu(id), solutionUrl: pu(id), duration: null });
    const te = (n, id, solId) => ({ label: `موضوع ${String(n).padStart(2,'0')}`, source: 'tamayoz', examUrl: pu(id), solutionUrl: solId ? pu(solId) : pu(id), duration: null });
    function gs(spec, name) { return examData[spec].subjects.find(s => s.name === name); }
    function append(subj, arr) { if (subj) subj.extraExams = [...(subj.extraExams || []), ...arr]; }

    /* ── NAFI: Math specialty – math subject (16 files) ──────────────────── */
    const mathRIADHI = [ne(1,'17uLPDZz5ObEXwXL5La0_5ZLdQJWnrqd0'),ne(2,'15NfJO6AJIkPt7Jc8LHhSliNggvsaZjIF'),ne(3,'1ysLozkt6hDo-7RF3SZ_DfhumhjRI2lOC'),ne(4,'1umWCs3WJOe_YeSdti0C76mLf-lJX53x1'),ne(5,'1ytOyTTUZnsg2WPjssUFuxEFOdwupyN6F'),ne(6,'1_6lew7VqenvwFQjZVfmHwRoutwG3Rt5D'),ne(7,'1ir49WZBT7x0J8L15ns7fduIryVKT6-9J'),ne(8,'1ZhKjoSA9n0riYEfWMMbbDn4oIcKnXrJo'),ne(9,'1QOOX-qufUKtR6B39J1CaWttBgzCMqNMn'),ne(10,'15hDZI585-ZAFzc_kstFHdgrVN26Zd7eH'),ne(11,'18M6kpzcjdROz1GnuJkh6uWg51HqCIN8O'),ne(12,'1IZO_Ju0dIo3BssPxW2zSR-mtWU9k8MFh'),ne(13,'1y3Y1odAJhl-4s7nGZQ-APC_HZ3ILZ4pp'),ne(14,'1QVP2YSXEh4XIiMRJIqorkjP8dAYY9SDm'),ne(15,'17c2u_kxV48CLL0SbyxAsu3S65Bsm2Lhx'),ne(16,'1aCUeu5utGCugux_SjMxGehTOAzwm9gTq')];

    /* ── NAFI: sciSC addition (file 26) ──────────────────────────────────── */
    append(gs('science','العلوم الطبيعية'), [ne(26,'1jo1Wv6ssVK-x30R86VIS0mFoy6uZc1NH')]);

    /* ── TAMAYOZ: Math ───────────────────────────────────────────────────── */
    gs('math','الرياضيات').extraExams = [...mathRIADHI,
        te(17,'1ZNTBvTIHZhy09pQxV0-RIt5urV9SiZPe','1uqJGhqfXa8TIKmZSH3oJNEKJZVnf6Q8e')];
    // Duplicate append for science Math removed
    // Duplicate append for tech Math removed
    // Note: mathMGMT duplicate append removed
    // Note: mathLitLang duplicate append removed - exams are updated in attachTamayozExams.

    /* ── TAMAYOZ: Natural Sciences ───────────────────────────────────────── */
    // Tamayoz Natural Sciences extra append removed

    /* ── TAMAYOZ: Physics ────────────────────────────────────────────────── */
    // Tamayoz Physics extra append removed

    // Note: acct_T duplicate append removed — exams updated in attachTamayozExams.

    // Note: Iqtisad duplicate append removed — exams updated in attachTamayozExams.

    /* ── TAMAYOZ: Law (management) ───────────────────────────────────────── */
    // Note: Law duplicate append removed — exams updated in attachTamayozExams.

    /* ── TAMAYOZ: Arabic ─────────────────────────────────────────────────── */
    // Note: arSciTech and arLitLang removed — they were full duplicates of arabicSCI_T and arabicLIT_T from attachTamayozExams.

    // Note: frTZ removed — was a full duplicate of french_T from attachTamayozExams.

    // English for literature/lang already fully handled by englishLIT_T in attachTamayozExams
    // Note: enSciTech removed — was a full duplicate of englishSCI_T (positions 31-51 = 10-30)

    // Note: The TAMAYOZ History & Geography block was removed here because it was a full duplicate of histMAIN_T, histLIT_T, and histMGMT_T from attachTamayozExams.

    // Note: The TAMAYOZ Islamic Sciences block was removed here because it was a full duplicate of islamicALL_T from attachTamayozExams.


    /* ── Renumber all extraExams sequentially so labels never repeat ──────── */
    Object.values(examData).forEach(spec =>
        spec.subjects.forEach(sub =>
            (sub.extraExams || []).forEach((e, i) => { e.label = `موضوع ${String(i+1).padStart(2,'0')}`; })
        )
    );

    /* ── CHANNEL 2025: البكالوريا التجريبية للقناة 2025 ─────────────────────
       Added AFTER renumbering so the label is preserved intact.              */
    const ch25 = (eid, sid) => ({ label: 'البكالوريا التجريبية للقناة', year: '2025', source: 'channel', examUrl: pu(eid), solutionUrl: sid ? pu(sid) : pu(eid), duration: null });

    // ── الرياضيات ──────────────────────────────────────────────────────────
    append(gs('math','الرياضيات'),    [ch25('1k8NAVtdoysieYnClVyBJ2yR3T1i6BBf0','1m6hsonc2PZqCRqICSjNO0Skt4Ox7zHy7')]);
    append(gs('science','الرياضيات'), [ch25('1EezmsS3bUs-7mAWWczeXRIAbQrx1M5xb','14eFvNB8L0HYUbuFxw3H_Sd8pimer2Xf5')]);
    ['tech_elec','tech_civil','tech_mech','tech_process'].forEach(sp => append(gs(sp,'الرياضيات'), [ch25('1tijI0A11Q9NCRWtpiwkBm4-l_S341QW0','1OcWlHda7sMKCrj42QqVWotZReysXyg3m')]));

    // ── العلوم الفيزيائية ──────────────────────────────────────────────────
    append(gs('science','العلوم الفيزيائية'), [ch25('1IgPS3Ku_0Ma1az354qscA3eSoL97KJur','1VQFMhIUH2dheM7-w-qa7C4TCSRkDfHwW'), ch25('14zKuCg5E8EyBzLSJmLLp1oSz8ZRaq3dQ','1DNljb8e-jf9TqlFxchpjLNu47DcD0AEV')]);
    ['math','tech_elec','tech_civil','tech_mech','tech_process'].forEach(sp => append(gs(sp,'العلوم الفيزيائية'), [ch25('1wv5enNecBYAyTvqL-5i76YzAj-lAm1Bs','1ttLump9L-G6SrvZ7mzIQ_mWVOcOM1BY6')]));

    // ── العلوم الطبيعية ────────────────────────────────────────────────────
    append(gs('math','العلوم الطبيعية'),    [ch25('1eewIXNeBswcabob3liAi1XaDFdHbCyPk','1qJC5xijMn_lMufP6J9RqlIkJxHwCHWdQ')]);
    append(gs('science','العلوم الطبيعية'), [ch25('1IZsaHc-m5sevJQUjbYc8ixNH4cN0HP5Q','1vLWdyy7psMYdUJMA4OVWmp7aIDEvmQGM')]);

    // ── اللغة العربية (علمي + تقني + تسيير فقط) ──────────────────────────
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(sp => append(gs(sp,'اللغة العربية'), [ch25('1b4e-y-1cC2PaXvkA6vad0wtwDGgu9p9w','1u5mPzx_A6e6JT4zf2pzBJfxxDTa1NXAA')]));

    // ── اللغة الفرنسية (الشعب العلمية والتقنية والتسيير) ──────────────────
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(sp => append(gs(sp,'اللغة الفرنسية'), [ch25('1_YqsZTBGeGqWysqmoNvU-afVAa9KMn1P','13z75EiNYiRJXlkvwbTIYjPUcVddNAIMw')]));

    // ── اللغة الإنجليزية (الشعب العلمية والتقنية والتسيير) ────────────────
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management'].forEach(sp => append(gs(sp,'اللغة الإنجليزية'), [ch25('1xjlItQMYb8T4h8xDivilOXvCqLwhBnIE','1Gpg45S3mcXydGf2srKV-srLZX8smZMB2')]));

    // ── العلوم الإسلامية (جميع الشعب) ────────────────────────────────────
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process','management','literature','lang_german','lang_spanish','lang_italian'].forEach(sp => append(gs(sp,'العلوم الإسلامية'), [ch25('1KAU22eypXNMqrJptyYzhrWGHHKdIfLuE','1rbH2yCP2lxUH9EFEu1v2NTX9HFqn3C40')]));

    // ── التاريخ والجغرافيا (رياضيات + علوم تجريبية + تقني فقط) ───────────
    ['math','science','tech_elec','tech_civil','tech_mech','tech_process'].forEach(sp => append(gs(sp,'تاريخ وجغرافيا'), [ch25('1mpKNgQpZewbZQ5taWzxwFBoZ0TnpwoI8','1o-R6CStaGEXsj2A2JqNkQM_H-igwLtAa')]));

    // ── التكنولوجيا ────────────────────────────────────────────────────────
    // كهربائية ومدنية: ملف موحد (موضوع + تصحيح معاً) — نفس الملف للاثنين
    append(gs('tech_elec','التكنولوجيا (هندسة كهربائية)'), [ch25('1l6Twuzb6nsTiS_-Lpb0prbmr1RSXgdkZ','1l6Twuzb6nsTiS_-Lpb0prbmr1RSXgdkZ')]);
    append(gs('tech_civil','التكنولوجيا (هندسة مدنية)'),   [ch25('1uD_0-f3T1wte94fNP85PeTNSzGG5OrlB','1uD_0-f3T1wte94fNP85PeTNSzGG5OrlB')]);
    // ميكانيكية وطرائق: موضوع فقط
    append(gs('tech_mech','التكنولوجيا (هندسة ميكانيكية)'), [ch25('1URKaHvk8TRSebeWvw5P1juQpw5tXmlcm','1URKaHvk8TRSebeWvw5P1juQpw5tXmlcm')]);
    append(gs('tech_process','التكنولوجيا (هندسة طرائق)'),   [ch25('1DyR_0ZMPNHhk8JARw0MlMPhoF9aqkt3W','1DyR_0ZMPNHhk8JARw0MlMPhoF9aqkt3W')]);
}());

/* ── Local storage: active exam + attempt history (this device only) ─────── */
const simStore = {
    KEY: 'bs_sim_v1',
    read() { try { return JSON.parse(localStorage.getItem(this.KEY)) || {}; } catch (e) { return {}; } },
    write(d) { try { localStorage.setItem(this.KEY, JSON.stringify(d)); } catch (e) { /* storage blocked */ } },
    active() { return this.read().active || null; },
    setActive(a) { const d = this.read(); d.active = a; this.write(d); },
    clearActive() { const d = this.read(); d.active = null; this.write(d); },
    history() { return this.read().history || []; },
    addAttempt(a) {
        const d = this.read();
        d.history = [a].concat(d.history || []).slice(0, 300);
        d.active = null;
        this.write(d);
    },
    updateAttempt(id, patch) {
        const d = this.read();
        (d.history || []).forEach(h => { if (h.id === id) Object.assign(h, patch); });
        this.write(d);
    },
    /* 'done' beats 'abandoned'; null when never opened */
    statusFor(key) {
        let st = null;
        this.history().forEach(h => {
            if (h.examUrl !== key) return;
            if (h.status === 'done') st = 'done';
            else if (!st) st = 'abandoned';
        });
        return st;
    },
    doneCount() { return this.history().filter(h => h.status === 'done').length; }
};

/* ── Small UI helpers (no browser alert/confirm pop-ups) ─────────────────── */
function simToast(msg, type) {
    let box = document.getElementById('sim-toasts');
    if (!box) { box = document.createElement('div'); box.id = 'sim-toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const t = document.createElement('div');
    const kind = type || 'info';
    t.className = 'sim-toast ' + kind;
    const ic = document.createElement('span');
    ic.className = 'sim-toast-ic';
    ic.innerHTML = '<i class="fas ' + (kind === 'danger' ? 'fa-bell' : kind === 'warning' ? 'fa-triangle-exclamation' : 'fa-circle-info') + '"></i>';
    const tx = document.createElement('span');
    tx.textContent = msg;
    t.appendChild(ic); t.appendChild(tx);
    box.appendChild(t);
    requestAnimationFrame(() => t.classList.add('show'));
    setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 4200);
}

function simConfirm(message, okLabel, cancelLabel) {
    return new Promise(resolve => {
        const wrap = document.createElement('div');
        wrap.className = 'sim-modal';
        wrap.innerHTML = '<div class="sim-modal-card" role="dialog" aria-modal="true"><div class="sim-modal-icon"><i class="fas fa-triangle-exclamation"></i></div><p></p><div class="sim-modal-actions"><button type="button" class="sim-modal-ok"></button><button type="button" class="sim-modal-cancel"></button></div></div>';
        wrap.querySelector('p').textContent = message;
        wrap.querySelector('.sim-modal-ok').textContent = okLabel || 'تأكيد';
        wrap.querySelector('.sim-modal-cancel').textContent = cancelLabel || 'إلغاء';
        const close = v => { wrap.remove(); resolve(v); };
        wrap.querySelector('.sim-modal-ok').onclick = () => close(true);
        wrap.querySelector('.sim-modal-cancel').onclick = () => close(false);
        document.body.appendChild(wrap);
        wrap.querySelector('.sim-modal-cancel').focus();
    });
}

/* Full-screen "now take the correction" overlay shown the moment an exam ends */
function simFinishOverlay(opts) {
    return new Promise(resolve => {
        const wrap = document.createElement('div');
        wrap.className = 'sim-modal sim-finish-overlay' + (opts.timeUp ? ' is-timeup' : '');
        wrap.innerHTML =
            '<div class="sim-modal-card sim-finish-card" role="dialog" aria-modal="true" aria-live="assertive">' +
            '<div class="sim-finish-ic"><i class="fas ' + (opts.timeUp ? 'fa-hourglass-end' : 'fa-flag-checkered') + '"></i></div>' +
            '<h3></h3><p class="sim-finish-sub"></p>' +
            '<div class="sim-finish-time"><span>وقتك</span><strong></strong><em>من</em><b></b></div>' +
            '<div class="sim-finish-steps"><div><i>1</i><span>افتح التصحيح النموذجي وقارن إجاباتك</span></div><div><i>2</i><span>قيّم نفسك بصدق وسجّل علامتك</span></div></div>' +
            '<button type="button" class="sim-finish-go"><i class="fas fa-clipboard-check"></i> اطّلع على التصحيح النموذجي</button></div>';
        wrap.querySelector('h3').textContent = opts.title;
        wrap.querySelector('.sim-finish-sub').textContent = opts.sub;
        wrap.querySelector('.sim-finish-time strong').textContent = opts.used;
        wrap.querySelector('.sim-finish-time b').textContent = opts.allowed;
        const btn = wrap.querySelector('.sim-finish-go');
        const close = () => { wrap.classList.add('out'); setTimeout(() => wrap.remove(), 220); document.removeEventListener('keydown', onKey); resolve(); };
        const onKey = e => { if (e.key === 'Enter' || e.key === 'Escape') close(); };
        btn.onclick = close;
        document.addEventListener('keydown', onKey);
        document.body.appendChild(wrap);
        setTimeout(() => btn.focus(), 60);
    });
}

/* ============================================
   SHARE CARD — a branded result image (1080x1350) for Telegram / Instagram.
   Drawn on a canvas in the browser: no server, no personal data, only what is on the result screen.
   ============================================ */
const SIM_SITE_URL = 'https://bac-story.com/simulation';

async function simBuildShareCanvas(d) {
    const W = 1080, H = 1350;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    try {
        await Promise.all([
            document.fonts.load('900 60px Tajawal', 'اختبار 0123'), document.fonts.load('800 30px Tajawal', 'اختبار'),
            document.fonts.load('700 30px Tajawal', 'اختبار'), document.fonts.load('400 70px Pattaya', 'BAC STORY')
        ]);
    } catch (e) { }
    const rr = (px, py, w, h, r) => { x.beginPath(); if (x.roundRect) x.roundRect(px, py, w, h, r); else { x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); } };
    const text = (s, px, py, font, color, align, dir) => { x.font = font; x.fillStyle = color; x.textAlign = align || 'center'; x.direction = dir || 'rtl'; x.textBaseline = 'alphabetic'; x.fillText(s, px, py); };
    const fit = (s, font, maxW, start, min) => { let size = start; do { x.font = font.replace('{s}', size); if (x.measureText(s).width <= maxW || size <= min) break; size -= 2; } while (true); return font.replace('{s}', size); };

    /* background */
    let g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#14297a'); g.addColorStop(.55, '#2c5cc5'); g.addColorStop(1, '#3d6ee0');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    const orb = (cx, cy, r, a) => { const og = x.createRadialGradient(cx, cy, 0, cx, cy, r); og.addColorStop(0, 'rgba(255,255,255,' + a + ')'); og.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = og; x.fillRect(cx - r, cy - r, r * 2, r * 2); };
    orb(920, 150, 380, .2); orb(100, 1230, 440, .14);

    /* header */
    text('BAC STORY', W / 2, 140, '400 84px Pattaya, serif', '#ffffff', 'center', 'ltr');
    text('محاكاة البكالوريا 2027', W / 2, 202, '700 34px Tajawal, sans-serif', 'rgba(255,255,255,.82)');

    /* white card */
    x.save(); x.shadowColor = 'rgba(8,20,70,.45)'; x.shadowBlur = 60; x.shadowOffsetY = 24;
    x.fillStyle = '#ffffff'; rr(70, 250, 940, 832, 56); x.fill(); x.restore();

    /* mode chip */
    x.font = '800 30px Tajawal, sans-serif';
    const cw = x.measureText(d.modeLabel).width + 70;
    x.fillStyle = '#eaf0ff'; rr((W - cw) / 2, 292, cw, 62, 31); x.fill();
    text(d.modeLabel, W / 2, 335, '800 30px Tajawal, sans-serif', '#2c5cc5');

    /* subject + stream */
    text(d.subject, W / 2, 438, fit(d.subject, '900 {s}px Tajawal, sans-serif', 820, 82, 44), '#14297a');
    text('الشعبة: ' + d.stream, W / 2, 492, fit('الشعبة: ' + d.stream, '700 {s}px Tajawal, sans-serif', 820, 34, 22), '#5b6a8c');

    /* ring */
    const cx = W / 2, cy = 715, R = 158;
    x.lineWidth = 28; x.lineCap = 'round';
    x.strokeStyle = '#e6edfb'; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
    if (d.score != null) {
        const frac = Math.max(0.02, Math.min(1, d.score / d.max));
        const rg = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
        rg.addColorStop(0, '#1a3a8f'); rg.addColorStop(1, '#4a7bec');
        x.strokeStyle = rg; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); x.stroke();
        text(String(d.score), cx, cy + 34, '900 112px Tajawal, sans-serif', '#14297a', 'center', 'ltr');
        text('من ' + d.max, cx, cy + 92, '700 36px Tajawal, sans-serif', '#5b6a8c');
        text('علامتي بعد التصحيح الذاتي', W / 2, 942, '700 30px Tajawal, sans-serif', '#5b6a8c');
    } else {
        const rg = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
        rg.addColorStop(0, '#1a3a8f'); rg.addColorStop(1, '#4a7bec');
        x.strokeStyle = rg; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
        x.strokeStyle = '#14297a'; x.lineWidth = 26; x.lineJoin = 'round';
        x.beginPath(); x.moveTo(cx - 62, cy + 4); x.lineTo(cx - 16, cy + 50); x.lineTo(cx + 66, cy - 44); x.stroke();
        text('أنهيت المحاكاة بنجاح', W / 2, 942, '800 34px Tajawal, sans-serif', '#14297a');
    }

    /* time boxes */
    const box = (bx, label, value) => {
        x.fillStyle = '#f2f6ff'; rr(bx, 966, 400, 96, 28); x.fill();
        text(label, bx + 200, 996, '700 24px Tajawal, sans-serif', '#5b6a8c');
        text(value, bx + 200, 1044, fit(value, '900 {s}px Tajawal, sans-serif', 360, 36, 22), '#1a3a8f');
    };
    box(580, 'الوقت المستغرق', d.used);
    box(100, 'المدة المسموحة', d.allowed);

    /* call to action */
    const cg = x.createLinearGradient(160, 0, 920, 0); cg.addColorStop(0, '#ff6b35'); cg.addColorStop(1, '#e8420e');
    x.save(); x.shadowColor = 'rgba(232,66,14,.5)'; x.shadowBlur = 36; x.shadowOffsetY = 14;
    x.fillStyle = cg; rr(160, 1125, 760, 100, 50); x.fill(); x.restore();
    text('جرّب المحاكاة مجاناً', W / 2, 1191, '900 44px Tajawal, sans-serif', '#ffffff');
    text('bac-story.com/simulation', W / 2, 1292, '700 38px Tajawal, sans-serif', 'rgba(255,255,255,.92)', 'center', 'ltr');
    return c;
}

async function simOpenShareCard(d) {
    const canvas = await simBuildShareCanvas(d);
    const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
    if (!blob) { simToast('تعذّر إنشاء الصورة، حاول مرة أخرى', 'warning'); return; }
    const url = URL.createObjectURL(blob);
    const file = new File([blob], 'bac-story-result.png', { type: 'image/png' });
    const caption = d.score != null
        ? 'أنهيت محاكاة ' + d.subject + ' (' + d.modeLabel + ') وحصلت على ' + d.score + '/' + d.max + ' في ' + d.used + '. جرّب محاكاة البكالوريا 2027 مجاناً:'
        : 'أنهيت محاكاة ' + d.subject + ' (' + d.modeLabel + ') في ' + d.used + '. جرّب محاكاة البكالوريا 2027 مجاناً:';
    const canNative = !!(navigator.canShare && navigator.share && navigator.canShare({ files: [file] }));
    /* Desktop browsers cannot attach a file to a share link, so the image goes to the clipboard and the person pastes it (Ctrl+V). */
    const canCopy = !!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem);
    const copyImage = async () => {
        try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]); return true; } catch (e) { return false; }
    };

    const wrap = document.createElement('div');
    wrap.className = 'sim-modal sim-share-overlay';
    wrap.innerHTML =
        '<div class="sim-modal-card sim-share-modal" role="dialog" aria-modal="true" aria-label="شارك نتيجتك">' +
        '<button type="button" class="sim-share-x" aria-label="إغلاق"><i class="fas fa-xmark"></i></button>' +
        '<h3>شارك نتيجتك</h3>' +
        '<img class="sim-share-img" alt="بطاقة نتيجة المحاكاة"/>' +
        (d.score == null ? '<p class="sim-share-hint">أضف علامتك أولاً في خانة التقييم لتظهر على البطاقة.</p>' : '') +
        '<div class="sim-share-actions">' +
        (canNative ? '<button type="button" class="sim-share-primary" data-act="native"><i class="fas fa-share-alt"></i> شارك الصورة</button>' : '') +
        (!canNative && canCopy ? '<button type="button" class="sim-share-primary" data-act="copy"><i class="fas fa-copy"></i> انسخ الصورة</button>' : '') +
        '<button type="button" class="sim-share-btn" data-act="download"><i class="fas fa-download"></i> حمّل الصورة</button>' +
        '<button type="button" class="sim-share-btn" data-act="telegram"><i class="fab fa-telegram-plane"></i> تيليغرام</button>' +
        '</div>' +
        '<p class="sim-share-note">' + (canNative ? 'لإنستغرام: حمّل الصورة ثم انشرها كقصة أو منشور.' : 'الصورة تُنسخ لتلصقها مع النص في تيليغرام أو واتساب. لإنستغرام: حمّل الصورة ثم انشرها.') + '</p></div>';
    wrap.querySelector('.sim-share-img').src = url;
    const close = () => { wrap.classList.add('out'); setTimeout(() => { wrap.remove(); URL.revokeObjectURL(url); }, 220); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
    wrap.querySelector('.sim-share-x').onclick = close;
    wrap.querySelectorAll('[data-act]').forEach(b => b.onclick = async () => {
        const act = b.dataset.act;
        try {
            if (act === 'native') {
                await navigator.share({ files: [file], title: 'BAC STORY', text: caption + ' ' + SIM_SITE_URL });
            } else if (act === 'download') {
                const a = document.createElement('a'); a.href = url; a.download = 'bac-story-result.png';
                document.body.appendChild(a); a.click(); a.remove();
                simToast('تم تحميل الصورة', 'info');
            } else if (act === 'copy') {
                simToast((await copyImage()) ? 'تم نسخ الصورة، الصقها (Ctrl+V) في أي محادثة' : 'تعذّر النسخ، استعمل «حمّل الصورة»', 'info');
            } else if (act === 'telegram') {
                const copying = (!canNative && canCopy) ? copyImage() : null;   /* started first, still inside the click */
                window.open('https://t.me/share/url?url=' + encodeURIComponent(SIM_SITE_URL) + '&text=' + encodeURIComponent(caption), '_blank', 'noopener');
                if (copying && await copying) simToast('تم نسخ الصورة، الصقها (Ctrl+V) في تيليغرام', 'info');
            }
            if (d.track) d.track(act);
        } catch (err) { /* user closed the share sheet */ }
    });
    document.body.appendChild(wrap);
}

/* Arabic number–noun agreement: 1 → singular «واحد», 2 → dual, 3–10 → plural, 11+ → singular accusative (تمييز). */
function simAr(n, f) {
    n = Math.abs(Math.round(n));
    if (n === 1) return f.one;
    if (n === 2) return f.two;
    if (n >= 3 && n <= 10) return n + ' ' + f.few;
    return n + ' ' + f.many;
}
const SIM_NOUN_TEST = { one: 'اختباراً واحداً', two: 'اختبارين', few: 'اختبارات', many: 'اختباراً' };
const SIM_NOUN_TOPIC = { one: 'موضوع واحد', two: 'موضوعين', few: 'مواضيع', many: 'موضوعاً' };
const SIM_NOUN_TOPIC_LBL = { one: 'موضوع واحد', two: 'موضوعان', few: 'مواضيع', many: 'موضوعاً' };
const SIM_NOUN_EX = { one: 'تمريناً واحداً', two: 'تمرينين', few: 'تمارين', many: 'تمريناً' };

/* subject icon: a Font Awesome class, "flag:xx" for a language, or a letter (Tamazight) */
function simIcon(icon, style) {
    if (icon.startsWith('flag:')) return '<span class="fi fi-' + icon.slice(5) + ' fis" style="width:28px;height:28px;border-radius:6px;"></span>';
    if (icon.startsWith('fa')) return '<i class="' + icon + '"></i>';
    return '<span class="tamazight-icon"' + (style ? ' style="' + style + '"' : '') + '>' + icon + '</span>';
}

const SIM_STEPS = ['sim-home', 'sim-sub-specialty', 'sim-lang-specialty', 'sim-subjects', 'sim-mode', 'sim-source', 'sim-exam-list', 'sim-custom-page', 'sim-exercise-page', 'sim-prep', 'sim-exam', 'sim-done'];
const SIM_TERM_DEFAULT_MIN = 120;

const simApp = {
    state: {
        mode: 'bac', specialty: null, specKey: null, subject: null, selectedExam: null,
        timer: null, totalSeconds: 0, remainingSeconds: 0, endAt: 0,
        isActive: false, isPaused: false, pausedRemaining: 0, warned: {},
        defaultMin: 0, durationMin: 0, attemptId: null, wakeLock: null,
        listFilter: { src: 'all', status: 'all' }, exMin: 0
    },

    /* ── helpers ─────────────────────────────────────────────────────────── */
    _ctx() {
        return {
            specialtyKey: this.state.specKey,
            subjectIndex: this.state.specialty ? this.state.specialty.subjects.indexOf(this.state.subject) : undefined,
            mode: this.state.mode
        };
    },
    _track(name, extra) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push(Object.assign({
            event: name, event_category: 'Simulation',
            mode: this.state.mode,
            specialty: this.state.specialty ? this.state.specialty.label : '',
            subject: this.state.subject ? this.state.subject.name : '',
            /* machine-readable stream key (math, science, tech_elec, management ...), term of a term test ('term_1'..'term_3', 'none' otherwise) and where the paper comes from */
            stream: this.state.specKey || '',
            bac_stream: this._bacStream() || undefined,
            term: this._termKey(),
            exam_source: (this.state.selectedExam && this.state.selectedExam.source) || '',
            /* ties start, finish, score and solution events of one sitting together, so they can be counted per attempt */
            attempt_id: /^(exam_|solution_viewed|sim_pause|sim_view)/.test(name) ? (this.state.attemptId || undefined) : undefined
        }, extra || {}));
    },
    _bacStream(key) {
        key = key || this.state.specKey || '';
        if (/^tech_/.test(key)) return 'tech';
        if (/^lang_/.test(key)) return 'languages';
        return key;
    },
    _termKey() {
        if (this.state.mode !== 'term') return 'none';
        const e = this.state.selectedExam || {};
        const t = (e.label || '') + ' ' + (e.sourceLabel || '');
        if (/الفصل الثالث/.test(t)) return 'term_3';
        if (/الفصل الثاني/.test(t)) return 'term_2';
        return 'term_1';
    },
    fmtSec(sec) {
        sec = Math.max(0, Math.round(sec));
        const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
        const p = [];
        if (h) p.push(h + ' سا');
        if (m) p.push(m + ' د');
        if (!h && !m) p.push(s + ' ث');
        return p.join(' ');
    },
    formatDuration(minutes) {
        const h = Math.floor(minutes / 60), m = minutes % 60;
        let res = '';
        if (h > 0) res += h + ' سا ';
        if (m > 0) res += m + ' د ';
        return res.trim();
    },
    /* Only links that really open inside our frame are accepted: Google Drive files, Google Docs/Slides, or a direct .pdf.
       Anything else (GitHub, social media, random sites) refuses to be embedded and would leave a blank frame while the timer runs. */
    _checkUrl(raw, what) {
        raw = (raw || '').trim();
        let x;
        try { x = new URL(raw); } catch (e) { return { ok: false, msg: 'الرابط غير صحيح. انسخه كاملاً من المتصفح (يبدأ بـ https://).' }; }
        if (x.protocol !== 'https:') return { ok: false, msg: 'الرابط يجب أن يبدأ بـ https:// حتى يفتح داخل الصفحة.' };
        const host = x.hostname.replace(/^www\./, '');
        if (host === 'drive.google.com') {
            if (/\/drive\/(u\/\d+\/)?folders\//.test(x.pathname)) return { ok: false, msg: 'هذا رابط مجلد وليس ملفاً. افتح الملف نفسه (PDF) ثم انسخ رابطه.' };
            const m = x.pathname.match(/\/file\/d\/([\w-]+)/) || (x.pathname === '/open' || x.pathname === '/uc' ? ['', x.searchParams.get('id')] : null);
            if (m && m[1]) return { ok: true, url: 'https://drive.google.com/file/d/' + m[1] + '/preview' };
            return { ok: false, msg: 'رابط Google Drive غير مكتمل. استعمل زر «مشاركة ← نسخ الرابط» على الملف نفسه.' };
        }
        if (host === 'docs.google.com' && /^\/(document|presentation)\/d\/[\w-]+/.test(x.pathname)) {
            const base = x.pathname.match(/^\/(document|presentation)\/d\/[\w-]+/)[0];
            return { ok: true, url: 'https://docs.google.com' + base + '/preview' };
        }
        if (/\.pdf$/i.test(x.pathname)) return { ok: true, url: x.href };
        return { ok: false, msg: (what || 'هذا الرابط') + ' غير مدعوم. استعمل رابط ملف من Google Drive، أو رابطاً مباشراً ينتهي بـ .pdf' };
    },

    /* ── navigation ──────────────────────────────────────────────────────── */
    _setSpecialty(key) {
        this.state.specKey = key;
        this.state.specialty = examData[key];
        try { (window.dataLayer = window.dataLayer || []).push({ event: 'bac_stream_detected', bac_stream: this._bacStream(key) }); } catch (e) {}
        this.state.subject = null;
        const stEl = document.getElementById('subject-title');
        if (stEl) stEl.innerText = 'مواد شعبة ' + this.state.specialty.label;
        const grid = document.getElementById('subject-grid');
        if (!grid) return; /* /simulation/<stream>/<subject> pages have no subjects screen: the stream page lists them */
        grid.innerHTML = '';
        grid.className = 'sim-subject-grid';
        /* shown highest coefficient first; `i` stays the subject's index, which saved attempts use */
        this.state.specialty.order.forEach(i => {
            const sub = this.state.specialty.subjects[i];
            const card = document.createElement('div');
            card.className = 'sim-subject-card';
            card.tabIndex = 0;
            const iconHtml = simIcon(sub.icon);
            card.innerHTML =
                '<div class="sim-subj-icon-wrap">' + iconHtml + '</div>' +
                '<div class="sim-subj-info"><div class="sim-subj-name">' + sub.name + '</div></div>' +
                '<div class="sim-subj-arrow"><i class="fas fa-arrow-left"></i></div>';
            card.onclick = () => this.selectSubject(i);
            card.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.selectSubject(i); } };
            grid.appendChild(card);
        });
    },
    _setSubject(i) {
        this.state.subject = this.state.specialty.subjects[i];
        this.state.selectedExam = null;
        const lbl = document.getElementById('mode-subject-label');
        if (lbl) lbl.innerHTML = '<span>شعبة</span> ' + this.state.specialty.label + ' <em class="sim-sep" aria-hidden="true"></em> <span>مادة</span> ' + this.state.subject.name;
        const tc = (this.state.subject.termExams || []).length;
        const bc = this._pool('bac').length;
        const tcEl = document.getElementById('mode-term-count');
        const bcEl = document.getElementById('mode-bac-count');
        if (tcEl) tcEl.textContent = tc ? simAr(tc, SIM_NOUN_TOPIC_LBL) : 'قريباً';
        if (bcEl) bcEl.textContent = bc ? simAr(bc, SIM_NOUN_TOPIC_LBL) : 'قريباً';
    },

    /* On a /simulation/<stream>/<subject> page the "home" of the player is the mode screen of that subject;
       the stream picker lives on its own page (/simulation). */
    _homeStep() { return window.SIM_ROUTE ? 'sim-mode' : 'sim-home'; },
    _enterRoute() {
        const r = window.SIM_ROUTE;
        this._setSpecialty(r.stream);
        this._setSubject(r.subject);
        history.replaceState(Object.assign({ step: 'sim-mode' }, this._ctx()), '', location.pathname + location.search);
        this.showStep('sim-mode', false);
        const m = new URLSearchParams(location.search).get('mode');
        if (m === 'term' || m === 'bac' || m === 'exercise') {
            const ok = m === 'bac' || m === 'exercise' || (this.state.subject.termExams || []).length;
            if (ok) this.chooseMode(m);
        }
    },

    _restoreStep(hs) {
        if (!hs || !hs.step) { this.showStep(this._homeStep(), false); return; }
        if (hs.step === 'sim-exam' || hs.step === 'sim-done' || hs.step === 'sim-prep') {
            this.showStep(this._homeStep(), false); return;
        }
        const needsCtx = ['sim-mode', 'sim-source', 'sim-exam-list', 'sim-custom-page', 'sim-exercise-page'];
        if (needsCtx.includes(hs.step) && (!hs.specialtyKey || hs.subjectIndex === undefined)) { this.showStep(this._homeStep(), false); return; }
        if (hs.mode) this.state.mode = hs.mode;
        if (hs.specialtyKey) this._setSpecialty(hs.specialtyKey);
        if (hs.subjectIndex !== undefined && hs.subjectIndex >= 0) this._setSubject(hs.subjectIndex);
        if (hs.step === 'sim-exam-list') this.showExamList(false);
        else this.showStep(hs.step, false);
    },

    init() {
        if (!history.state) history.replaceState({ step: this._homeStep() }, '', '');
        const resumed = this._boot();
        if (!resumed) {
            const hs = history.state;
            const sameSubject = hs && hs.specialtyKey === (window.SIM_ROUTE && window.SIM_ROUTE.stream) && hs.subjectIndex === (window.SIM_ROUTE && window.SIM_ROUTE.subject);
            if (window.SIM_ROUTE && !(sameSubject && hs.step && hs.step !== 'sim-mode')) this._enterRoute();
            else if (hs) this._restoreStep(hs);
        }

        window.addEventListener('popstate', async e => {
            if (this.state.isActive) {
                history.pushState({ step: 'sim-exam' }, '', '');
                const ok = await simConfirm('أنت في منتصف الامتحان! إذا غادرت سيُسجَّل الموضوع كـ «لم تكمله».', 'غادر', 'تابع الامتحان');
                if (ok) { this.abandonExam(); this.showStep(this._homeStep(), false); }
                return;
            }
            this._restoreStep(e.state);
        });

        /* leaving through a link (navbar, footer...) during an exam: our own modal, not the browser's.
           Reload and tab close need no warning at all: the end time is saved and the exam resumes. */
        document.addEventListener('click', async e => {
            if (!this.state.isActive) return;
            const a = e.target.closest('a[href]');
            if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
            const href = a.getAttribute('href') || '';
            if (!href || href.startsWith('#') || href.startsWith('javascript:') || href === '/simulation') return;
            e.preventDefault(); e.stopPropagation();
            const ok = await simConfirm('ستغادر صفحة الامتحان. الوقت يستمر في الجريان، ويمكنك العودة لمتابعة الاختبار ما دام الوقت لم ينتهِ.', 'غادر الصفحة', 'تابع الامتحان');
            if (ok) window.location.href = a.href;
        }, true);

        document.addEventListener('click', e => {
            const link = e.target.closest('a[href="/simulation"]');
            if (link && !window.SIM_ROUTE) { e.preventDefault(); if (!this.state.isActive) this.showStep('sim-home'); }
        });

        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && this.state.isActive) { this._tick(); this._lockScreen(); }
        });

        setInterval(() => this.checkAvailability(), 30000);
    },

    _renderSourceCounts() {
        const pool = this._pool('bac');
        const fresh = pool.filter(e => simStore.statusFor(e.examUrl) !== 'done').length;
        const a = document.getElementById('src-list-count'), b = document.getElementById('src-fresh-count');
        if (a) a.textContent = pool.length ? simAr(pool.length, SIM_NOUN_TOPIC_LBL) : 'قريباً';
        if (b) b.textContent = !pool.length ? 'قريباً' : fresh ? 'لم تحلّها بعد: ' + fresh : 'حللتَ الكل';
    },

    showStep(id, push = true, extraState = {}) {
        if (id === 'sim-source') this._renderSourceCounts();
        if (push) history.pushState(Object.assign({ step: id }, this._ctx(), extraState), '', (window.SIM_ROUTE && id === 'sim-exam-list') ? location.pathname + '?mode=' + this.state.mode : (window.SIM_ROUTE ? location.pathname : ''));
        SIM_STEPS.forEach(s => {
            const el = document.getElementById(s);
            if (el) { el.style.display = 'none'; el.classList.remove('active'); }
        });
        const target = document.getElementById(id);
        if (target) { target.style.display = 'block'; setTimeout(() => target.classList.add('active'), 30); }
        if (id === 'sim-home') this._renderHomeExtras();
        if (id === 'sim-mode' && window.SIM_ROUTE) this._renderHomeExtras();
        this._renderStepper(id);
        document.body.classList.toggle('sim-in-exam', id === 'sim-exam');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    async goBack() {
        if (this.state.isActive) {
            const ok = await simConfirm('أنت في منتصف الامتحان! إذا غادرت سيُسجَّل الموضوع كـ «لم تكمله».', 'غادر', 'تابع الامتحان');
            if (!ok) return;
            this.abandonExam();
        }
        window.history.back();
    },

    /* ── guide tabs on the home page ───────────────────────────────────── */
    guideTab(key) {
        document.querySelectorAll('.sim-guide-tab').forEach(b => { const on = b.dataset.tab === key; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); });
        document.querySelectorAll('.sim-guide-panel').forEach(p => p.classList.toggle('is-on', p.dataset.panel === key));
    },

    /* ── progress stepper (stream → subject → type → paper → start) ─────── */
    _stepIndex(id) {
        const map = { 'sim-sub-specialty': 0, 'sim-lang-specialty': 0, 'sim-subjects': 1, 'sim-mode': 2, 'sim-source': 3, 'sim-exam-list': 3, 'sim-custom-page': 3, 'sim-exercise-page': 3, 'sim-prep': 4 };
        return id in map ? map[id] : -1;
    },
    _renderStepper(id) {
        let box = document.getElementById('sim-stepper');
        if (!box) {
            const home = document.getElementById('sim-home');
            if (!home || !home.parentNode) return;
            box = document.createElement('div');
            box.id = 'sim-stepper';
            box.className = 'sim-stepper-wrap';
            home.parentNode.insertBefore(box, home);
        }
        const idx = this._stepIndex(id);
        if (idx < 0) { box.style.display = 'none'; return; }
        const labels = ['الشعبة', 'المادة', 'نوع المحاكاة', 'الموضوع', 'الانطلاق'];
        box.style.display = 'block';
        box.innerHTML = '<div class="container"><ol class="sim-stepper" aria-label="مراحل المحاكاة">' + labels.map((l, i) => {
            const up = window.SIM_ROUTE && i < 2 && i < idx ? window.SIM_ROUTE['up' + i] : '';
            const inner = '<b>' + (i < idx ? '<i class="fas fa-check"></i>' : '<span class="sim-step-n">' + (i + 1) + '</span>') + '</b><span>' + l + '</span>';
            return '<li class="' + (i < idx ? 'done' : i === idx ? 'current' : '') + '"' + (i === idx ? ' aria-current="step"' : '') + '>' + (up ? '<a href="' + up + '" style="display:contents;color:inherit;text-decoration:none">' + inner + '</a>' : inner) + '</li>';
        }).join('') + '</ol></div>';
    },

    /* bring the exam/solution frame just under the slim 48px bar so it fits one view */
    _focusLayout() {
        const l = document.getElementById('exam-layout');
        if (!l) return;
        if (getComputedStyle(l).position === 'fixed') { window.scrollTo(0, 0); return; }
        const go = () => window.scrollTo({ top: Math.max(0, l.getBoundingClientRect().top + window.scrollY - 60), behavior: 'auto' });
        go(); setTimeout(go, 120); setTimeout(go, 450);
    },

    selectSubject(i, push = true) {
        this._setSubject(i);
        this._track('sim_subject_selected');
        this.showStep('sim-mode', push, { subjectIndex: i });
    },

    chooseMode(mode) {
        this.state.mode = mode;
        this._track('sim_mode_selected');
        if (mode === 'bac') this.showStep('sim-source');
        else if (mode === 'term') this.showExamList();
        else this.showExerciseForm();
    },

    /* ── exam pools / list ───────────────────────────────────────────────── */
    _pool(mode) {
        const subj = this.state.subject;
        if (!subj) return [];
        if (mode === 'term') return subj.termExams || [];
        const pool = [];
        if (subj.examUrl) pool.push({ label: 'البكالوريا التجريبية للقناة', year: '2026', source: 'channel', examUrl: subj.examUrl, solutionUrl: subj.solutionUrl || null, duration: subj.duration });
        (subj.extraExams || []).forEach(e => pool.push(e));
        return pool;
    },

    _srcBadge(entry) {
        const map = { channel: ['channel', 'قناتي'], nafi: ['nafi', 'نافع'], tamayoz: ['tamayoz', 'مواضيع التميز'], fergani: ['other', 'فرقاني'], term: ['term', entry.sourceLabel || 'الفصل الأول'] };
        const m = map[entry.source] || ['other', 'إضافي'];
        return '<span class="sim-src-badge ' + m[0] + '">' + m[1] + '</span>';
    },

    showExamList(push = true) {
        const mode = this.state.mode;
        const pool = this._pool(mode);
        this.state.listFilter = { src: 'all', status: 'all' };
        const isTerm = mode === 'term';
        document.getElementById('exam-list-label').innerHTML = isTerm ? '<i class="fas fa-graduation-cap"></i> اختبارات الفصل الأول' : '<i class="fas fa-file-alt"></i> مواضيع البكالوريا';
        document.getElementById('exam-list-title').innerText = this.state.subject.name;
        const hasPapers = this._pool(mode).length > 0;
        document.getElementById('exam-list-sub').innerText = !hasPapers
            ? (isTerm ? 'نُجهّز اختبارات هذه المادة وسنضيفها قريباً.' : 'لا توجد مواضيع لهذه المادة حالياً.')
            : isTerm
            ? 'اختر اختباراً، وتستطيع تعديل مدته قبل أن تبدأ.'
            : 'اختر الموضوع الذي تريد حله، يظهر التصحيح بعد انتهائك.';
        document.getElementById('exam-toolbar').style.display = (isTerm && hasPapers) ? 'flex' : 'none';
        this._renderExamList();
        this.showStep('sim-exam-list', push, { mode });
    },

    setListFilter(kind, val) {
        this.state.listFilter[kind] = val;
        this._renderExamList();
    },

    _renderExamList() {
        const mode = this.state.mode;
        const pool = this._pool(mode);
        const f = this.state.listFilter;
        const filters = document.getElementById('exam-filters');
        const grid = document.getElementById('exam-list-grid');

        /* filter chips */
        const srcs = [];
        pool.forEach(e => { if (!srcs.includes(e.source)) srcs.push(e.source); });
        const srcName = { channel: 'قناتي', nafi: 'نافع', tamayoz: 'مواضيع التميز', fergani: 'فرقاني', term: 'الفصل الأول' };
        let ch = '';
        const chip = (kind, val, text) => '<button type="button" class="sim-seg-tab' + (f[kind] === val ? ' is-on' : '') + '" onclick="simApp.setListFilter(\'' + kind + '\',\'' + val + '\')">' + text + '</button>';
        const seg = (kind, inner) => '<div class="sim-seg" data-seg="' + kind + '"><span class="sim-seg-pill"></span>' + inner + '</div>';
        ch += seg('status', chip('status', 'all', 'الكل') + chip('status', 'new', 'لم أحلّه') + chip('status', 'done', 'حللته'));
        if (srcs.length > 1) {
            let si = chip('src', 'all', 'كل المصادر');
            srcs.forEach(s => { si += chip('src', s, srcName[s] || 'إضافي'); });
            ch += seg('src', si);
        }
        const prevSeg = this._segPrev || (this._segPrev = {});
        filters.innerHTML = pool.length > 6 ? ch : '';
        filters.querySelectorAll('.sim-seg').forEach(sg => {
            const pill = sg.querySelector('.sim-seg-pill'), on = sg.querySelector('.is-on'), k = sg.dataset.seg;
            if (!on) { pill.style.display = 'none'; return; }
            const to = { l: on.offsetLeft, w: on.offsetWidth }, from = prevSeg[k] || to;
            pill.style.transition = 'none'; pill.style.left = from.l + 'px'; pill.style.width = from.w + 'px';
            void pill.offsetWidth;
            pill.style.transition = ''; pill.style.left = to.l + 'px'; pill.style.width = to.w + 'px';
            prevSeg[k] = to;
            sg.classList.toggle('is-ready', to.w > 0);
        });
        if (!this._segFix) {
            this._segFix = true;
            const refit = () => { this._segFix = false; if (document.getElementById('exam-filters') && document.getElementById('exam-filters').children.length) this._renderExamList(); };
            if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const w = document.querySelector('.sim-seg-pill'); if (w && !w.offsetWidth) refit(); else this._segFix = false; });
            else this._segFix = false;
        }

        grid.innerHTML = '';
        if (pool.length === 0) {
            grid.innerHTML = '<div class="sim-empty"><i class="fas fa-hourglass-half"></i><h3>' +
                (mode === 'term' ? 'اختبارات الفصل الأول لهذه المادة قيد الإضافة' : 'لا توجد مواضيع لهذه المادة حالياً') +
                '</h3><p>يمكنك في الأثناء حلّ ملفك الخاص بالرابط وبمؤقت.</p>' +
                '<button type="button" class="sim-primary-btn" onclick="simApp.showCustomForm()"><i class="fas fa-link"></i> موضوعي الخاص</button></div>';
            return;
        }
        let shown = 0;
        pool.forEach(entry => {
            const st = simStore.statusFor(entry.examUrl);
            if (f.status === 'new' && st === 'done') return;
            if (f.status === 'done' && st !== 'done') return;
            if (f.src !== 'all' && entry.source !== f.src) return;
            shown++;
            const card = document.createElement('div');
            card.className = 'sim-exam-entry-card' + (st ? ' is-' + st : '');
            card.tabIndex = 0;
            const dur = entry.duration || this.state.subject.duration;
            const badge = st === 'done' ? '<span class="sim-state done"><i class="fas fa-check"></i> حللته</span>'
                : st === 'abandoned' ? '<span class="sim-state half"><i class="fas fa-rotate-right"></i> لم تكمله</span>' : '';
            card.innerHTML =
                '<div class="exam-card-icon"><i class="fas fa-file-alt"></i></div>' +
                '<div class="exam-card-label">' + entry.label + '</div>' +
                '<div class="exam-card-meta">' + this._srcBadge(entry) +
                (entry.year ? '<span class="sim-year-chip">' + entry.year + '</span>' : '') +
                (mode === 'term' ? '<span class="sim-year-chip"><i class="fas fa-clock"></i> ' + this.formatDuration(dur) + '</span>' : '') + '</div>' +
                badge +
                '<div class="exam-card-start"><span>ابدأ <i class="fas fa-arrow-left"></i></span></div>';
            card.onclick = () => this._loadExam(entry);
            card.onkeydown = e => { if (e.key === 'Enter') this._loadExam(entry); };
            grid.appendChild(card);
        });
        if (!shown) grid.innerHTML = '<div class="sim-empty"><i class="fas fa-filter"></i><h3>لا توجد نتائج بهذه الفلاتر</h3></div>';
    },

    pickRandom() {
        const pool = this._pool(this.state.mode);
        if (!pool.length) { simToast('لا توجد مواضيع متاحة لهذه المادة حالياً.', 'warning'); return; }
        const fresh = pool.filter(e => simStore.statusFor(e.examUrl) !== 'done');
        const src = fresh.length ? fresh : pool;
        this._pickMethod = 'random';
        this._loadExam(src[Math.floor(Math.random() * src.length)]);
    },

    /* ── custom file (bac / term) ────────────────────────────────────────── */
    showCustomForm() {
        const term = this.state.mode === 'term';
        document.getElementById('custom-title').textContent = term ? 'ملفي الخاص - اختبار الفصل الأول' : 'موضوعي الخاص';
        const dur = term ? SIM_TERM_DEFAULT_MIN : (this.state.subject ? this.state.subject.duration : 150);
        document.getElementById('custom-dur-display').textContent = this.formatDuration(dur);
        document.getElementById('custom-dur-note').textContent = term ? 'مدة مقترحة، وتستطيع تعديلها قبل البداية' : 'حسب المادة المختارة';
        this.showStep('sim-custom-page');
    },

    startCustomExam() {
        const url = document.getElementById('custom-exam-url').value.trim();
        const sol = document.getElementById('custom-sol-url').value.trim();
        if (!url) { simToast('الصق رابط الموضوع أولاً.', 'warning'); return; }
        const cu = this._checkUrl(url, 'رابط الموضوع');
        if (!cu.ok) { simToast(cu.msg, 'warning'); return; }
        const cs = sol ? this._checkUrl(sol, 'رابط التصحيح') : null;
        if (cs && !cs.ok) { simToast(cs.msg, 'warning'); return; }
        const term = this.state.mode === 'term';
        this._pickMethod = 'custom_file';
        this._loadExam({
            label: term ? 'اختبار خاص' : 'موضوع خاص', source: 'custom', custom: true,
            examUrl: cu.url,
            solutionUrl: cs ? cs.url : null,
            duration: term ? SIM_TERM_DEFAULT_MIN : (this.state.subject ? this.state.subject.duration : 150)
        });
    },

    /* ── single exercise ─────────────────────────────────────────────────── */
    showExerciseForm() {
        this.state.exMin = 0;
        ['ex-url', 'ex-sol-url', 'ex-points'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
        document.querySelectorAll('#ex-chips .sim-chip').forEach(c => c.classList.remove('is-on'));
        this._renderExTime();
        this.showStep('sim-exercise-page');
    },
    exPointsInput() {
        const p = parseFloat(document.getElementById('ex-points').value);
        document.querySelectorAll('#ex-chips .sim-chip').forEach(c => c.classList.remove('is-on'));
        this.state.exMin = p > 0 ? Math.max(5, Math.round(p * 10)) : 0;
        this._renderExTime();
    },
    exPickMin(min, btn) {
        this.state.exMin = min;
        document.querySelectorAll('#ex-chips .sim-chip').forEach(c => c.classList.toggle('is-on', c === btn));
        document.getElementById('ex-points').value = '';
        this._renderExTime();
    },
    _renderExTime() {
        const el = document.getElementById('ex-time-display');
        const m = this.state.exMin;
        el.innerHTML = m ? '<i class="fas fa-hourglass-half"></i> الوقت الأقصى: <strong>' + this.formatDuration(m) + '</strong>' : '<i class="fas fa-hourglass-half"></i> سيظهر الوقت الأقصى هنا';
        el.classList.toggle('set', !!m);
    },
    startExercise() {
        const url = document.getElementById('ex-url').value.trim();
        const sol = document.getElementById('ex-sol-url').value.trim();
        if (!url) { simToast('الصق رابط التمرين أولاً.', 'warning'); return; }
        const cu = this._checkUrl(url, 'رابط التمرين');
        if (!cu.ok) { simToast(cu.msg, 'warning'); return; }
        const cs = sol ? this._checkUrl(sol, 'رابط التصحيح') : null;
        if (cs && !cs.ok) { simToast(cs.msg, 'warning'); return; }
        if (!this.state.exMin) { simToast('أدخل عدد النقاط أو اختر مدة.', 'warning'); return; }
        const p = parseFloat(document.getElementById('ex-points').value);
        this._pickMethod = 'exercise';
        this._loadExam({
            label: 'تمرين واحد', source: 'exercise', custom: true,
            examUrl: cu.url,
            solutionUrl: cs ? cs.url : null,
            duration: this.state.exMin, points: p > 0 ? p : null
        });
    },

    /* ── prep ────────────────────────────────────────────────────────────── */
    parseSchedule(s) { return s && /^\d{4}-\d{2}-\d{2}/.test(s) ? new Date(s) : null; },

    checkAvailability() {
        const entry = this.state.selectedExam;
        const startBtn = document.getElementById('sim-start-btn');
        const msg = document.getElementById('availability-msg');
        if (!entry || !startBtn) return;
        const at = this.parseSchedule(entry.scheduleAt);
        const arrived = at ? Date.now() >= at.getTime() - 60000 : true;
        const ok = !!entry.examUrl && arrived;
        startBtn.style.display = ok ? 'inline-flex' : 'none';
        msg.style.display = ok ? 'none' : 'flex';
        if (!ok && at) msg.querySelector('span').textContent = 'سيكون الموضوع متوفراً ابتداءً من ' + at.toLocaleString('ar-DZ', { dateStyle: 'full', timeStyle: 'short' });
    },

    _loadExam(entry) {
        const subj = this.state.subject;
        const mode = this.state.mode;
        this.state.selectedExam = entry;
        this._track('sim_exam_loaded', { detail: this._pickMethod || 'list' });
        this._pickMethod = '';
        const def = entry.duration || subj.duration;
        this.state.defaultMin = def;
        this.state.durationMin = def;
        const adjustable = mode !== 'bac';

        document.getElementById('pre-exam-title').innerText = entry.label === 'تمرين واحد' ? subj.name + ' - تمرين واحد' : (entry.custom ? subj.name + ' - ' + entry.label : subj.name + ' - ' + entry.label);
        document.getElementById('pre-exam-label').innerHTML = mode === 'term' ? '<i class="fas fa-graduation-cap"></i> اختبار الفصل الأول' : mode === 'exercise' ? '<i class="fas fa-ruler-combined"></i> تمرين واحد' : '<i class="fas fa-file-alt"></i> موضوع بكالوريا تجريبي';
        document.getElementById('meta-spec').innerText = this.state.specialty.label;
        document.getElementById('meta-sub').innerText = subj.name;
        document.getElementById('exam-iframe').src = entry.examUrl || 'about:blank';
        document.getElementById('exam-download-btn').href = entry.examUrl || '#';

        const ic = document.querySelector('#sim-prep .sim-prestart-icon');
        if (ic) ic.innerHTML = simIcon(subj.icon, 'font-size:2.8rem;margin:0;');

        document.getElementById('dur-adjust').style.display = adjustable ? 'block' : 'none';
        document.getElementById('pre-exam-note').textContent = adjustable
            ? (mode === 'exercise' ? 'القاعدة: كل نقطة = 10 دقائق كحد أقصى. عدّل الوقت إن أردت.' : 'المدة مقترحة حسب المادة، عدّلها إن كان اختبارك أقصر أو أطول.')
            : 'المدة رسمية وثابتة، كما في الامتحان الحقيقي.';
        document.getElementById('pre-exam-note').dataset.mode = mode;
        this._renderPrep();
        document.getElementById('exam-layout').classList.remove('exam-active');
        document.getElementById('timer-side').style.display = 'none';
        this.checkAvailability();
        this.showStep('sim-prep');
    },

    _renderPrep() {
        const min = this.state.durationMin;
        this.state.totalSeconds = min * 60;
        this.state.remainingSeconds = this.state.totalSeconds;
        const mode = this.state.mode;
        document.getElementById('pre-exam-duration').innerHTML = (mode === 'bac' ? 'المدة الرسمية: ' : 'المدة: ') + '<span class="sim-duration-text">' + this.formatDuration(min) + '</span>';
        document.getElementById('meta-dur').innerText = this.formatDuration(min);
        const _adj = document.getElementById('dur-adjust').style.display !== 'none';
        document.getElementById('pre-exam-duration').style.display = _adj ? 'none' : '';
        const v = document.getElementById('dur-adjust-val'); if (v) v.textContent = this.formatDuration(min);
        const c = document.getElementById('dur-custom'); if (c) c.value = '';
        const step = mode === 'exercise' ? 5 : 15;
        const lab = document.getElementById('dur-step-label'); if (lab) lab.textContent = step;
        const lab2 = document.getElementById('dur-step-label2'); if (lab2) lab2.textContent = step;
        const tips = {
            term: ['fa-graduation-cap', 'تعامل معه كامتحان حقيقي: بلا هاتف ولا توقف، والتصحيح يظهر فور أن تنهي.'],
            bac: ['fa-stopwatch', 'استغل نصف الساعة المخصصة لاختيار الموضوع: صنّف الأسئلة إلى «متمكن منه» و«متردد فيه» و«صعب جداً».'],
            exercise: ['fa-ruler-combined', 'القاعدة: النقاط × 10 = الدقائق كحد أقصى، فلا تتجاوزها.']
        };
        const tp = tips[mode] || tips.bac;
        const tipEl = document.getElementById('pre-exam-tip');
        if (tipEl) tipEl.innerHTML = '<i class="fas ' + tp[0] + '"></i><span>' + tp[1] + '</span>';
        const rb = document.getElementById('dur-reset');
        if (rb) rb.style.display = this.state.durationMin !== this.state.defaultMin ? 'inline-flex' : 'none';
        this.renderTimer();
    },
    adjustDuration(dir) {
        const step = this.state.mode === 'exercise' ? 5 : 15;
        this.state.durationMin = Math.min(360, Math.max(5, this.state.durationMin + dir * step));
        this._renderPrep();
    },
    setCustomDuration(val) {
        const n = parseInt(val, 10);
        if (!(n >= 5 && n <= 360)) { simToast('أدخل مدة بين 5 و360 دقيقة.', 'warning'); return; }
        this.state.durationMin = n;
        this._renderPrep();
        document.getElementById('dur-custom').value = n;
    },
    resetDuration() { this.state.durationMin = this.state.defaultMin; this._renderPrep(); },

    /* ── exam run ────────────────────────────────────────────────────────── */
    _persistActive() {
        const e = this.state.selectedExam || {};
        simStore.setActive({
            id: this.state.attemptId, mode: this.state.mode, specKey: this.state.specKey,
            subjectIndex: this.state.specialty.subjects.indexOf(this.state.subject),
            entry: { label: e.label, source: e.source, sourceLabel: e.sourceLabel, year: e.year, custom: !!e.custom, examUrl: e.examUrl, solutionUrl: e.solutionUrl || null, duration: e.duration, points: e.points || null },
            totalSeconds: this.state.totalSeconds, endAt: this.state.endAt,
            paused: this.state.isPaused, pausedRemaining: this.state.pausedRemaining, startedAt: this.state.startedAt || Date.now()
        });
    },

    _enterExamScreen() {
        this.showStep('sim-exam', false);
        document.getElementById('exam-layout').classList.add('exam-active');
        document.getElementById('exam-layout').classList.remove('is-paused');
        document.getElementById('timer-side').style.display = 'flex';
        document.getElementById('review-side').style.display = 'none';
        document.getElementById('sol-back-btn').style.display = 'none';
        document.getElementById('pause-btn').style.display = this.state.mode === 'exercise' ? 'inline-flex' : 'none';
        document.getElementById('finish-btn').style.display = 'inline-flex';
        this._focusLayout();
        document.getElementById('timer-badge-text').textContent = 'جاري الامتحان';
        this._lockScreen();
        this._unlockAudio();
        if (this.state.timer) clearInterval(this.state.timer);
        this.state.timer = setInterval(() => this._tick(), 250);
        this._tick();
    },

    startExam() {
        const s = this.state;
        s.totalSeconds = s.durationMin * 60;
        s.remainingSeconds = s.totalSeconds;
        s.endAt = Date.now() + s.totalSeconds * 1000;
        s.isActive = true; s.isPaused = false; s.pausedRemaining = 0; s.warned = {};
        s.attemptId = 'a' + Date.now();
        s.startedAt = Date.now();
        s.resumedAttempt = false;
        /* sent first, before any screen, sound or history work that could throw and lose the event */
        this._track('exam_started', { allowed_seconds: s.totalSeconds });
        this._persistActive();
        try { sessionStorage.setItem('bs_sim_live', '1'); } catch (e) { }
        this._enterExamScreen();
        history.pushState({ step: 'sim-exam' }, '', '');
        try { this._playBell(); } catch (e) { }
    },

    _playBell() {
        const sound = document.getElementById('end-sound');
        if (!sound) return;
        sound.currentTime = 0;
        const p = sound.play();
        if (p && p.catch) p.catch(() => { });
    },

    _tick() {
        const s = this.state;
        if (!s.isActive || s.isPaused) return;
        const rem = Math.max(0, Math.ceil((s.endAt - Date.now()) / 1000));
        if (rem !== s.remainingSeconds) {
            s.remainingSeconds = rem;
            this.renderTimer();
            this._warn(rem);
        }
        if (rem <= 0) this.endExam(true, true);
    },

    _warn(rem) {
        const s = this.state;
        if (rem <= 900 && rem > 0 && s.totalSeconds > 1800 && !s.warned[900]) { s.warned[900] = 1; simToast('تبقّت 15 دقيقة', 'warning'); this._cue('warn', 'تبقّت 15 دقيقة'); }
        if (rem <= 300 && rem > 0 && s.totalSeconds > 900 && !s.warned[300]) { s.warned[300] = 1; simToast('تبقّت 5 دقائق، راجع إجاباتك', 'danger'); this._cue('danger', 'تبقّت 5 دقائق'); }
    },

    togglePause() {
        const s = this.state;
        if (!s.isActive || s.mode !== 'exercise') return;
        const layout = document.getElementById('exam-layout');
        const btn = document.getElementById('pause-btn');
        this._track('sim_pause_toggled', { detail: s.isPaused ? 'resumed' : 'paused' });
        if (!s.isPaused) {
            s.isPaused = true; s.pausedRemaining = s.remainingSeconds;
            layout.classList.add('is-paused');
            btn.innerHTML = '<i class="fas fa-play"></i> استئناف';
            document.getElementById('timer-badge-text').textContent = 'متوقف مؤقتاً';
        } else {
            s.isPaused = false; s.endAt = Date.now() + s.pausedRemaining * 1000;
            layout.classList.remove('is-paused');
            btn.innerHTML = '<b class="sim-pause-ic">❚❚</b> إيقاف مؤقت';
            document.getElementById('timer-badge-text').textContent = 'جاري الامتحان';
        }
        this._persistActive();
    },

    renderTimer() {
        const s = this.state.remainingSeconds;
        const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
        const display = document.getElementById('timer-display');
        const parts = display.querySelectorAll('span:not(.sep)');
        const vals = [h, m, sec].map(v => v.toString().padStart(2, '0'));
        if (parts.length === 3) { parts[0].textContent = vals[0]; parts[1].textContent = vals[1]; parts[2].textContent = vals[2]; }
        const pct = this.state.totalSeconds ? (s / this.state.totalSeconds) * 100 : 0;
        const bar = document.getElementById('timer-bar');
        bar.style.width = pct + '%';
        bar.classList.remove('warning', 'critical');
        display.classList.remove('critical');
        if (pct < 20 && pct >= 5) bar.classList.add('warning');
        else if (pct < 5) { bar.classList.add('critical'); display.classList.add('critical'); }
    },

    /* keep the screen on: native Wake Lock where it exists; otherwise (older iPhones, some in-app browsers)
       a tiny silent looping video started from the Start tap, the same trick NoSleep.js uses */
    async _lockScreen() {
        const s = this.state;
        try {
            if ('wakeLock' in navigator) {
                if (!s.wakeLock) {
                    s.wakeLock = await navigator.wakeLock.request('screen');
                    s.wakeLock.addEventListener('release', () => { s.wakeLock = null; });
                }
                return;
            }
        } catch (e) { /* refused (battery saver...) -> use the video fallback */ }
        this._noSleepStart();
    },
    _noSleepStart() {
        try {
            if (!this._nsVideo) {
                const v = document.createElement('video');
                v.setAttribute('playsinline', ''); v.setAttribute('muted', ''); v.setAttribute('aria-hidden', 'true');
                v.muted = true; v.loop = true; v.tabIndex = -1;
                v.style.cssText = 'position:fixed;left:-10px;bottom:-10px;width:2px;height:2px;opacity:.01;pointer-events:none';
                v.src = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAMdbW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAkd0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAABAAAAAQAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAG/bWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABam1pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAASpzdGJsAAAAtnN0c2QAAAAAAAAAAQAAAKZhdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAABAAEABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAALGF2Y0MBQsAK/+EAFWdCwArd7ARAAAADAEAAAAMBA8SJ4AEABGjOD8gAAAAQcGFzcAAAAAEAAAABAAAAFGJ0cnQAAAAAAAAKnAAACpwAAAAYc3R0cwAAAAAAAAABAAAABAAAIAAAAAAcc3RzYwAAAAAAAAABAAAAAQAAAAQAAAABAAAAJHN0c3oAAAAAAAAAAAAAAAQAAAJxAAAAEgAAABIAAAASAAAAFHN0Y28AAAAAAAAAAQAAA00AAABidWR0YQAAAFptZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAAC1pbHN0AAAAJal0b28AAAAdZGF0YQAAAAEAAAAATGF2ZjYwLjE2LjEwMAAAAAhmcmVlAAACr21kYXQAAAJbBgX//1fcRem95tlIt5Ys2CDZI+7veDI2NCAtIGNvcmUgMTY0IHIzMTA4IDMxZTE5ZjkgLSBILjI2NC9NUEVHLTQgQVZDIGNvZGVjIC0gQ29weWxlZnQgMjAwMy0yMDIzIC0gaHR0cDovL3d3dy52aWRlb2xhbi5vcmcveDI2NC5odG1sIC0gb3B0aW9uczogY2FiYWM9MCByZWY9MSBkZWJsb2NrPTE6MDowIGFuYWx5c2U9MHgxOjB4MSBtZT1oZXggc3VibWU9MiBwc3k9MSBwc3lfcmQ9MS4wMDowLjAwIG1peGVkX3JlZj0wIG1lX3JhbmdlPTE2IGNocm9tYV9tZT0xIHRyZWxsaXM9MCA4eDhkY3Q9MCBjcW09MCBkZWFkem9uZT0yMSwxMSBmYXN0X3Bza2lwPTEgY2hyb21hX3FwX29mZnNldD0wIHRocmVhZHM9MSBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD0xIGtleWludF9taW49MSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmM9Y3JmIG1idHJlZT0wIGNyZj0yMy4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAADmWIhAS///8PRQABL7+AAAAADmWIggF////D0UAAVefgAAAADmWIhAX///8PRQABV5+AAAAADmWIggF////D0UAAVefg';
                document.body.appendChild(v);
                this._nsVideo = v;
            }
            const p = this._nsVideo.play();
            if (p && p.catch) p.catch(() => {
                /* needs a user gesture (e.g. after a reload): retry on the next tap */
                const retry = () => { if (this.state.isActive) this._noSleepStart(); };
                document.addEventListener('touchend', retry, { once: true });
                document.addEventListener('click', retry, { once: true });
            });
        } catch (e) { }
    },
    _unlockScreen() {
        try { if (this.state.wakeLock) this.state.wakeLock.release(); } catch (e) { }
        this.state.wakeLock = null;
        try { if (this._nsVideo) this._nsVideo.pause(); } catch (e) { }
    },

    /* sound + alerts. iPhones have no vibration, so alerts also flash the timer, blink the tab title
       and (only where vibration is missing) play a soft beep. Audio is unlocked by the Start tap. */
    _unlockAudio() {
        try {
            const A = window.AudioContext || window.webkitAudioContext;
            if (A && !this._ac) this._ac = new A();
            if (this._ac && this._ac.state === 'suspended') this._ac.resume();
        } catch (e) { }
        try {
            const snd = document.getElementById('end-sound');
            if (snd && !this._sndUnlocked) {
                snd.muted = true;
                const p = snd.play();
                const done = () => { try { snd.pause(); snd.currentTime = 0; } catch (e) { } snd.muted = false; this._sndUnlocked = true; };
                if (p && p.then) p.then(done).catch(() => { snd.muted = false; }); else done();
            }
        } catch (e) { }
    },
    _beep(times) {
        try {
            const ac = this._ac;
            if (!ac) return;
            if (ac.state === 'suspended') ac.resume();
            let t = ac.currentTime;
            for (let i = 0; i < times; i++) {
                const o = ac.createOscillator(), g = ac.createGain();
                o.type = 'sine'; o.frequency.value = 880;
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
                o.connect(g); g.connect(ac.destination);
                o.start(t); o.stop(t + 0.22);
                t += 0.32;
            }
        } catch (e) { }
    },
    _cue(level, title) {
        const pattern = level === 'end' ? [400, 150, 400, 150, 400] : level === 'danger' ? [200, 100, 200] : 200;
        const vibrated = typeof navigator.vibrate === 'function' && navigator.vibrate(pattern);
        if (!vibrated && level !== 'end') this._beep(level === 'danger' ? 2 : 1);
        const side = document.getElementById('timer-side');
        if (side) { side.classList.remove('sim-flash'); void side.offsetWidth; side.classList.add('sim-flash'); setTimeout(() => side.classList.remove('sim-flash'), 2000); }
        if (title) {
            if (this._origTitle == null) this._origTitle = document.title;
            document.title = '\u23F0 ' + title;
            clearTimeout(this._titleT);
            this._titleT = setTimeout(() => { document.title = this._origTitle; this._origTitle = null; }, 8000);
        }
    },

    _attempt(status, spent) {
        const e = this.state.selectedExam || {};
        return {
            id: this.state.attemptId, mode: this.state.mode, specKey: this.state.specKey,
            subject: this.state.subject.name, label: e.label, examUrl: e.examUrl,
            usedSec: spent, allowedSec: this.state.totalSeconds, status: status,
            points: e.points || null, ts: Date.now(), score: null, max: null
        };
    },

    endExam(completed, timeUp) {
        const s = this.state;
        if (!s.isActive) return;
        const spent = Math.min(s.totalSeconds, s.totalSeconds - s.remainingSeconds);
        this.cleanup();
        simStore.addAttempt(this._attempt('done', spent));
        if (timeUp) { this._playBell(); this._cue('end', 'انتهى الوقت'); }

        const usedPct = s.totalSeconds ? Math.min(100, Math.round(spent / s.totalSeconds * 100)) : 0;
        document.getElementById('done-title').textContent = timeUp ? 'انتهى الوقت!' : 'أحسنت!';
        document.getElementById('done-msg').textContent = timeUp
            ? 'استغرقت كامل الوقت المخصص. اطّلع الآن على التصحيح وقيّم نفسك.'
            : (usedPct <= 70 ? 'أنهيت قبل الوقت بفترة جيدة، تأكد أنك راجعت إجاباتك.' : 'أنهيت ضمن الوقت المسموح. مجهود رائع!');
        document.getElementById('done-used').textContent = this.fmtSec(spent) || '0 ث';
        document.getElementById('done-allowed').textContent = this.fmtSec(s.totalSeconds);
        const bar = document.getElementById('done-bar');
        bar.style.width = usedPct + '%';
        bar.classList.toggle('over', usedPct >= 100);

        const max = (s.selectedExam && s.selectedExam.points) || 20;
        const inp = document.getElementById('score-input');
        inp.value = ''; inp.max = max; inp.step = '0.25';
        document.getElementById('score-max').textContent = '/ ' + max;
        document.getElementById('score-saved').style.visibility = 'hidden';
        document.getElementById('score-save-btn').disabled = false;
        const hasSol = !!this._solutionUrl();
        if (hasSol) { this._mountScore('review-score-slot'); document.getElementById('score-box').style.display = 'none'; }
        else this._mountScore('done-score-slot');
        document.getElementById('done-solution-btn').style.display = hasSol ? 'inline-flex' : 'none';
        this._renderNext('next-actions', false);
        this.state.lastMax = max;

        document.getElementById('done-progress').textContent = this._progressLine();
        this._track('exam_completed', { time_spent_seconds: spent, allowed_seconds: s.totalSeconds, time_up: !!timeUp, resumed: !!s.resumedAttempt });
        if (hasSol) {
            /* finishing goes straight to the official solution, with the score box and next steps beside it */
            this.showSolution();   /* loads behind the overlay so it is ready when the student continues */
            document.getElementById('sol-back-btn').style.display = 'none';
            simFinishOverlay({
                timeUp: !!timeUp,
                title: timeUp ? 'انتهى الوقت!' : 'أحسنت، أنهيت الامتحان!',
                sub: timeUp ? 'توقّف عن الكتابة. حان وقت التصحيح.' : 'الآن حان وقت التصحيح: لا تتجاوز هذه الخطوة، فهي التي ترفع مستواك.',
                used: this.fmtSec(spent) || '0 ث',
                allowed: this.fmtSec(s.totalSeconds)
            });
        } else {
            this.showStep('sim-done', false);
        }
    },

    saveScore() {
        const inp = document.getElementById('score-input');
        const v = parseFloat(String(inp.value).replace(',', '.'));
        const max = this.state.lastMax || 20;
        if (isNaN(v) || v < 0 || v > max) { simToast('أدخل علامة بين 0 و' + max, 'warning'); return; }
        simStore.updateAttempt(this.state.attemptId, { score: v, max: max });
        document.getElementById('score-saved-text').textContent = 'حُفظت: ' + v + ' / ' + max;
        document.getElementById('score-saved').style.visibility = 'visible';
        document.getElementById('done-progress').textContent = this._progressLine();
        document.getElementById('score-save-btn').disabled = true;
        this._track('exam_scored', { score: v, max: max });
    },

    _solutionUrl() {
        const e = this.state.selectedExam;
        return (e && e.solutionUrl) || (this.state.mode === 'bac' && this.state.subject.solutionUrl) || null;
    },

    /* one score box, mounted either next to the solution or (when a paper has no solution) on the results card */
    _mountScore(slotId) {
        const box = document.getElementById('score-box');
        const slot = document.getElementById(slotId);
        if (box && slot && box.parentNode !== slot) slot.appendChild(box);
        if (box) box.style.display = 'block';
    },

    /* solution screen: flip between the question paper and its correction (both stay loaded, so scroll positions survive) */
    setSolView(v) {
        const sw = document.getElementById('sol-switch'), sol = document.getElementById('exam-iframe'), q = document.getElementById('exam-q-iframe');
        if (!sw || !sol || !q) return;
        if (v === 'exam' && !this._examUrlForView) v = 'sol';
        if (v === 'exam' && q.getAttribute('src') !== this._examUrlForView) q.src = this._examUrlForView;
        if (sw.dataset.view !== v) this._track('sim_view_toggled', { detail: v === 'exam' ? 'question' : 'correction' });
        sw.dataset.view = v;
        sw.querySelectorAll('.sim-view-tab').forEach(t => { const on = t.dataset.v === v; t.classList.toggle('is-on', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
        sol.style.display = v === 'sol' ? '' : 'none';
        q.style.display = v === 'exam' ? '' : 'none';
        const a = document.getElementById('exam-download-btn');
        if (a) a.href = (v === 'exam' ? this._examUrlForView : this._solUrl) || '#';
    },

    backToResult() { this.showStep('sim-done', false); },

    showSolution() {
        const solUrl = this._solutionUrl();
        if (!solUrl) { simToast('التصحيح غير متوفر لهذا الموضوع حالياً.', 'warning'); return; }
        this._mountScore('review-score-slot');
        this._renderNext('review-actions', true);
        document.getElementById('rv-used').textContent = document.getElementById('done-used').textContent;
        document.getElementById('rv-allowed').textContent = document.getElementById('done-allowed').textContent;
        this.showStep('sim-exam', false);
        document.getElementById('timer-side').style.display = 'none';
        document.getElementById('review-side').style.display = 'flex';
        document.getElementById('exam-layout').classList.add('exam-active');
        document.getElementById('exam-layout').classList.remove('is-paused');
        document.getElementById('sol-back-btn').style.display = 'inline-flex';
        document.getElementById('exam-iframe').src = solUrl;
        document.getElementById('exam-download-btn').href = solUrl;
        this._solUrl = solUrl;
        this._examUrlForView = (this.state.selectedExam && this.state.selectedExam.examUrl) || null;
        const sw = document.getElementById('sol-switch');
        if (sw) { sw.style.display = this._examUrlForView ? 'flex' : 'none'; }
        this.setSolView('sol');
        this._focusLayout();
        this._track('solution_viewed');
    },

    /* ── what to do next (results card + solution side panel) ───────────── */
    _renderNext(containerId, compact) {
        const el = document.getElementById(containerId);
        if (!el) return;
        const ex = this.state.mode === 'exercise';
        const items = [];
        items.push(['fa-random', ex ? 'تمرين آخر' : 'موضوع جديد لم أحلّه', ex ? 'ألصق رابط تمرين جديد' : 'نختار لك واحداً من نفس المادة', 'nextFresh']);
        if (!ex) items.push(['fa-list-alt', 'اختر من القائمة', 'كل مواضيع المادة وحالتها', 'listAgain']);
        items.push(['fa-rotate-right', 'أعد المحاولة', ex ? 'نفس التمرين بمؤقت جديد' : 'نفس الموضوع بمؤقت جديد', 'retrySame']);
        items.push(['fa-book-open', 'مادة أخرى', 'نفس الشعبة', 'otherSubject']);
        items.push(['fa-share-alt', 'شارك نتيجتك', 'صورة جاهزة لتيليغرام وإنستغرام', 'shareResult']);
        items.push(['fa-home', 'الرئيسية', 'العودة إلى صفحة المحاكاة', 'goSimHome']);
        el.innerHTML = items.map(i => '<button type="button" class="sim-next-card" onclick="simApp.' + i[3] + '()"><span class="sim-next-ic"><i class="fas ' + i[0] + '"></i></span><span class="sim-next-tx"><strong>' + i[1] + '</strong>' + (compact ? '' : '<small>' + i[2] + '</small>') + '</span></button>').join('');
    },

    goSimHome() { this._track('sim_home'); location.href = '/simulation'; },

    scrollToGuide(e) {
        if (e) e.preventDefault();
        const el = document.getElementById('strategy-section');
        if (!el) return;
        const calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        el.classList.remove('sim-guide-ping'); void el.offsetWidth; el.classList.add('sim-guide-ping');
        this._track('guide_link_clicked');
    },

    shareResult() {
        const st = this.state;
        const att = simStore.history().find(h => h.id === st.attemptId);
        if (!att) { simToast('أنهِ المحاكاة أولاً ثم شارك نتيجتك', 'info'); return; }
        const labels = { term: 'اختبار الفصل الأول', bac: 'موضوع بكالوريا', exercise: 'تمرين واحد' };
        simOpenShareCard({
            modeLabel: labels[att.mode] || 'محاكاة',
            subject: att.subject || '',
            stream: (st.specialty && st.specialty.label) || '',
            score: att.score != null ? att.score : null,
            max: att.max || 20,
            used: this.fmtSec(att.usedSec) || '0 ث',
            allowed: this.fmtSec(att.allowedSec) || '',
            track: method => this._track('result_shared', { detail: method, has_score: att.score != null })
        });
    },

    nextFresh() {
        const mode = this.state.mode;
        if (mode === 'exercise') { this.showExerciseForm(); return; }
        const cur = this.state.selectedExam && this.state.selectedExam.examUrl;
        const pool = this._pool(mode).filter(e => e.examUrl !== cur);
        const fresh = pool.filter(e => simStore.statusFor(e.examUrl) !== 'done');
        if (!fresh.length) { simToast(pool.length ? 'حللت كل مواضيع هذه المادة! اختر منها لتعيد.' : 'لا توجد مواضيع أخرى بعد.', 'info'); this.listAgain(); return; }
        this._pickMethod = 'next_fresh';
        this._loadExam(fresh[Math.floor(Math.random() * fresh.length)]);
    },
    listAgain() { this._leaveReview(); this.showExamList(); },
    retrySame() { this._leaveReview(); if (this.state.selectedExam) { this._pickMethod = 'retry'; this._loadExam(this.state.selectedExam); } },
    otherSubject() { this._track('sim_other_subject'); this._leaveReview(); this._setSpecialty(this.state.specKey); this.showStep('sim-subjects', true, { specialtyKey: this.state.specKey }); },
    _leaveReview() {
        document.getElementById('review-side').style.display = 'none';
        document.getElementById('exam-layout').classList.remove('exam-active');
        document.getElementById('exam-iframe').src = 'about:blank';
        const q = document.getElementById('exam-q-iframe'), sw = document.getElementById('sol-switch');
        if (q) { q.src = 'about:blank'; q.style.display = 'none'; }
        if (sw) sw.style.display = 'none';
        document.getElementById('exam-iframe').style.display = '';
    },

    _progressLine() {
        const pool = this._pool(this.state.mode === 'term' ? 'term' : 'bac');
        const hist = simStore.history().filter(h => h.status === 'done' && h.subject === this.state.subject.name && h.specKey === this.state.specKey && h.mode === this.state.mode);
        const doneKeys = new Set(hist.map(h => h.examUrl));
        const scored = hist.filter(h => h.score != null && h.max);
        let t = '';
        if (this.state.mode === 'exercise') {
            t = hist.length ? 'حللتَ ' + simAr(hist.length, SIM_NOUN_EX) + ' في هذه المادة.' : 'لم تحلّ أي تمرين في هذه المادة بعد.';
        } else {
            const x = [...doneKeys].filter(k => pool.some(e => e.examUrl === k)).length;
            const total = simAr(pool.length, SIM_NOUN_TOPIC);
            t = x ? 'حللتَ ' + x + ' من أصل ' + total + ' في هذه المادة.' : 'لم تحلّ أي موضوع بعد من أصل ' + total + ' في هذه المادة.';
        }
        if (scored.length) {
            const avg = scored.reduce((s, h) => s + (h.score / h.max) * 20, 0) / scored.length;
            t += ' متوسط علاماتك: ' + (Math.round(avg * 100) / 100) + ' / 20.';
        }
        return t;
    },

    abandonExam() {
        const s = this.state;
        if (!s.isActive) return;
        const spent = Math.min(s.totalSeconds, s.totalSeconds - s.remainingSeconds);
        this.cleanup();
        simStore.addAttempt(this._attempt('abandoned', spent));
        this._track('exam_abandoned', { time_spent_seconds: spent, allowed_seconds: s.totalSeconds });
    },

    reset() { this.cleanup(); this._leaveReview(); this.showStep(this._homeStep()); },
    scrollTo(id) { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },

    cleanup() {
        this.state.isActive = false;
        this.state.isPaused = false;
        clearInterval(this.state.timer);
        this.state.timer = null;
        window.onbeforeunload = null;
        this._unlockScreen();
        try { sessionStorage.removeItem('bs_sim_live'); } catch (e) { }
        simStore.clearActive();
    },

    /* ── resume after refresh / return ───────────────────────────────────── */
    _activeRemaining(a) { return a.paused ? a.pausedRemaining : Math.ceil((a.endAt - Date.now()) / 1000); },

    _boot() {
        const a = simStore.active();
        if (!a || !examData[a.specKey]) { simStore.clearActive(); return false; }
        if (this._activeRemaining(a) <= 0) {
            /* the clock ran out while the student was away */
            this._restoreContext(a);
            const att = { id: a.id, mode: a.mode, specKey: a.specKey, subject: this.state.subject.name, label: a.entry.label, examUrl: a.entry.examUrl, usedSec: a.totalSeconds, allowedSec: a.totalSeconds, status: 'abandoned', points: a.entry.points, ts: Date.now(), score: null, max: null };
            simStore.addAttempt(att);
            this.state.selectedExam = null;
            return false;
        }
        let live = false;
        try { live = sessionStorage.getItem('bs_sim_live') === '1'; } catch (e) { }
        if (live) { this.resume(); return true; }
        this.state.resumable = a;
        return false;
    },

    _restoreContext(a) {
        this.state.mode = a.mode;
        this._setSpecialty(a.specKey);
        this._setSubject(a.subjectIndex);
        this.state.selectedExam = a.entry;
    },

    resume() {
        const a = simStore.active();
        if (!a) return;
        this._track('sim_resumed', { attempt_id: a.id });
        this._restoreContext(a);
        const s = this.state;
        s.totalSeconds = a.totalSeconds;
        s.isPaused = !!a.paused;
        s.pausedRemaining = a.pausedRemaining || 0;
        s.endAt = a.paused ? Date.now() + a.pausedRemaining * 1000 : a.endAt;
        s.remainingSeconds = Math.max(0, this._activeRemaining(a));
        s.attemptId = a.id; s.startedAt = a.startedAt; s.resumedAttempt = true;
        s.isActive = true; s.warned = { 900: s.remainingSeconds <= 900, 300: s.remainingSeconds <= 300 };
        document.getElementById('meta-spec').innerText = s.specialty.label;
        document.getElementById('meta-sub').innerText = s.subject.name;
        document.getElementById('meta-dur').innerText = this.formatDuration(Math.round(a.totalSeconds / 60));
        document.getElementById('exam-iframe').src = a.entry.examUrl || 'about:blank';
        document.getElementById('exam-download-btn').href = a.entry.examUrl || '#';
        try { sessionStorage.setItem('bs_sim_live', '1'); } catch (e) { }
        this._enterExamScreen();
        if (s.isPaused) {
            document.getElementById('exam-layout').classList.add('is-paused');
            document.getElementById('pause-btn').innerHTML = '<i class="fas fa-play"></i> استئناف';
            document.getElementById('timer-badge-text').textContent = 'متوقف مؤقتاً';
        }
        this.renderTimer();
        history.replaceState({ step: 'sim-exam' }, '', '');
    },

    discardResume() {
        const a = simStore.active();
        if (a) {
            this._restoreContext(a);
            simStore.addAttempt({ id: a.id, mode: a.mode, specKey: a.specKey, subject: this.state.subject.name, label: a.entry.label, examUrl: a.entry.examUrl, usedSec: Math.max(0, a.totalSeconds - Math.max(0, this._activeRemaining(a))), allowedSec: a.totalSeconds, status: 'abandoned', points: a.entry.points, ts: Date.now(), score: null, max: null });
            this._track('exam_abandoned', { allowed_seconds: a.totalSeconds, where: 'discard_banner' });
        }
        this.state.resumable = null;
        this._renderHomeExtras();
    },

    _renderHomeExtras() {
        const box = document.getElementById('resume-banner');
        if (box) {
            const a = simStore.active();
            if (a && !this.state.isActive && examData[a.specKey] && this._activeRemaining(a) > 0) {
                const sub = examData[a.specKey].subjects[a.subjectIndex];
                document.getElementById('resume-text').textContent = (sub ? sub.name : '') + ' - المتبقي ' + this.fmtSec(this._activeRemaining(a));
                box.style.display = 'flex';
            } else box.style.display = 'none';
        }
        const n = simStore.doneCount();
        const st = document.getElementById('sim-stats');
        if (st) { st.style.display = n ? 'flex' : 'none'; st.querySelector('b').textContent = simAr(n, SIM_NOUN_TEST); }
    }
};




// ─── FERGANI EXTRA EXAMS — مواضيع الأستاذ فرقاني ────────────────────────────────────
(function attachFerganiExams() {
    const pu  = id => `https://drive.google.com/file/d/${id}/preview`;
    const fe  = (n, id) => ({ label: `موضوع للأستاذ فرقاني ${String(n).padStart(2,'0')}`, source: 'fergani', examUrl: pu(id),  solutionUrl: pu(id),  duration: null });
    function gs(spec, name) { return examData[spec].subjects.find(s => s.name === name); }
    function add(subj, arr) { if (subj) subj.extraExams = (subj.extraExams || []).concat(arr); }

    const physFERGANI = [
        fe(1, '15e7dlmGL4kZqByP7eWvfI14NtRbgVH9R'),
        fe(2, '1Dn-glKKFNiqyNaPYv5dfj1166bRgj5Nd'),
        fe(3, '1lUNErRvn0OoyZhvs1FxX0KjsjmaaZcuR'),
        fe(4, '1ogIvK0QQTbNV3r49pdPBfKBBTXq-vm3V'),
        fe(5, '1wfwtikTonJBjLJiUn6crVOONBodH9Sck'),
        fe(6, '1WNUaYYskQM4dTW0w6BWhOsewJlDOxhRS'),
        fe(7, '1MAR96F_dXw63bkMalONhGHxONb2sIKfY'),
        fe(8, '1xk3-DVb1mKb9QRZ4CMEmrf5aK24TQNO1'),
        fe(9, '1VCpFMy_1JK9MunUWV-Pz4XFz82iaDK_c'),
        fe(10, '1HJAwDKVcwoaSDMakR1cLH6yzwAdk3nNC'),
        fe(11, '1KfdPBq4hNbnU-bl0BMDWkK9DneTgpOKI'),
        fe(12, '1m1lSmmw7tYB6CzVJCCvk-tj0UnbZKGe8'),
        fe(13, '14hYXKFQUjNVaccLLHDkAFO9VcNcUSEh3'),
        fe(14, '1dWbZEWszJ1Np1qvQOjZNodhkJCZhTvyL'),
        fe(15, '1YM_mB9Zk3h-0lt3IQZjTGZQv8aSYMbcF'),
        fe(16, '1E7JIPfYtvKnJryutQI0TGlfY6ywgVSHQ'),
        fe(17, '1ZOs8iS6oi4wxGFSopIvxdkkpxCmX0b2K'),
        fe(18, '1pSaccu_nOK_Vta10gaRFoVcM83hQZvAA'),
        fe(19, '1PnPCaEO1SoVTbLKgmFhDclzeD217gJAP'),
        fe(20, '10-HR5mQBAEBI8KRGwfSBt1b_Q1Q1Z7wv')
    ];

    ['math','science','tech_elec','tech_civil','tech_mech','tech_process'].forEach(sp => add(gs(sp,'العلوم الفيزيائية'), physFERGANI));
}());


// ─── FIRST-TERM EXAMS (data in simulation-term.js) ────────────────────────────
(function attachTermExams() {
    if (typeof simTermData === 'undefined') return;
    Object.keys(simTermData).forEach(spec => {
        const sp = examData[spec];
        if (!sp) return;
        Object.keys(simTermData[spec]).forEach(name => {
            const sub = sp.subjects.find(x => x.name === name);
            if (sub) sub.termExams = simTermData[spec][name];
        });
    });
}());

simApp.init();
