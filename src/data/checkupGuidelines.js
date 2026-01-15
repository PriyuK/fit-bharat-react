export const checkupGuidelines = {
    // --------------------------------------------------------
    // PHYSICAL HEALTH (Default for most clinical tests)
    // --------------------------------------------------------
    physical: {
        conditions: {
            "Metabolic Disorders": [
                { condition: "Diabetes Mellitus", tests: "FBS, PPBS, HbA1c, Lipid Profile", frequency: "3–6 months" },
                { condition: "Obesity", tests: "BMI, Waist Circumference, Lipid Profile", frequency: "Yearly" }
            ],
            "Cardiovascular Health": [
                { condition: "Hypertension", tests: "BP Monitoring, ECG, KFT", frequency: "3–6 months" },
                { condition: "Heart Disease", tests: "ECG, Echo, TMT, Lipid Profile", frequency: "6–12 months" }
            ],
            "Women's Health": [
                { condition: "PCOS", tests: "Hormonal Assay, Pelvic USG", frequency: "Yearly" },
                { condition: "Pregnancy (General)", tests: "ANC Profile, USG", frequency: "As per Trimester" }
            ]
        },
        ageBased: [
            { range: "0-18", gender: "All", tests: "Growth Chart (Height/Weight), Vision, Dental", frequency: "Yearly" },
            { range: "19-35", gender: "Female", tests: "Pap Smear, Iron/Hb Check", frequency: "Every 3 Years / Yearly" },
            { range: "19-35", gender: "Male", tests: "General Physician Check, BP", frequency: "Every 2 Years" },
            { range: "35-50", gender: "All", tests: "FBS, Lipid Profile, BP, BMI", frequency: "Yearly" },
            { range: "50+", gender: "All", tests: "Cardiac Screening, Bone Density (DEXA), Cancer Screening", frequency: "Yearly" }
        ]
    },

    // --------------------------------------------------------
    // MENTAL HEALTH
    // --------------------------------------------------------
    mental: {
        conditions: {
            "Mood Disorders": [
                { condition: "Depression", tests: "PHQ-9 Screening, Therapist Consultation", frequency: "Monthly / As needed" },
                { condition: "Anxiety", tests: "GAD-7 Assessment", frequency: "Monthly" }
            ],
            "Stress & Sleep": [
                { condition: "Chronic Stress", tests: "Cortisol (if advised), Stress Scale", frequency: "Quarterly" },
                { condition: "Insomnia", tests: "Sleep Quality Index, Sleep Study", frequency: "As advised" }
            ]
        },
        ageBased: [
            { range: "13-18", gender: "All", tests: "Adolescent Mental Health Screening", frequency: "Yearly" },
            { range: "19-50", gender: "All", tests: "Work-Life Balance Assessment, Stress Screen", frequency: "Yearly" },
            { range: "60+", gender: "All", tests: "Cognitive Function Test (Memory)", frequency: "Yearly" }
        ]
    },

    // --------------------------------------------------------
    // SOCIAL HEALTH
    // --------------------------------------------------------
    social: {
        conditions: {
            "Community Integration": [
                { condition: "Social Isolation", tests: "Social Network Index, Community Participation Check", frequency: "Monthly" }
            ],
            "Relationship Health": [
                { condition: "Family Conflict", tests: "Family Counseling Session", frequency: "As needed" }
            ]
        },
        ageBased: [
            { range: "0-12", gender: "All", tests: "Peer Interaction Review (School)", frequency: "Yearly" },
            { range: "60+", gender: "All", tests: "Community Group Participation Check", frequency: "Every 6 Months" },
            { range: "All", gender: "All", tests: "Quality of Life / Social Support Survey", frequency: "Yearly" }
        ]
    },

    // --------------------------------------------------------
    // SPIRITUAL HEALTH
    // --------------------------------------------------------
    spiritual: {
        conditions: {
            "Inner Well-being": [
                { condition: "Lack of Purpose", tests: "Values & Purpose Workshop", frequency: "Yearly" },
                { condition: "Grief/Loss", tests: "Spiritual Counseling / Support Group", frequency: "As needed" }
            ]
        },
        ageBased: [
            { range: "All", gender: "All", tests: "Mindfulness / Meditation Impact Check", frequency: "Quarterly" },
            { range: "All", gender: "All", tests: "Gratitude Journaling Review", frequency: "Monthly" }
        ]
    }
};
