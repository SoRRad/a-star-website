export const mosiContent = {
  problem: `Bariatric surgery decisions are made with substantial inter-surgeon variation. There is no validated, quantitative staging system that integrates BMI, comorbidity severity, and predicted weight-loss outcomes into a single actionable score, leaving patients under-staged or over-treated based on institutional custom rather than evidence.`,

  clinicalNeed: `Over 250,000 bariatric procedures are performed annually in North America. Procedure selection (sleeve gastrectomy vs. Roux-en-Y gastric bypass vs. revisional surgery) significantly impacts total weight loss and comorbidity resolution. A validated decision-support tool that stratifies patients objectively can reduce variation, improve outcomes, and standardize audit-ready documentation.`,

  dataSources: `Derivation cohort: 3,192 adults who underwent primary sleeve gastrectomy, Roux-en-Y gastric bypass, or BPD-DS/SADI-S at Mayo Clinic, Rochester, MN (2008-2023), as published in Obesity Surgery. Prospective validation cohort: multi-institutional, external, currently enrolling. Data include: preoperative BMI, HbA1c, blood pressure, comorbidity index, procedure type, and 12-month postoperative total weight loss (TWL%).`,

  methods: `MOSI stages patients (Stage I-IV) across three domains: BMI class (M), metabolic organ disease burden (O), and systemic impairment (Si). In the published derivation study, stage was evaluated against the primary endpoint of optimal clinical response (total weight loss of at least 20% at 12 months), adjusted for procedure, age, and sex, and its discrimination was compared with BMI-only and EOSS-proxy reference models. The staging runs on a web-based calculator with exportable clinical reports and is undergoing prospective external validation.`,

  validationPlan: `A prospective, multi-site external validation study is ongoing across three Mayo Clinic campuses (Rochester, Phoenix, Jacksonville). Primary endpoint: concordance between MOSI-recommended procedure and surgeon decision. Secondary endpoints: 12-month TWL%, comorbidity resolution rates, and readmission within 30 days. Target n = 800 patients. IRB approval obtained.`,

  currentStatus: `MOSI is in prospective external validation (multi-site). The web tool is live and accessible to clinicians. The derivation study was published in Obesity Surgery in November 2026, following an abstract in Surgery for Obesity and Related Diseases (SOARD). A validation-cohort manuscript is in preparation.`,

  modelCard: {
    intendedUse: "Pre-operative decision support for bariatric surgery candidate evaluation. Advisory only; the attending surgeon retains clinical authority.",
    inputs: ["BMI (kg/m²)", "Comorbidity list (HTN, T2DM, OSA, GERD, dyslipidemia)", "Charlson Comorbidity Index", "Prior bariatric procedures"],
    outputs: ["MOSI stage (I–IV)", "Recommended procedure category", "Predicted TWL tier (low / moderate / high)", "Clinical audit report (PDF export)"],
    performanceMetrics: "Optimal clinical response (TWL of at least 20% at 12 months) declined across stages: 91.6%, 87.4%, 80.3%, and 58.5% for Stages I-IV (adjusted OR per stage 0.79; 95% CI 0.68-0.92). External validation ongoing.",
    datasetSize: "3,192 patients (derivation); prospective external validation cohort enrolling (target n=800)",
    validationStatus: "Prospective external multi-site validation in progress",
    limitations: "Single-institution derivation cohort. Performance in non-North-American populations is not yet characterized. Not validated for revisional bariatric surgery.",
    deploymentReadiness: "Validation phase: available to clinicians as a decision-support aid, not yet cleared for autonomous use.",
  },
};
