// Quantum-LTC — Interactive Clinical Quantum Optimisation & Simulation Portal Module
// Matched UX Architecture with Quantum Social Prescribing (https://arunnadarasa.github.io/quantum-social-prescribing/)

const BOOKMARKS = [
  { label: "p.1 · Concise Abstract & §1 NCL LTC", page: 1 },
  { label: "p.2 · §2 Four-Era Roadmap & Scaling", page: 2 },
  { label: "p.3 · Table 1 (4-Era Logical Qubits)", page: 3 },
  { label: "p.4 · §3 Nexus Helios-1E & Haiqu HUBO", page: 4 },
  { label: "p.6 · §4 HQS Lindbladian & QProtSim", page: 6 },
  { label: "p.8 · §4.3 PySCF 1TQN/1O86 & AlphaGenome 2", page: 8 },
  { label: "p.9 · §4.4 Gate 1: PDB 5TE8/3NXU & THC", page: 9 },
  { label: "p.10 · §4.5 OpenCYP-FTQC v1.0 & ChEMBL_37", page: 10 },
  { label: "p.12 · §5 Modal QLTCMLM & Barren Plateau", page: 12 },
  { label: "p.14 · §6 DCB0129/0160 & Jev 1.14 Audit", page: 14 },
  { label: "p.15 · §6.3 10-LTC CQA & OpenCYP v1.1–v1.2", page: 15 },
  { label: "p.16 · §6.4 Trilogy Synthesis (CQWM + Swarm)", page: 16 },
  { label: "p.17 · Fig. 10 (Δ-THC) & Fig. 11 (75-Node KG)", page: 17 },
  { label: "p.18 · Table 4 (3-Paper Trilogy) & §7 (69 Refs)", page: 18 }
];

// Slider UI values in [0, 1], mapped to centered [-1, 1] via x_c = 2*u - 1
const CLINICAL_PRESETS = [
  {
    name: "Cardiorenal Triple-Whammy Risk",
    u: [0.86, 0.72, 0.84, 0.35, 0.88, 0.82, 0.60, 0.76]
  },
  {
    name: "CYP Asthma 48h + High-GWP SABA",
    u: [0.28, 0.30, 0.24, 0.92, 0.44, 0.85, 0.48, 0.94]
  },
  {
    name: "Hypertension #23 Home Telemonitoring",
    u: [0.84, 0.38, 0.32, 0.20, 0.26, 0.45, 0.25, 0.22]
  },
  {
    name: "MASLD + T2D + Interpreter Equity",
    u: [0.58, 0.88, 0.76, 0.34, 0.62, 0.90, 0.92, 0.58]
  },
  {
    name: "Stable Low-Risk Annual Digital YoC",
    u: [0.22, 0.24, 0.18, 0.16, 0.15, 0.30, 0.18, 0.12]
  }
];

const FEATURE_META = [
  { key: "f0_systolic_bp_excess", label: "Systolic BP Excess (#23)" },
  { key: "f1_glycaemic_hepatic_load", label: "HbA1c / MASLD Load" },
  { key: "f2_renal_uacr_egfr_decline", label: "CKD uACR / eGFR Decline" },
  { key: "f3_airway_saba_exacerbation", label: "Asthma/COPD + SABA Load" },
  { key: "f4_polypharmacy_nsaid_clash", label: "NSAID / Polypharmacy Clash" },
  { key: "f5_imd_core20_deprivation", label: "Core20 IMD Quintile 1" },
  { key: "f6_interpreter_access_barrier", label: "SNOMED Interpreter Need" },
  { key: "f7_winter_admissions_history", label: "Prior Winter / 48h Attack" }
];

const BUNDLE_NAMES = [
  "Bundle 0 · BP #23 ACEi + Home Telemonitoring",
  "Bundle 1 · Cardiorenal SGLT2i + Green PCSP",
  "Bundle 2 · Net-Zero DPI MART + 48h CYP Asthma",
  "Bundle 3 · Complex Tier-3 MDT + Pharmacist SMR + Interpreter"
];

const RISK_NAMES = [
  "Low Risk · Supported Self-Care",
  "Moderate Risk · Annual Year-of-Care",
  "High Risk · Pre-Winter Proactive Recall",
  "High + Complex Risk · Multi-Specialty PCN MDT"
];

const BLOCH_CUES = {
  H: "Stage 2 Info Sharing · Hadamard H — Pre-visit results & agenda preparation opens coherent Year-of-Care superposition (|0⟩+|1⟩)/√2.",
  RX: "Pharmacist SMR · Rx(π/2) — Structured Medication Review resolves ACEi + SGLT2i + NSAID triple-whammy clashes across the meridian.",
  S: "Net-Zero MART · Phase S = Rz(π/2) — Dry-powder MART switch aligns airway inflammation control with NCL Green Plan decarbonisation.",
  Z: "Cardiorenal Sync · Pauli-Z — Dual RAAS/SGLT2 protection inverts destructive glomerular hyperfiltration phase (+1 → −1).",
  ZENO: "Pre-Winter / 48h CYP Check — Proactive MCMR recall locks high-risk retention near |0⟩ (R² = 0.9979 on live Nexus Helios-1E-lite Job 464be33a).",
  COLLAPSE: "Siloed Single-Disease Clinic — Mid-circuit projective collapse degrades MDT coherence from 0.9961 ± 0.0014 to 0.5020 ± 0.0110.",
  RESET: "Reset |0⟩ — Return patient Year-of-Care trajectory to unified House-of-Care baseline (+Z north pole)."
};

const DISCOPY_STEPS = [
  {
    short: "1. η_MDT Cap",
    title: "Layer 1 · Stage 1 Check-and-Test Shared Diagnostic Cap η_MDT : I → C ⊗ R",
    circuit: "Ket(0, 0) >> (H @ Id(1)) >> CX",
    desc: "Single phlebotomy, uACR, FeNO/spirometry, and home BP check-and-test prepares a shared cardiorenal-respiratory entangled diagnostic frame |Φ+⟩."
  },
  {
    short: "2. Ry ⊗ Rz",
    title: "Layer 2 · Parallel Cardiorenal & Airway Optimization (ACEi/SGLT2i ⊗ DPI MART)",
    circuit: "Ry(θ_Cardiorenal) @ Rz(φ_Respiratory)",
    desc: "Evaluates renal/glycaemic protection in tensor product with high-GWP SABA → dry-powder MART transition without prematurely collapsing regimen options."
  },
  {
    short: "3. σ Handoff",
    title: "Layer 3 · Symmetric PCN Multidisciplinary Handoff σ_{C,R}",
    circuit: "SWAP(0, 1)  [Post-SWAP project_z(q2) Algebraic Identity Verified]",
    desc: "Coherent handoff between GP, Clinical Pharmacist SMR, and Tier 2/3 Specialist Nurse preserves off-diagonal pathway correlations."
  },
  {
    short: "4. Stage 3 PCSP",
    title: "Layer 4 · Co-Produced Stage 3 Personalised Care & Support Plan (PCSP)",
    circuit: "Rz†(φ_Respiratory) @ Ry†(θ_Cardiorenal)",
    desc: "Integrates SNOMED 315594003 interpreter support, Core20 IMD equity weighting, and Stage 4 VCSE social prescribing follow-up."
  },
  {
    short: "5. ε_MDT Lock",
    title: "Layer 5 · Unified Year-of-Care Lock ε_MDT on Live Quantinuum Nexus Helios-1E-lite",
    circuit: "CX >> (H @ Id(1)) >> Measure  [P(00) = 0.9961 ± 0.0014 vs 0.5020 ± 0.0110 Siloed]",
    desc: "Equal-unitary-depth verification on live Nexus Helios-1E-lite (Job 5da15d5a, 2,048 shots/branch) locks onto |00⟩ (2,040/2,048 shots) vs 1,028/2,048 under siloed mid-circuit collapse."
  }
];

const ZX_PICTURES_STEPS = [
  {
    short: "1. Spider Fusion",
    title: "Ch. 2.2 · Green (Z) & Red (X) Spider Fusion + Hadamard Colour-Change",
    circuit: "Z_1^2(α) ∘ Z_2^1(β) = Z_2^2((α + β) mod 2π)  [max |Δ| = 2.22×10⁻¹⁶]",
    desc: "Adjacent same-colour spiders fuse phases modulo 2π (e.g., CQWM v0.3 Slot 2 hepatic synthesis + depot rotations on m0), while Hadamard H swaps green Z and red X spiders."
  },
  {
    short: "2. Hopf Chop",
    title: "Ch. 2.2 & 5.1 · Hopf 2m Leg-Chopping & Square-Popping (Tessa sfwht = 8 → 2 CNOTs)",
    circuit: "X_{2m}^1(0) ∘ Z_1^{2m}(0) = 2⁻ᵐ X_0^1(0) Z_1^0(0)  |  CX·CX_rev·CX = SWAP",
    desc: "Even (2m) parallel green-red wires chop to zero wires! Proves Tessa's Gray-code sfwht multiplexer cancellation is exact red-spider leg commutation + Hopf chopping (‖ΔU‖ = 0.0)."
  },
  {
    short: "3. 8q HUBO ZX",
    title: "Ch. 5.2 · Open-Box Phase-Gadget & 4-CNOT Gray-Code Parity Compiler (NCL 8q 3-Body HUBO)",
    circuit: "52 Unfused CNOTs → 44 Phase-Gadgets → 28 ZX Gray-Hopf CNOTs (-46.2%, ‖ΔU‖ = 1.69×10⁻¹⁵)",
    desc: "Synthesizes overlapping 3-body clinical terms ((0,1,3) Cardiorenal Synergy & (0,1,6) Triple-Whammy AKI) in open-box Python (<75 ms, 0 API keys), paired against 0L HiGHS McCormick MILP (-23.5 in 7.3 ms)."
  },
  {
    short: "4. CPM ‖ vs |",
    title: "Ch. 4.1–4.2 · Doubled Quantum Bath Wire (‖) vs Markovian Single Wire (|) & ASPS Barrier",
    circuit: "Rank(U⊗U*)=4 → Rank(encode∘measure)=2 → Rank(reset cap)=1  |  TVD_Comb = 0.2776",
    desc: "Proves CQWM's Markovian bath dephasing is Ch. 4's measure (‖→|) ∘ encode (|→‖) bottleneck, AND proves why ASPS (cx(m0,p0)·cx(m1,p0)²·cx(m0,p0)) cannot Hopf-chop across Ch. 4.2 hardware noise cups!"
  },
  {
    short: "5. Maybe → Sure",
    title: "Ch. 2.4 & Ch. 3 · DCB0129 H-LTC-04 Maybe-Box Bias vs Guppy 1.0 → HUGR Phone-Wire Sure-Box",
    circuit: "T₁ Post-Select Bias = -7.23 pp (OPEN H-LTC-04)  |  if m: z(q) ⇒ 100% Sure-Box (4,096 Selene sh)",
    desc: "State-asymmetric T₁ relaxation under-reports post-selected adverse events (35.0% → 27.8%, proving H-LTC-04 OPEN), whereas Ch. 2.4+3.1 classical phone-wire feed-forward restores a 100%-retention Sure-Box!"
  }
];

const BIBTEX_ENTRIES = {
  monograph: `@article{nadarasa2026quantumltc,
  title   = {Quantum-{LTC}: A Four-Era Logical-Qubit Clinical Optimisation and Biophysical Simulation Roadmap for Multimorbid Long Term Conditions in the {NHS}},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = nov,
  journal = {Samskrift Clinical Quantum Computing Monograph (Mid and South Essex NHS Foundation Trust \\& ISPPA)},
  pages   = {1--20},
  url     = {https://arunnadarasa.github.io/quantum-ltc/},
  note    = {Non-commercial open science (Apache-2.0 / CC BY 4.0 / UK OGL v3.0); qltc v1.4 reproducibility harness; 18 SHA-256-sealed experimental receipts + 75-node KG across Quantinuum Nexus Helios-1E-lite (20,480 emulator shots across 10 jobs; 0 QPU shots), Haiqu, OpenJij, HiGHS MILP, HQS, QProtSim, PySCF 2.15 OpenCYP-FTQC v1.2 (15 QM/MM FCIDUMPs up to CAS(13e,13o) / 2.94M determinants + Empirical THC + Orbital Entanglement), Clinical Quantum World Model (CQWM v0.1--v0.3 zero-fit hepatocyte-depot closure across N=40 humans + live 6q \\& 8q Quantum Combs + live openFDA FAERS 21.05M reports), Clinical SwarmWorld v0.1--v0.2 (real 32-PCN 1.81M-patient NHS NCL twin + Goodhart commit-time verification), ChEMBL_37, AlphaGenome 2, Modal, and TypeSafe Jev 1.14 under NHS DCB0129 \\& DCB0160}
}`,
  cqwm: `@article{nadarasa2026cqwm,
  title   = {Clinical Quantum World Models: Non-Markovian Intracellular Enzyme Memory, Multi-Slot Trapped-Ion Quantum Combs, and Zero-Refit Human Washout Validation},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = nov,
  journal = {Samskrift Clinical Quantum Pharmacology \\& Open-System Paper (Mid and South Essex NHS Foundation Trust \\& ISPPA)},
  pages   = {1--9},
  url     = {https://arunnadarasa.github.io/quantum-ltc/downloads/Clinical_Quantum_World_Model_Paper.pdf},
  note    = {Zero-refit 9-state RK4 hepatocyte/enterocyte depot + PXR + autoinhibition world model across N=40 human subjects (PMID 38393578 GMFE=1.236, 7/7 in 2-fold; PMID 17635500 elderly IV/PO; PMID 21937987) + 21.05M openFDA FAERS reports + OpenCYP-FTQC v1.2 (2.94M-det CAS(13e,13o), Fiedler chi=963) + 14,336 live Helios-1E-lite 6q/8q ASPS Comb emulator shots (0 QPU shots); NIST FIPS 204 ML-DSA-65 receipts: 7b828614..., ca845d5e..., 9564f1a3..., 66ef2908...}
}`,
  swarmworld: `@article{nadarasa2026clinicalswarmworld,
  title   = {Clinical {SwarmWorld} (v0.1--v0.2): Zero-Hype Stigmergic Protocol Evolution, Real 32-{PCN} {NHS} Digital Twin, and Commit-Time Verification Against {Goodhart} Amplification},
  author  = {Nadarasa, Arun},
  year    = {2026},
  month   = nov,
  journal = {Samskrift Clinical AI \\& Biophysical Systems Paper (Mid and South Essex NHS Foundation Trust \\& ISPPA)},
  pages   = {1--10},
  url     = {https://arunnadarasa.github.io/quantum-ltc/downloads/Clinical_SwarmWorld_Paper.pdf},
  note    = {Grounded in Pal, Wang \\& Buehler (arXiv:2608.26081v1), NHS NCL ICB LTC LCS v6, and real UK OGL v3.0 data across all 32 active NCL PCNs (171 GP practices, 1,810,301 patients, phi_present=False); 8 paired world seeds (0 role prompts, 0 agent calls during S=8 shock assays); 20/20 Jev 1.14.0 citation \\& hype-trap audits; NIST FIPS 204 ML-DSA-65 receipts: a22a9ed5..., 7caafd39...}
}`,
  opencyp: `@misc{nadarasa2026opencypftqc,
  title        = {{OpenCYP-FTQC v1.2}: Public Multi-Isoform Human Cytochrome {P450} Protein-Electrostatic {QM/MM} {FCIDUMP}, Empirical {THC} \\& Orbital Entanglement Archive},
  author       = {Nadarasa, Arun},
  year         = {2026},
  howpublished = {Hugging Face Datasets \\& GitHub Open-Science Benchmark},
  url          = {https://huggingface.co/datasets/socialprescribing/opencyp-ftqc},
  note         = {15 SHA-256-sealed PySCF 2.15 def2-SVP QM/MM FCIDUMP Hamiltonians up to 2,944,656-determinant CAS(13e,13o) + empirical unit-leaf THC (.npz, |dE_FCI|<=0.61 mHa) across CYP3A4 (5TE8/3NXU/1TQN), CYP2D6 (4WNU), CYP2C9 (1R9O), and matched S=0 ACE Zn2+ control (1O86, s1=0.083 nats, chi=63 vs CYP3A4 5TE8 s1=6.90 nats, chi=963); CC BY 4.0}
}`,
  qltcmlm: `@misc{nadarasa2026qltcmlm,
  title        = {{QLTCMLM}: 4-Qubit Frobenius Data-Reuploading Multi-Task Variational Quantum Classifier for Multimorbid {NHS} {LTC} Risk Stratification},
  author       = {Nadarasa, Arun},
  year         = {2026},
  howpublished = {Hugging Face Model Hub \\& Interactive Space},
  url          = {https://huggingface.co/socialprescribing/quantum-ltc-qltcmlm},
  note         = {200 trainable params (72 quantum + 128 readout); 5-seed benchmark against untrained quantum reservoir, QKernel, GBDT, RBF-SVM, and Cubic Poly-LogReg}
}`,
  ncl_lcs: `@techreport{ncl_icb_ltc_v6_2026,
  title       = {Locally Commissioned Service Specification: Proactive, Personalised Care --- Long Term Conditions (Version 6, 2026--2027)},
  author      = {{NHS North Central London Integrated Care Board}},
  institution = {NHS North Central London ICB (Barnet, Camden, Enfield, Haringey, and Islington)},
  year        = {2026},
  note        = {Unified Year-of-Care / House-of-Care specification covering CVD, AF, Hypertension Outcome \\#23, T2D, T1D, CKD, NAFLD/MASLD, COPD, and Adult/CYP Asthma}
}`,
  dcb_safety: `@techreport{nhs_dcb0129_0160,
  title       = {{DCB0129} \\& {DCB0160}: Clinical Risk Management Standards in the Manufacture and Deployment of Health {IT} Systems},
  author      = {{NHS England}},
  institution = {NHS England Transformation Directorate},
  year        = {2026},
  url         = {https://digital.nhs.uk/data-and-information/information-standards/information-standards-and-data-collections-including-extractions/publications-and-notifications/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems}
}`
};

let PORTAL_DATA = null;
let QLTC_WEIGHTS = null;
let currentU = [...CLINICAL_PRESETS[0].u];

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2300);
}

/* ── 1. Sticky Navigation, Scroll-Spy & Mobile Drawer ── */
function initNav() {
  const bar = document.getElementById("scroll-progress");
  const topBtn = document.getElementById("back-to-top");
  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("primary-nav");
  const links = [...document.querySelectorAll("#primary-nav a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  window.addEventListener("scroll", () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    if (bar) bar.style.width = pct + "%";
    if (topBtn) topBtn.classList.toggle("visible", window.scrollY > 480);

    let activeIdx = 0;
    sections.forEach((sec, idx) => {
      if (sec.getBoundingClientRect().top <= 130) activeIdx = idx;
    });
    links.forEach((a, idx) => a.classList.toggle("active", idx === activeIdx));
  }, { passive: true });

  if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ── 2. In-Page PDF.js Reader (13-Page Samskrift Monograph + High-DPI PNG Fallback) ── */
async function initPdfReader() {
  const stream = document.getElementById("reader-canvas-stream");
  const viewportEl = document.getElementById("reader-viewport");
  const pageInput = document.getElementById("reader-page-input");
  const pageCountEl = document.getElementById("reader-page-count");
  const zoomLabel = document.getElementById("reader-zoom-label");
  const bmWrap = document.getElementById("reader-bookmarks");
  const panel = document.getElementById("paper-preview-panel");
  if (!stream || !viewportEl) return;

  const DOC_CATALOG = {
    monograph: {
      pdfUrl: "downloads/Quantum_LTC_Roadmap.pdf",
      dlName: "Quantum_LTC_Roadmap.pdf",
      samskriftUrl: "https://samskrift.com/view/00aac676-979d-4bcd-b94f-c680a79d1a6f/ed0f2129-55d6-4699-81ae-0bcc2b01b0c3",
      pagesDir: "pages",
      totalPages: 20,
      altTitle: "Quantum-LTC Four-Era Samskrift Monograph (20 Pages)",
      bookmarks: BOOKMARKS
    },
    cqwm: {
      pdfUrl: "downloads/Clinical_Quantum_World_Model_Paper.pdf",
      dlName: "Clinical_Quantum_World_Model_Paper.pdf",
      samskriftUrl: "https://samskrift.com/view/75b6f058-1ce6-4c15-8eae-6e603d604bea/43a623bc-5e81-48d7-8499-e10800928d19",
      pagesDir: "pages_cqwm",
      totalPages: 9,
      altTitle: "Clinical Quantum World Model (CQWM v0.1–v0.3) Samskrift Paper (9 Pages)",
      bookmarks: [
        { label: "p.1 · Abstract, Demarcation & §1 Intro", page: 1 },
        { label: "p.2 · §2 Jev 1.14 Gate & §3 OpenCYP v1.2", page: 2 },
        { label: "p.3 · Tables 1–2 (6 Vignettes & χ = 963)", page: 3 },
        { label: "p.4 · Fig. 1 (CQWM v0.1/v0.2) & §4 9-State ODEs", page: 4 },
        { label: "p.5 · Table 3 (PMID 38393578 7/7 in 2-Fold) & N=40", page: 5 },
        { label: "p.6 · Fig. 2 (FAERS & Entanglement) & §5 Combs", page: 6 },
        { label: "p.7 · Table 4 & Fig. 3 (8q ASPS Helios Comb)", page: 7 },
        { label: "p.8 · §6 NHS DCB0129 Hazards & Refs [1]–[9]", page: 8 },
        { label: "p.9 · Verified References [10]–[27]", page: 9 }
      ]
    },
    swarmworld: {
      pdfUrl: "downloads/Clinical_SwarmWorld_Paper.pdf",
      dlName: "Clinical_SwarmWorld_Paper.pdf",
      samskriftUrl: "https://samskrift.com/view/fe9bb98f-7d8f-4aa7-960a-da471011a2bc/351e0ede-b660-4c9c-bb08-7f006c49a4dc",
      pagesDir: "pages_swarmworld",
      totalPages: 10,
      altTitle: "Clinical SwarmWorld v0.1–v0.2 Samskrift Paper (10 Pages)",
      bookmarks: [
        { label: "p.1 · Abstract, OGL v3.0 & §1 Anti-Hype", page: 1 },
        { label: "p.2 · §2 20×6 NCL Grid & Table 1", page: 2 },
        { label: "p.3 · §3 CQWM v0.3 Oracles & Live Jev 1.14", page: 3 },
        { label: "p.4 · Fig. 1 & §4 v0.1 Matched-Budget Results", page: 4 },
        { label: "p.5 · Table 2 & Fig. 2 Oracle Amplification", page: 5 },
        { label: "p.6 · Fig. 3 & §5 Stigmergy (84.3%) & Turnover", page: 6 },
        { label: "p.7 · Fig. 4 & §6 Real 32-PCN NHS Twin (1.81M pts)", page: 7 },
        { label: "p.8 · Table 4 & §6.2 Zero-Trust Commit Gate", page: 8 },
        { label: "p.9 · Table 5 (20/20 Jev Audits) & §7 DCB0129", page: 9 },
        { label: "p.10 · Verified References [1]–[24]", page: 10 }
      ]
    }
  };

  function docKeyFromHash(h) {
    if (h === "#paper-cqwm") return "cqwm";
    if (h === "#paper-swarmworld") return "swarmworld";
    return null;
  }

  let activeDocKey = docKeyFromHash(window.location.hash) || "monograph";
  let DOC = DOC_CATALOG[activeDocKey];
  let zoom = 1.0;
  let renderEpoch = 0;

  function renderBookmarks() {
    bmWrap.innerHTML = "";
    DOC.bookmarks.forEach((bm, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bookmark-chip" + (idx === 0 ? " active" : "");
      btn.textContent = bm.label;
      btn.addEventListener("click", () => {
        document.querySelectorAll(".bookmark-chip").forEach(c => c.classList.remove("active"));
        btn.classList.add("active");
        scrollToPage(bm.page);
      });
      bmWrap.appendChild(btn);
    });
  }

  function syncDocChrome() {
    if (pageInput) {
      pageInput.max = String(DOC.totalPages);
      pageInput.value = "1";
    }
    if (pageCountEl) pageCountEl.textContent = String(DOC.totalPages);
    const samLink = document.getElementById("reader-samskrift-link");
    const openLink = document.getElementById("reader-open-pdf");
    const dlLink = document.getElementById("reader-dl-pdf");
    if (samLink) samLink.href = DOC.samskriftUrl;
    if (openLink) openLink.href = DOC.pdfUrl;
    if (dlLink) {
      dlLink.href = DOC.pdfUrl;
      dlLink.setAttribute("download", DOC.dlName);
    }
    document.querySelectorAll("[data-reader-doc]").forEach(btn => {
      const isAct = btn.dataset.readerDoc === activeDocKey;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });
    renderBookmarks();
  }

  function switchReaderDoc(key) {
    if (!DOC_CATALOG[key]) return;
    activeDocKey = key;
    DOC = DOC_CATALOG[key];
    syncDocChrome();
    viewportEl.scrollTop = 0;
    renderFallbackImages();
    setTimeout(() => renderPdfJs(++renderEpoch), 180);
  }

  document.querySelectorAll("[data-reader-doc]").forEach(btn => {
    btn.addEventListener("click", () => switchReaderDoc(btn.dataset.readerDoc));
  });
  document.querySelectorAll("[data-open-reader-doc]").forEach(link => {
    link.addEventListener("click", () => switchReaderDoc(link.dataset.openReaderDoc));
  });
  window.addEventListener("hashchange", () => {
    const k = docKeyFromHash(window.location.hash);
    if (k && k !== activeDocKey) switchReaderDoc(k);
  });

  syncDocChrome();

  function scrollToPage(p) {
    const clamped = Math.min(DOC.totalPages, Math.max(1, p));
    pageInput.value = String(clamped);
    const slot = stream.querySelector(`[data-page="${clamped}"]`);
    if (slot) slot.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderFallbackImages() {
    stream.innerHTML = "";
    const baseW = Math.min(860, viewportEl.clientWidth - 36) * zoom;
    for (let p = 1; p <= DOC.totalPages; p++) {
      const slot = document.createElement("div");
      slot.className = "pdf-page-slot";
      slot.dataset.page = String(p);
      slot.style.width = `${Math.max(300, baseW)}px`;
      const img = document.createElement("img");
      img.className = "pdf-fallback-img";
      img.src = `${DOC.pagesDir}/page_${p}.png`;
      img.alt = `${DOC.altTitle} — Page ${p} of ${DOC.totalPages}`;
      img.loading = p <= 2 ? "eager" : "lazy";
      const badge = document.createElement("span");
      badge.className = "pdf-page-badge";
      badge.textContent = `Page ${p} / ${DOC.totalPages}`;
      slot.appendChild(img);
      slot.appendChild(badge);
      stream.appendChild(slot);
    }
  }

  async function renderPdfJs(epoch) {
    if (!window.pdfjsLib) {
      renderFallbackImages();
      return;
    }
    try {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      const pdf = await window.pdfjsLib.getDocument(DOC.pdfUrl).promise;
      if (epoch !== renderEpoch) return;
      stream.innerHTML = "";
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(310, Math.min(860, viewportEl.clientWidth - 36) * zoom);
      for (let p = 1; p <= pdf.numPages; p++) {
        if (epoch !== renderEpoch) return;
        const page = await pdf.getPage(p);
        if (epoch !== renderEpoch) return;
        const vp0 = page.getViewport({ scale: 1 });
        const scale = targetW / vp0.width;
        const vp = page.getViewport({ scale: scale * dpr });
        const slot = document.createElement("div");
        slot.className = "pdf-page-slot";
        slot.dataset.page = String(p);
        const canvas = document.createElement("canvas");
        canvas.width = vp.width;
        canvas.height = vp.height;
        canvas.style.width = `${Math.round(vp.width / dpr)}px`;
        canvas.style.height = `${Math.round(vp.height / dpr)}px`;
        const badge = document.createElement("span");
        badge.className = "pdf-page-badge";
        badge.textContent = `Page ${p} / ${pdf.numPages}`;
        slot.appendChild(canvas);
        slot.appendChild(badge);
        stream.appendChild(slot);
        await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
      }
    } catch (_) {
      if (epoch === renderEpoch) renderFallbackImages();
    }
  }

  renderFallbackImages();
  setTimeout(() => renderPdfJs(++renderEpoch), 300);

  document.getElementById("reader-prev-page")?.addEventListener("click", () => scrollToPage(Number(pageInput.value) - 1));
  document.getElementById("reader-next-page")?.addEventListener("click", () => scrollToPage(Number(pageInput.value) + 1));
  pageInput?.addEventListener("change", () => scrollToPage(Number(pageInput.value)));

  function updateZoom(newZoom) {
    zoom = Math.min(1.75, Math.max(0.65, newZoom));
    zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
    renderEpoch++;
    renderFallbackImages();
  }
  document.getElementById("reader-zoom-in")?.addEventListener("click", () => updateZoom(zoom + 0.15));
  document.getElementById("reader-zoom-out")?.addEventListener("click", () => updateZoom(zoom - 0.15));
  document.getElementById("reader-zoom-fit")?.addEventListener("click", () => updateZoom(1.0));

  document.getElementById("reader-tall-btn")?.addEventListener("click", () => panel.classList.toggle("tall"));
  document.getElementById("reader-collapse-btn")?.addEventListener("click", (e) => {
    const collapsed = panel.classList.toggle("collapsed");
    e.currentTarget.textContent = collapsed ? "▸ Show" : "▾ Hide";
  });
  document.getElementById("reader-fullscreen-btn")?.addEventListener("click", (e) => {
    const fs = panel.classList.toggle("fullscreen");
    e.currentTarget.textContent = fs ? "✕ Exit Fullscreen" : "⛶ Fullscreen";
  });

  viewportEl.addEventListener("scroll", () => {
    const slots = [...stream.querySelectorAll(".pdf-page-slot")];
    const topRef = viewportEl.getBoundingClientRect().top + 120;
    for (const s of slots) {
      const r = s.getBoundingClientRect();
      if (r.bottom >= topRef) {
        pageInput.value = s.dataset.page;
        break;
      }
    }
  }, { passive: true });
}

/* ── 3A. Exact 4-Qubit Complex Statevector QLTCMLM Engine (< 1e-15 Float64 Parity) ── */
function buildQLTCStructure() {
  const p01 = Array.from({ length: 16 }, (_, i) => i ^ (i & 8 ? 4 : 0));
  const p12 = Array.from({ length: 16 }, (_, i) => i ^ (i & 4 ? 2 : 0));
  const p23 = Array.from({ length: 16 }, (_, i) => i ^ (i & 2 ? 1 : 0));
  const p30 = Array.from({ length: 16 }, (_, i) => i ^ (i & 1 ? 8 : 0));
  const czDiag = Float64Array.from({ length: 16 }, (_, idx) =>
    ((idx & 8) && (idx & 2) ? -1.0 : 1.0) * ((idx & 4) && (idx & 1) ? -1.0 : 1.0)
  );
  const zSigns = Array.from({ length: 4 }, (_, q) =>
    Float64Array.from({ length: 16 }, (_, idx) => (((idx >> (3 - q)) & 1) === 0 ? 1.0 : -1.0))
  );
  const pairs = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
  const zzSigns = pairs.map(([a, b]) =>
    Float64Array.from({ length: 16 }, (_, idx) => zSigns[a][idx] * zSigns[b][idx])
  );
  const zzzzSign = Float64Array.from({ length: 16 }, (_, idx) =>
    zSigns[0][idx] * zSigns[1][idx] * zSigns[2][idx] * zSigns[3][idx]
  );
  return { p01, p12, p23, p30, czDiag, zSigns, zzSigns, zzzzSign };
}

const QLTC_STRUCT = buildQLTCStructure();

function applyPerm16(re, im, perm) {
  const nRe = new Float64Array(16);
  const nIm = new Float64Array(16);
  for (let i = 0; i < 16; i++) {
    nRe[i] = re[perm[i]];
    nIm[i] = im[perm[i]];
  }
  return [nRe, nIm];
}

function softmax(arr) {
  const m = Math.max(...arr);
  const ex = arr.map(v => Math.exp(v - m));
  const s = ex.reduce((a, b) => a + b, 0);
  return ex.map(v => v / s);
}

export function runQLTCMLM(xCentered, weightsObj) {
  const W = weightsObj.weights;
  let re = new Float64Array(16);
  let im = new Float64Array(16);
  re[0] = 1.0;

  for (let l = 0; l < 3; l++) {
    for (let q = 0; q < 4; q++) {
      const xa = xCentered[q];
      const xb = xCentered[q + 4];
      const angY = W.theta_w[l][q][0] * xa + W.theta_b[l][q][0];
      const angZ = W.theta_w[l][q][1] * xb + W.theta_b[l][q][1];
      const angX = W.theta_w[l][q][2] * (xa * xb) + W.theta_b[l][q][2];
      const step = 1 << (3 - q);

      // RY(angY)
      const cy = Math.cos(0.5 * angY), sy = Math.sin(0.5 * angY);
      const outYRe = new Float64Array(re), outYIm = new Float64Array(im);
      for (let base = 0; base < 16; base += 2 * step) {
        for (let k = 0; k < step; k++) {
          const i0 = base + k, i1 = base + step + k;
          outYRe[i0] = cy * re[i0] - sy * re[i1];
          outYIm[i0] = cy * im[i0] - sy * im[i1];
          outYRe[i1] = sy * re[i0] + cy * re[i1];
          outYIm[i1] = sy * im[i0] + cy * im[i1];
        }
      }
      re = outYRe; im = outYIm;

      // RZ(angZ)
      const cz = Math.cos(0.5 * angZ), sz = Math.sin(0.5 * angZ);
      for (let base = 0; base < 16; base += 2 * step) {
        for (let k = 0; k < step; k++) {
          const i0 = base + k, i1 = base + step + k;
          const r0 = re[i0], m0 = im[i0];
          re[i0] = r0 * cz + m0 * sz;
          im[i0] = m0 * cz - r0 * sz;
          const r1 = re[i1], m1 = im[i1];
          re[i1] = r1 * cz - m1 * sz;
          im[i1] = m1 * cz + r1 * sz;
        }
      }

      // RX(angX)
      const cx = Math.cos(0.5 * angX), sx = Math.sin(0.5 * angX);
      const outXRe = new Float64Array(re), outXIm = new Float64Array(im);
      for (let base = 0; base < 16; base += 2 * step) {
        for (let k = 0; k < step; k++) {
          const i0 = base + k, i1 = base + step + k;
          outXRe[i0] = cx * re[i0] + sx * im[i1];
          outXIm[i0] = cx * im[i0] - sx * re[i1];
          outXRe[i1] = sx * im[i0] + cx * re[i1];
          outXIm[i1] = -sx * re[i0] + cx * im[i1];
        }
      }
      re = outXRe; im = outXIm;
    }

    [re, im] = applyPerm16(re, im, QLTC_STRUCT.p01);
    [re, im] = applyPerm16(re, im, QLTC_STRUCT.p12);
    [re, im] = applyPerm16(re, im, QLTC_STRUCT.p23);
    [re, im] = applyPerm16(re, im, QLTC_STRUCT.p30);
    for (let i = 0; i < 16; i++) {
      re[i] *= QLTC_STRUCT.czDiag[i];
      im[i] *= QLTC_STRUCT.czDiag[i];
    }
  }

  const probs = new Float64Array(16);
  let shannon = 0;
  for (let i = 0; i < 16; i++) {
    const p = re[i] * re[i] + im[i] * im[i];
    probs[i] = p;
    if (p > 1e-12) shannon -= p * Math.log2(p);
  }

  const feats = [];
  for (let q = 0; q < 4; q++) {
    let s = 0;
    for (let i = 0; i < 16; i++) s += probs[i] * QLTC_STRUCT.zSigns[q][i];
    feats.push(s);
  }
  for (let q = 0; q < 4; q++) {
    const step = 1 << (3 - q);
    let acc = 0;
    for (let base = 0; base < 16; base += 2 * step) {
      for (let k = 0; k < step; k++) {
        const i0 = base + k, i1 = base + step + k;
        acc += 2.0 * (re[i0] * re[i1] + im[i0] * im[i1]);
      }
    }
    feats.push(acc);
  }
  for (let pIdx = 0; pIdx < 6; pIdx++) {
    let s = 0;
    for (let i = 0; i < 16; i++) s += probs[i] * QLTC_STRUCT.zzSigns[pIdx][i];
    feats.push(s);
  }
  {
    let s = 0;
    for (let i = 0; i < 16; i++) s += probs[i] * QLTC_STRUCT.zzzzSign[i];
    feats.push(s);
  }
  feats.push(1.0); // bias

  const riskLogits = [0, 1, 2, 3].map(c =>
    feats.reduce((acc, fVal, r) => acc + fVal * W.W_risk[r][c], 0)
  );
  const bundleLogits = [0, 1, 2, 3].map(c =>
    feats.reduce((acc, fVal, r) => acc + fVal * W.W_bundle[r][c], 0)
  );

  return {
    probs,
    shannon,
    riskProbs: softmax(riskLogits),
    bundleProbs: softmax(bundleLogits),
    zzzzParity: feats[14]
  };
}

function initQLTCMLMSimulator() {
  const presetWrap = document.getElementById("qltc-presets");
  const sliderWrap = document.getElementById("qltc-sliders");
  const hilbertWrap = document.getElementById("qltc-hilbert-bars");
  const bundleWrap = document.getElementById("qltc-bundle-bars");
  if (!presetWrap || !sliderWrap || !hilbertWrap || !bundleWrap) return;

  for (let i = 0; i < 16; i++) {
    const col = document.createElement("div");
    col.className = "h-bar-col";
    const fill = document.createElement("div");
    fill.className = "h-bar-fill";
    fill.id = `hbar-${i}`;
    const lbl = document.createElement("span");
    lbl.className = "h-bar-lbl";
    lbl.textContent = i.toString(2).padStart(4, "0");
    col.appendChild(fill);
    col.appendChild(lbl);
    hilbertWrap.appendChild(col);
  }

  BUNDLE_NAMES.forEach((name, idx) => {
    const row = document.createElement("div");
    row.className = "pw-row";
    row.innerHTML = `
      <div class="pw-head">
        <span>${name}</span>
        <strong id="pw-pct-${idx}" style="font-family:var(--font-mono)">0.0%</strong>
      </div>
      <div class="pw-track"><div id="pw-fill-${idx}" class="pw-fill" style="width:0%"></div></div>
    `;
    bundleWrap.appendChild(row);
  });

  FEATURE_META.forEach((f, idx) => {
    const row = document.createElement("div");
    row.className = "f-slider-row";
    row.innerHTML = `
      <label for="f-sl-${idx}">${f.label}</label>
      <input id="f-sl-${idx}" type="range" min="0" max="100" value="${Math.round(currentU[idx] * 100)}" />
      <span id="f-val-${idx}" class="f-slider-val">${currentU[idx].toFixed(2)}</span>
    `;
    sliderWrap.appendChild(row);
    row.querySelector("input").addEventListener("input", (e) => {
      currentU[idx] = Number(e.target.value) / 100;
      document.getElementById(`f-val-${idx}`).textContent = currentU[idx].toFixed(2);
      presetWrap.querySelectorAll(".preset-chip").forEach(c => c.classList.remove("active"));
      renderInference();
    });
  });

  CLINICAL_PRESETS.forEach((pr, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "preset-chip" + (idx === 0 ? " active" : "");
    btn.textContent = pr.name;
    btn.addEventListener("click", () => {
      presetWrap.querySelectorAll(".preset-chip").forEach(c => c.classList.remove("active"));
      btn.classList.add("active");
      currentU = [...pr.u];
      currentU.forEach((v, k) => {
        document.getElementById(`f-sl-${k}`).value = String(Math.round(v * 100));
        document.getElementById(`f-val-${k}`).textContent = v.toFixed(2);
      });
      renderInference();
    });
    presetWrap.appendChild(btn);
  });

  function renderInference() {
    if (!QLTC_WEIGHTS) return;
    const xCentered = currentU.map(u => 2.0 * u - 1.0);
    const res = runQLTCMLM(xCentered, QLTC_WEIGHTS);
    const maxH = Math.max(0.18, ...res.probs);
    for (let i = 0; i < 16; i++) {
      const bar = document.getElementById(`hbar-${i}`);
      if (bar) bar.style.height = `${Math.max(4, Math.round((res.probs[i] / maxH) * 62))}px`;
    }

    let topB = 0;
    res.bundleProbs.forEach((p, idx) => { if (p > res.bundleProbs[topB]) topB = idx; });
    res.bundleProbs.forEach((p, idx) => {
      document.getElementById(`pw-pct-${idx}`).textContent = `${(p * 100).toFixed(1)}%`;
      const fill = document.getElementById(`pw-fill-${idx}`);
      fill.style.width = `${(p * 100).toFixed(1)}%`;
      fill.classList.toggle("top", idx === topB);
    });

    let topR = 0;
    res.riskProbs.forEach((p, idx) => { if (p > res.riskProbs[topR]) topR = idx; });

    document.getElementById("qltc-top-badge").textContent = RISK_NAMES[topR].split("·")[0].trim();
    document.getElementById("qltc-entropy-txt").textContent = `H(ψ) = ${res.shannon.toFixed(2)} bits`;
    document.getElementById("qltc-risk-out").textContent = `${RISK_NAMES[topR]} (${(res.riskProbs[topR] * 100).toFixed(1)}%)`;
    document.getElementById("qltc-parity-out").textContent = `⟨Z₀Z₁Z₂Z₃⟩ = ${res.zzzzParity >= 0 ? "+" : ""}${res.zzzzParity.toFixed(3)}`;

    const safetyBox = document.getElementById("qltc-safety-box");
    const tripleWhammy = currentU[0] >= 0.70 && currentU[2] >= 0.70 && currentU[4] >= 0.72;
    const cyp48h = currentU[3] >= 0.80 && currentU[7] >= 0.80;
    const escalate = tripleWhammy || cyp48h || topR >= 2;
    safetyBox.classList.toggle("escalate", tripleWhammy || cyp48h);
    if (cyp48h) {
      safetyBox.innerHTML = `<strong>⚠ NHS DCB0129 / DCB0160 Urgent Gate (H-LTC-03 · OPEN):</strong> High airway SABA burden (<code>${currentU[3].toFixed(2)}</code>) with acute post-attack flag (<code>${currentU[7].toFixed(2)}</code>). Bypass batch QUBO/VQC scheduling — route directly to <strong>2-working-day Tier 2/3 CYP Asthma Clinician review</strong>.`;
    } else if (tripleWhammy) {
      safetyBox.innerHTML = `<strong>⚠ NHS DCB0129 / DCB0160 Pharmacovigilance Gate (H-LTC-02 · OPEN):</strong> Concurrent BP/CKD burden with nephrotoxic NSAID clash (<code>${currentU[4].toFixed(2)}</code>). Mandatory human <strong>Clinical Pharmacist SMR &amp; baseline eGFR/K⁺ check</strong> before ACEi/ARB + SGLT2i co-initiation.`;
    } else {
      safetyBox.innerHTML = `<strong>✓ Advisory Sandbox Decision-Support Mode (DCB0129 &amp; DCB0160 Human-in-the-Loop):</strong> Classical Cubic Poly-LogReg (<code>66.2% / 87.4%</code>) &amp; RBF-SVM remain primary Era I–II baselines; GP, Pharmacist, and Specialist Nurse retain 100% clinical authority.`;
    }
  }

  renderInference();
}

/* ── 3B. Four-Era Logical-Qubit Roadmap Simulator (Strict Binary MiB/GiB/TiB + MCWF/MPDO) ── */
function initEraSimulator() {
  const slider = document.getElementById("nq-slider");
  if (!slider) return;
  const nqVal = document.getElementById("nq-val");
  const eraPill = document.getElementById("era-pill");
  const organScale = document.getElementById("organ-scale");
  const organSub = document.getElementById("organ-sub");
  const ramScale = document.getElementById("ram-scale");
  const ramSub = document.getElementById("ram-sub");
  const physScale = document.getElementById("phys-scale");
  const physSub = document.getElementById("phys-sub");
  const verdictScale = document.getElementById("verdict-scale");
  const verdictSub = document.getElementById("verdict-sub");

  function formatKrylovBinary(nSpin) {
    if (nSpin <= 2) return "< 1 MiB";
    const bytes = 30 * 16 * Math.pow(4, nSpin);
    const gib = bytes / Math.pow(1024, 3);
    if (gib < 1) return (gib * 1024).toFixed(2) + " MiB";
    if (gib < 1024) return gib.toFixed(2) + " GiB";
    const tib = gib / 1024;
    if (tib < 1024) return tib.toFixed(3) + " TiB";
    return (tib / 1024).toFixed(1) + " PiB";
  }

  function formatMcwfMib(nSpin) {
    const mib = (16 * Math.pow(2, nSpin)) / Math.pow(1024, 2);
    if (mib < 1) return (mib * 1024).toFixed(1) + " KiB/traj";
    if (mib < 1024) return mib.toFixed(2) + " MiB/traj";
    return (mib / 1024).toFixed(2) + " GiB/traj";
  }

  function updateEra() {
    const nL = parseInt(slider.value, 10);
    nqVal.textContent = String(nL);
    if (nL === 0) {
      eraPill.textContent = "Era I · Classical-Exact & NISQ Hardware Readiness (0 Logical)";
      eraPill.className = "pill pill-signal";
      organScale.textContent = "4-Spin Toy / 128-Var QUBO";
      organSub.textContent = "8-var HUBO + NCL PCN Call-Recall";
      ramScale.textContent = "0.12 MiB Krylov";
      ramSub.textContent = "MCWF: 0.25 KiB/traj (36.6 ms exact)";
      physScale.textContent = "4–20 phys / Cloud Emul.";
      physSub.textContent = "6,144 Nexus Helios-1E-lite shots";
      verdictScale.textContent = "Classical HiGHS (<25 ms)";
      verdictScale.style.color = "var(--amber)";
      verdictSub.textContent = "4.3 ms QUBO · 23.0 ms McCormick HUBO";
    } else if (nL <= 24) {
      const blocks = Math.ceil(nL / 3);
      const pAcc = Math.pow(1 - 0.0012, blocks * 8 * Math.max(6, nL)) * 100;
      const nSpin = Math.max(4, Math.floor((nL - 2) / 2));
      eraPill.textContent = "Era II · Error-Detected [[8,3,2]] Color-Code Regime";
      eraPill.className = "pill pill-amber";
      organScale.textContent = `${nSpin} Coupled Spins`;
      organSub.textContent = `[[8,3,2]] iceberg/color code (${blocks} blocks)`;
      ramScale.textContent = formatKrylovBinary(nSpin);
      ramSub.textContent = `MCWF: ${formatMcwfMib(nSpin)} · MPDO χ=64 ≤3 MiB`;
      physScale.textContent = `${blocks * 8 + 8} phys qubits`;
      physSub.textContent = `Post-selection yield ~${pAcc.toFixed(1)}%`;
      verdictScale.textContent = "Classical MCWF / MPDO / MILP";
      verdictScale.style.color = "var(--amber)";
      verdictSub.textContent = "Exponential post-selection limits depth";
    } else if (nL <= 84) {
      const nSpin = Math.floor((nL - 6) / 2);
      const isCyp = nL >= 72;
      const d = isCyp ? 19 : (nL >= 64 ? 17 : (nL >= 50 ? 13 : 11));
      const phys = isCyp ? 90250 : Math.round((Math.ceil(1.5 * nL) + 12) * 2 * d * d);
      eraPill.textContent = "Era III · Active FTQC Simulation Crossover (38–75 Logical)";
      eraPill.className = "pill pill-signal";
      organScale.textContent = isCyp ? `CYP3A4 1TQN CAS(27e,26o) · ${nL}L` : (nL >= 64 ? `ACE 1O86 Control · ${nL}L` : `${nSpin} Organ Spins (${nL}L)`);
      organSub.textContent = isCyp ? "Open-shell Compound I Cholesky DF-QPE" : (nL >= 64 ? "Closed-shell 3d¹⁰ (RCCSD(T) ≤0.015 mHa)" : "Dilated Lindbladian channel");
      ramScale.textContent = isCyp ? "1,574 TiB FCI Wall" : formatKrylovBinary(nSpin);
      ramSub.textContent = isCyp ? "RCCSD(T) fails by +47.7 mHa (29.8×)" : `MCWF: ${formatMcwfMib(nSpin)} (10⁶ shots @ ε=10⁻³)`;
      physScale.textContent = `~${phys.toLocaleString()} phys`;
      physSub.textContent = `Rotated surface code d=${d} + T-factory`;
      verdictScale.textContent = isCyp ? "Open-Shell DF-QPE Advantage" : (nL >= 64 ? "Single-Ref CC Solvable" : (nSpin >= 16 ? "Projected Lindblad Crossover" : "Approaching 1 TiB Wall"));
      verdictScale.style.color = (isCyp || (nSpin >= 16 && nL < 64)) ? "var(--signal)" : "var(--amber)";
      verdictSub.textContent = isCyp ? "Beats FCI >1 TiB & single-ref CC breakdown" : (nL >= 64 ? "Closed-shell Zn²⁺ negative control" : "Beats >1.875 TiB Krylov & volume-law MPDO");
    } else {
      const isDrugCyp = nL >= 136 && nL <= 156;
      const d = 21;
      const phys = isDrugCyp ? 197568 : Math.round((Math.ceil(1.5 * nL) + 24) * 2 * d * d);
      eraPill.textContent = "Era IV · Drug-Bound CYP3A4 & ICS Modular FTQC (100–1,000+ Logical)";
      eraPill.className = "pill pill-signal";
      organScale.textContent = isDrugCyp ? `CYP3A4 + Statin CAS(59e,58o)` : `CYP3A4 42–76o + Quantum B&B`;
      organSub.textContent = `Ancilla-complete Cholesky DF-QPE (${nL}L)`;
      ramScale.textContent = isDrugCyp ? "10²².¹² TiB FCI Wall" : "10¹²–10³³ TiB FCI Wall";
      ramSub.textContent = "10³³ determinants + volume-law entanglement";
      physScale.textContent = `~${phys.toLocaleString()} phys`;
      physSub.textContent = `Modular active QEC d=${d} · 1.7×10¹⁰ T-gates`;
      verdictScale.textContent = "Fault-Tolerant QPE Regime";
      verdictScale.style.color = "var(--signal)";
      verdictSub.textContent = "Strictly advisory R&D under DCB0129/0160";
    }
  }

  slider.addEventListener("input", updateEra);
  updateEra();
}

/* ── 4. Interactive 3D House-of-Care Bloch Sphere & 5-Layer DisCoPy Functor Stepper ── */
function initBlochAndDisCoPy() {
  const wrap = document.getElementById("bloch-canvas-wrap");
  if (!wrap) return;
  const canvas = document.createElement("canvas");
  wrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let theta = (28 * Math.PI) / 180;
  let phi = (40 * Math.PI) / 180;
  let camYaw = 0.52, camPitch = 0.30;
  let dragging = false, lx = 0, ly = 0;

  const thSlider = document.getElementById("theta-slider");
  const phSlider = document.getElementById("phi-slider");

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = wrap.clientWidth * dpr;
    canvas.height = wrap.clientHeight * dpr;
    canvas.style.width = `${wrap.clientWidth}px`;
    canvas.style.height = `${wrap.clientHeight}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function project(x, y, z, cx, cy, R) {
    const x1 = x * Math.cos(camYaw) - y * Math.sin(camYaw);
    const y1 = x * Math.sin(camYaw) + y * Math.cos(camYaw);
    const z2 = z * Math.cos(camPitch) - y1 * Math.sin(camPitch);
    const y2 = z * Math.sin(camPitch) + y1 * Math.cos(camPitch);
    const persp = 1 / (1 - y2 * 0.18);
    return [cx + x1 * R * persp, cy - z2 * R * persp, y2];
  }

  function updateReadout() {
    const degT = Math.round((theta * 180) / Math.PI);
    const degP = ((Math.round((phi * 180) / Math.PI) % 360) + 360) % 360;
    thSlider.value = String(degT);
    phSlider.value = String(degP);
    document.getElementById("theta-val").textContent = `${degT}°`;
    document.getElementById("phi-val").textContent = `${degP}°`;

    const c = Math.cos(theta / 2), s = Math.sin(theta / 2);
    const p0 = c * c * 100, p1 = s * s * 100;
    document.getElementById("ket-readout").textContent =
      `|ψ_YoC⟩ = ${c.toFixed(3)}|0⟩ + (${(s * Math.cos(phi)).toFixed(3)} + ${(s * Math.sin(phi)).toFixed(3)}i)|1⟩`;
    document.getElementById("p0-txt").textContent = `${p0.toFixed(1)}%`;
    document.getElementById("p1-txt").textContent = `${p1.toFixed(1)}%`;
    document.getElementById("p0-fill").style.width = `${p0.toFixed(1)}%`;
    document.getElementById("p1-fill").style.width = `${p1.toFixed(1)}%`;
  }

  function draw() {
    const w = wrap.clientWidth, h = wrap.clientHeight;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2 + 18, R = Math.min(w, h) * 0.325;

    ctx.strokeStyle = "rgba(158, 183, 180, 0.28)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();

    for (const mode of ["eq", "m1", "m2"]) {
      ctx.beginPath();
      for (let k = 0; k <= 72; k++) {
        const a = (k / 72) * Math.PI * 2;
        const px = mode === "eq" ? Math.cos(a) : mode === "m1" ? Math.cos(a) : 0;
        const py = mode === "eq" ? Math.sin(a) : mode === "m1" ? 0 : Math.cos(a);
        const pz = mode === "eq" ? 0 : Math.sin(a);
        const [sx, sy] = project(px, py, pz, cx, cy, R);
        if (k === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.strokeStyle = mode === "eq" ? "rgba(56, 214, 196, 0.26)" : "rgba(158, 183, 180, 0.14)";
      ctx.stroke();
    }

    const [nx, ny] = project(0, 0, 1.07, cx, cy, R);
    const [sx2, sy2] = project(0, 0, -1.11, cx, cy, R);
    ctx.fillStyle = "#38d6c4";
    ctx.font = "600 11px 'JetBrains Mono', monospace";
    ctx.textAlign = "center";
    ctx.fillText("|0⟩ Unified MDT", nx, ny - 5);
    ctx.fillStyle = "#f06a3b";
    ctx.fillText("|1⟩ Siloed Drift", sx2, sy2 + 13);

    const vx = Math.sin(theta) * Math.cos(phi);
    const vy = Math.sin(theta) * Math.sin(phi);
    const vz = Math.cos(theta);
    const [tx, ty] = project(vx, vy, vz, cx, cy, R);

    ctx.strokeStyle = "#f4ae42";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    ctx.fillStyle = "#f4ae42";
    ctx.beginPath();
    ctx.arc(tx, ty, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  wrap.addEventListener("pointerdown", e => { dragging = true; lx = e.clientX; ly = e.clientY; wrap.setPointerCapture(e.pointerId); });
  wrap.addEventListener("pointermove", e => {
    if (!dragging) return;
    camYaw += (e.clientX - lx) * 0.01;
    camPitch = Math.max(-1.05, Math.min(1.05, camPitch + (e.clientY - ly) * 0.01));
    lx = e.clientX; ly = e.clientY;
    draw();
  });
  wrap.addEventListener("pointerup", () => { dragging = false; });

  thSlider?.addEventListener("input", () => { theta = (Number(thSlider.value) * Math.PI) / 180; updateReadout(); draw(); });
  phSlider?.addEventListener("input", () => { phi = (Number(phSlider.value) * Math.PI) / 180; updateReadout(); draw(); });

  document.querySelectorAll("[data-bloch-gate]").forEach(btn => {
    btn.addEventListener("click", () => {
      const g = btn.dataset.blochGate;
      document.getElementById("bloch-gate-cue").textContent = BLOCH_CUES[g] || "";
      if (g === "H") { theta = Math.PI / 2 - theta * 0.25; phi = 0; }
      else if (g === "RX") { theta = Math.min(Math.PI, Math.max(0, theta + Math.PI / 4)); phi = (phi + Math.PI / 3) % (Math.PI * 2); }
      else if (g === "S") { phi = (phi + Math.PI / 2) % (Math.PI * 2); }
      else if (g === "Z") { phi = (phi + Math.PI) % (Math.PI * 2); }
      else if (g === "ZENO") { theta = theta * 0.30; }
      else if (g === "COLLAPSE") { theta = Math.random() < 0.5 ? 0 : Math.PI; phi = 0; }
      else if (g === "RESET") { theta = 0; phi = 0; }
      updateReadout();
      draw();
    });
  });

  window.addEventListener("resize", resize);
  updateReadout();
  resize();

  const pillsWrap = document.getElementById("discopy-pills");
  const svgDiscopy = document.getElementById("discopy-svg");
  const svgZx = document.getElementById("zx-diagram-svg");
  const btnModeDiscopy = document.getElementById("btn-mode-discopy");
  const btnModeZx = document.getElementById("btn-mode-zx");
  const headingEl = document.getElementById("diagram-panel-heading");
  const footerBadge = document.getElementById("diagram-footer-badge");

  let diagMode = "discopy"; // "discopy" | "zx"
  let step = 4, timer = null;

  function activeSteps() {
    return diagMode === "zx" ? ZX_PICTURES_STEPS : DISCOPY_STEPS;
  }

  function rebuildPills() {
    if (!pillsWrap) return;
    pillsWrap.innerHTML = "";
    activeSteps().forEach((st, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "step-pill";
      b.textContent = st.short;
      b.addEventListener("click", () => setStep(idx));
      pillsWrap.appendChild(b);
    });
  }

  function setStep(s) {
    const stepsArr = activeSteps();
    step = (s + stepsArr.length) % stepsArr.length;
    document.querySelectorAll("#discopy-pills .step-pill").forEach((el, idx) => el.classList.toggle("active", idx === step));
    const prefix = diagMode === "zx" ? "zx-layer-" : "dc-layer-";
    for (let i = 0; i < 5; i++) {
      const layer = document.getElementById(`${prefix}${i}`);
      if (!layer) continue;
      layer.classList.toggle("lit", i <= step);
      layer.classList.toggle("current", i === step);
    }
    document.getElementById("discopy-step-title").textContent = stepsArr[step].title;
    document.getElementById("discopy-step-circuit").textContent = stepsArr[step].circuit;
    document.getElementById("discopy-step-desc").textContent = stepsArr[step].desc;
  }

  function setDiagramMode(mode) {
    diagMode = mode;
    const isZx = mode === "zx";
    btnModeDiscopy?.classList.toggle("active", !isZx);
    btnModeDiscopy?.setAttribute("aria-selected", String(!isZx));
    btnModeZx?.classList.toggle("active", isZx);
    btnModeZx?.setAttribute("aria-selected", String(isZx));
    if (svgDiscopy) svgDiscopy.style.display = isZx ? "none" : "block";
    if (svgZx) svgZx.style.display = isZx ? "block" : "none";
    if (headingEl) {
      headingEl.textContent = isZx
        ? "ZX-Pictures Compiler & Doubled-Wire CPM Auditor"
        : "5-Layer DisCoPy House-of-Care Functor";
    }
    if (footerBadge) {
      footerBadge.textContent = isZx
        ? "Sure-Box Trace Err: 4.6×10⁻¹⁶ · 0 QPU Shots"
        : "Frobenius Zig-Zag Error: 0.00×10⁰";
    }
    rebuildPills();
    setStep(4);
  }

  btnModeDiscopy?.addEventListener("click", () => setDiagramMode("discopy"));
  btnModeZx?.addEventListener("click", () => setDiagramMode("zx"));
  document.getElementById("discopy-next")?.addEventListener("click", () => setStep(step + 1));
  document.getElementById("discopy-autoplay")?.addEventListener("click", e => {
    if (timer) {
      clearInterval(timer); timer = null;
      e.currentTarget.textContent = "▶ Auto-Play";
    } else {
      e.currentTarget.textContent = "⏸ Pause";
      timer = setInterval(() => setStep(step + 1), 2100);
    }
  });
  setDiagramMode("discopy");
}

/* ── 5. Apache ECharts Multi-Scale Benchmark Gallery (5 Cards) + 300-DPI Print Lightbox ── */
function initChartsAndLightbox() {
  const cards = [...document.querySelectorAll("#benchmarks .fig-card")];
  const btnInt = document.getElementById("btn-chart-interactive");
  const btnStat = document.getElementById("btn-chart-static");
  const charts = [];

  btnInt?.addEventListener("click", () => {
    btnInt.classList.add("active");
    btnInt.setAttribute("aria-selected", "true");
    btnStat.classList.remove("active");
    btnStat.setAttribute("aria-selected", "false");
    cards.forEach(c => { if (c.querySelector(".echart-box")) c.classList.add("interactive-mode"); });
    setTimeout(() => charts.forEach(ch => ch.resize()), 50);
  });

  btnStat?.addEventListener("click", () => {
    btnStat.classList.add("active");
    btnStat.setAttribute("aria-selected", "true");
    btnInt.classList.remove("active");
    btnInt.setAttribute("aria-selected", "false");
    cards.forEach(c => c.classList.remove("interactive-mode"));
  });

  const lb = document.getElementById("img-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");

  function openLightbox(src, alt, caption) {
    lbImg.src = src;
    lbImg.alt = alt || "300-DPI Monograph Figure";
    lbCap.textContent = caption || "";
    lb.classList.add("open");
  }

  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-fig]")) return;
      if (card.classList.contains("interactive-mode")) return;
      const img = card.querySelector("img");
      if (!img) return;
      const capText = card.querySelector("figcaption > div")?.innerText || card.querySelector("figcaption")?.innerText || "";
      openLightbox(card.dataset.zoomSrc || img.src, img.alt, capText);
    });
  });

  document.querySelectorAll("[data-open-fig]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const card = btn.closest("figure");
      const img = card?.querySelector("img");
      const capText = card?.querySelector("figcaption > div")?.innerText || card?.querySelector("figcaption")?.innerText || "";
      openLightbox(btn.dataset.openFig, img?.alt, capText);
    });
  });

  document.getElementById("lightbox-close")?.addEventListener("click", () => lb.classList.remove("open"));
  lb?.addEventListener("click", e => { if (e.target === lb) lb.classList.remove("open"); });

  let mounted = false;
  function mountCharts() {
    if (mounted || !window.echarts || !PORTAL_DATA) return;
    mounted = true;

    const baseAxis = {
      axisLabel: { color: "#9eb7b4", fontSize: 10.5, fontFamily: "JetBrains Mono, monospace" },
      axisLine: { lineStyle: { color: "rgba(158,183,180,0.25)" } },
      splitLine: { lineStyle: { color: "rgba(158,183,180,0.09)" } }
    };
    const darkTooltip = {
      trigger: "axis",
      backgroundColor: "rgba(11, 21, 23, 0.96)",
      borderColor: "rgba(56, 214, 196, 0.45)",
      textStyle: { color: "#eef7f5", fontSize: 12 }
    };

    // Chart 1: Era III Binary Memory Wall (Krylov vs Volume-Law MPDO vs MCWF vs Bounded MPDO)
    const elR = document.getElementById("echart-roadmap");
    if (elR && PORTAL_DATA.crossover) {
      const c1 = window.echarts.init(elR);
      const rows = PORTAL_DATA.crossover;
      c1.setOption({
        tooltip: darkTooltip,
        legend: {
          data: ["Exact Krylov (GiB)", "Volume-Law MPDO (GiB)", "MCWF m=30 (GiB)", "MPDO χ=64 (GiB)"],
          textStyle: { color: "#eef7f5", fontSize: 10.5 },
          top: 6
        },
        grid: { left: 56, right: 16, top: 56, bottom: 34 },
        xAxis: {
          type: "category",
          data: rows.map(r => `n=${r.n_organ_spins}\n(${r.ftqc_logical_qubits_required}L)`),
          ...baseAxis,
          axisLabel: { color: "#9eb7b4", fontSize: 9.5, interval: 0, lineHeight: 12 }
        },
        yAxis: {
          type: "log",
          logBase: 10,
          min: 1e-5,
          max: 1e7,
          ...baseAxis,
          axisLabel: {
            color: "#9eb7b4",
            fontSize: 9.5,
            formatter: v => (v >= 1024 ? `${Math.round(v / 1024)} TiB` : v >= 1 ? `${v} GiB` : `${(v * 1024).toFixed(1)} MiB`)
          }
        },
        series: [
          {
            name: "Exact Krylov (GiB)",
            type: "line",
            symbolSize: 7,
            data: rows.map(r => Math.max(1e-5, r.classical_krylov_m30_ram_gib)),
            itemStyle: { color: "#f06a3b" },
            lineStyle: { width: 3 },
            markLine: {
              silent: true,
              lineStyle: { color: "#f4ae42", type: "dashed", width: 1.5 },
              label: { formatter: "1 TiB Wall", color: "#f4ae42", fontSize: 9.5 },
              data: [{ yAxis: 1024 }]
            }
          },
          {
            name: "Volume-Law MPDO (GiB)",
            type: "line",
            symbolSize: 6,
            data: rows.map(r => Math.max(1e-5, r.mpdo_volume_law_ram_gib)),
            itemStyle: { color: "#a78bfa" },
            lineStyle: { width: 2.2, type: "dashed" }
          },
          {
            name: "MCWF m=30 (GiB)",
            type: "line",
            symbolSize: 6,
            data: rows.map(r => Math.max(1e-5, r.mcwf_krylov_m30_mib / 1024)),
            itemStyle: { color: "#38d6c4" },
            lineStyle: { width: 2.5 }
          },
          {
            name: "MPDO χ=64 (GiB)",
            type: "line",
            symbolSize: 5,
            data: rows.map(r => Math.max(1e-5, r.mpdo_bounded_chi64_mib / 1024)),
            itemStyle: { color: "#f4ae42" },
            lineStyle: { width: 2, type: "dotted" }
          }
        ]
      });
      charts.push(c1);
    }

    // Chart 2: Live Nexus Helios-1E-lite 8-Rung Self-Calibrating MCMR Ladder (R^2 = 0.9979)
    const elN = document.getElementById("echart-nexus-haiqu");
    if (elN && PORTAL_DATA.nexus_ladder) {
      const c2 = window.echarts.init(elN);
      const lRows = PORTAL_DATA.nexus_ladder;
      c2.setOption({
        tooltip: darkTooltip,
        legend: {
          data: ["Raw Helios-1E-lite Contrast", "Affine SPAM-Calibrated (R²=0.9979)"],
          textStyle: { color: "#eef7f5", fontSize: 10.5 },
          top: 6
        },
        grid: { left: 48, right: 16, top: 54, bottom: 44 },
        xAxis: {
          type: "category",
          data: lRows.map((_, i) => `Rung ${i + 1}`),
          ...baseAxis
        },
        yAxis: { type: "value", min: -1.05, max: 1.05, interval: 0.5, ...baseAxis },
        series: [
          {
            name: "Raw Helios-1E-lite Contrast",
            type: "bar",
            barWidth: "36%",
            data: lRows.map(r => r.raw),
            itemStyle: { color: "rgba(244,174,66,0.58)", borderRadius: [3, 3, 0, 0] }
          },
          {
            name: "Affine SPAM-Calibrated (R²=0.9979)",
            type: "line",
            smooth: true,
            symbolSize: 7,
            data: lRows.map(r => r.calibrated),
            itemStyle: { color: "#38d6c4" },
            lineStyle: { width: 3 }
          }
        ]
      });
      charts.push(c2);
    }

    // Chart 3: Decoupled 4-Regime HQS Cardiorenal-Pulmonary Lindbladian
    const elB = document.getElementById("echart-biophys");
    if (elB && PORTAL_DATA.lindblad_regimes) {
      const c3 = window.echarts.init(elB);
      const regs = PORTAL_DATA.lindblad_regimes;
      c3.setOption({
        tooltip: darkTooltip,
        legend: {
          data: ["Vascular BP", "Hepatic HbA1c", "Renal uACR", "Airway IL-6"],
          textStyle: { color: "#eef7f5", fontSize: 10.5 },
          top: 6
        },
        grid: { left: 44, right: 16, top: 54, bottom: 48 },
        xAxis: {
          type: "category",
          data: ["Regime A\nStress", "Regime B\nΩ_pro Only", "Regime C\nCoexisting", "Regime C\n(g_ij=0)", "Regime D\nFlip"],
          ...baseAxis,
          axisLabel: { color: "#9eb7b4", fontSize: 9.5, interval: 0, lineHeight: 12 }
        },
        yAxis: { type: "value", min: 0, max: 1.05, interval: 0.25, ...baseAxis },
        series: [
          { name: "Vascular BP", type: "bar", barGap: "10%", data: regs.map(r => r.bp), itemStyle: { color: "#f06a3b" } },
          { name: "Hepatic HbA1c", type: "bar", data: regs.map(r => r.glyc), itemStyle: { color: "#f4ae42" } },
          { name: "Renal uACR", type: "bar", data: regs.map(r => r.renal), itemStyle: { color: "#38d6c4" } },
          { name: "Airway IL-6", type: "bar", data: regs.map(r => r.il6), itemStyle: { color: "#a78bfa" } }
        ]
      });
      charts.push(c3);
    }

    // Chart 4: 5-Seed Modal QLTCMLM vs Classical Baselines (8 Models)
    const elQ = document.getElementById("echart-qml");
    if (elQ && PORTAL_DATA.qltcmlm_models) {
      const c4 = window.echarts.init(elQ);
      const mRows = PORTAL_DATA.qltcmlm_models;
      c4.setOption({
        tooltip: darkTooltip,
        legend: {
          data: ["Task A: 4-Tier Risk Acc (%)", "Task B: Care Bundle Acc (%)"],
          textStyle: { color: "#eef7f5", fontSize: 10.5 },
          top: 6
        },
        grid: { left: 44, right: 14, top: 54, bottom: 48 },
        xAxis: {
          type: "category",
          data: mRows.map(m => m.label),
          ...baseAxis,
          axisLabel: { color: "#9eb7b4", fontSize: 9, interval: 0, lineHeight: 11.5 }
        },
        yAxis: { type: "value", min: 0, max: 100, interval: 25, ...baseAxis },
        series: [
          {
            name: "Task A: 4-Tier Risk Acc (%)",
            type: "bar",
            barGap: "12%",
            data: mRows.map(m => m.risk_pct),
            itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] }
          },
          {
            name: "Task B: Care Bundle Acc (%)",
            type: "bar",
            data: mRows.map(m => m.bundle_pct),
            itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] }
          }
        ]
      });
      charts.push(c4);
    }

    // Chart 4b (Full-Width): Ab-Initio PySCF 2.15 CYP3A4 (1TQN) DF-QPE Logical Qubits vs Exponential FCI RAM Wall
    const elM = document.getElementById("echart-metalloenzyme");
    if (elM && PORTAL_DATA.metalloenzyme_ftqc) {
      const cM = window.echarts.init(elM);
      const dfRows = PORTAL_DATA.metalloenzyme_ftqc.df_frontier;
      cM.setOption({
        tooltip: darkTooltip,
        legend: {
          data: [
            "log₁₀(Single Exact FCI Statevector TiB)",
            "Ancilla-Complete Cholesky DF-QPE Logical Qubits (#L)"
          ],
          textStyle: { color: "#eef7f5", fontSize: 11 },
          top: 6
        },
        grid: { left: 56, right: 64, top: 54, bottom: 42 },
        xAxis: {
          type: "category",
          data: dfRows.map(r => `M=${r.M}o\n(λ=${r.lambda_df_ha} Ha)`),
          ...baseAxis,
          axisLabel: { color: "#bfece6", fontSize: 10.2, interval: 0, lineHeight: 13 }
        },
        yAxis: [
          {
            type: "value",
            min: -6,
            max: 35,
            ...baseAxis,
            name: "log₁₀(FCI Statevector TiB)",
            nameTextStyle: { color: "#f06a3b", fontSize: 10.5 }
          },
          {
            type: "value",
            min: 0,
            max: 210,
            ...baseAxis,
            splitLine: { show: false },
            name: "DF-QPE Logical Qubits",
            nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
          }
        ],
        series: [
          {
            name: "log₁₀(Single Exact FCI Statevector TiB)",
            type: "line",
            yAxisIndex: 0,
            symbolSize: 8,
            data: dfRows.map(r => r.log10_fci_tib),
            itemStyle: { color: "#f06a3b" },
            lineStyle: { width: 3 },
            markLine: {
              silent: true,
              lineStyle: { color: "#f4ae42", type: "dashed", width: 1.5 },
              label: { formatter: "1.00 TiB Single-Node RAM Wall (M ≥ 22)", color: "#f4ae42", fontSize: 10 },
              data: [{ yAxis: 0 }]
            }
          },
          {
            name: "Ancilla-Complete Cholesky DF-QPE Logical Qubits (#L)",
            type: "bar",
            yAxisIndex: 1,
            barWidth: "34%",
            data: dfRows.map(r => r.logical_qubits),
            itemStyle: { color: "rgba(56, 214, 196, 0.72)", borderColor: "#38d6c4", borderWidth: 1.5, borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", formatter: "{c}L", color: "#38d6c4", fontSize: 10.5, fontFamily: "JetBrains Mono, monospace" }
          }
        ]
      });
      charts.push(cM);
    }

    // Chart 4c (Full-Width): Gate 1 Clinical Quantum Wedge — PDB 5TE8 def2-SVP Barriers & Live ChEMBL340 + AG2 PBPK AUCR
    const elGate1 = document.getElementById("echart-gate1-cyp3a4");
    if (elGate1 && PORTAL_DATA.gate1_cyp3a4) {
      const cG1 = window.echarts.init(elGate1);
      const hatRows = PORTAL_DATA.gate1_cyp3a4.hat_barriers;
      const ddiRows = PORTAL_DATA.gate1_cyp3a4.pbpk_ddis;
      cG1.setOption({
        tooltip: {
          trigger: "axis",
          backgroundColor: "rgba(11, 21, 23, 0.96)",
          borderColor: "rgba(56, 214, 196, 0.45)",
          textStyle: { color: "#eef7f5", fontSize: 12 }
        },
        legend: [
          {
            data: ["Doublet S=1/2 ΔE‡ (kcal/mol)", "Quartet S=3/2 ΔE‡ (kcal/mol)"],
            textStyle: { color: "#eef7f5", fontSize: 10.5 },
            left: "5%",
            top: 6
          },
          {
            data: ["ChEMBL340 PBPK AUCR (WT)", "AG2 CYP3A4*22 Exposure", "Published Clinical Midpoint"],
            textStyle: { color: "#eef7f5", fontSize: 10.5 },
            right: "3%",
            top: 6
          }
        ],
        grid: [
          { left: 54, width: "41%", top: 64, bottom: 54 },
          { right: 28, width: "41%", top: 64, bottom: 54 }
        ],
        xAxis: [
          {
            gridIndex: 0,
            type: "category",
            data: ["BS-PBE\n(GGA)", "BS-BLYP\n(GGA)", "BS-B3LYP\n(Hybrid)", "BS-PBE0\n(Hybrid)", "SA-CASSCF\n(9e,9o)", "SC-NEVPT2\n(def2-SVP)"],
            ...baseAxis,
            axisLabel: { color: "#bfece6", fontSize: 9.2, interval: 0, lineHeight: 12 }
          },
          {
            gridIndex: 1,
            type: "category",
            data: ddiRows.map(d => d.label),
            ...baseAxis,
            axisLabel: { color: "#bfece6", fontSize: 9.2, interval: 0, lineHeight: 12 }
          }
        ],
        yAxis: [
          {
            gridIndex: 0,
            type: "value",
            min: 0,
            max: 52,
            ...baseAxis,
            name: "PDB 5TE8 ΔE‡ (kcal/mol)",
            nameTextStyle: { color: "#a78bfa", fontSize: 10.5 }
          },
          {
            gridIndex: 1,
            type: "log",
            logBase: 10,
            min: 1,
            max: 30,
            ...baseAxis,
            name: "Clinical Fold Exposure (AUCR)",
            nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
          }
        ],
        series: [
          {
            name: "Doublet S=1/2 ΔE‡ (kcal/mol)",
            type: "bar",
            xAxisIndex: 0,
            yAxisIndex: 0,
            barGap: "10%",
            data: hatRows.map(r => r.barrier_doublet_kcal_mol),
            itemStyle: { color: "#a78bfa", borderRadius: [3, 3, 0, 0] },
            label: { show: true, position: "top", color: "#c4b5fd", fontSize: 9.2 }
          },
          {
            name: "Quartet S=3/2 ΔE‡ (kcal/mol)",
            type: "bar",
            xAxisIndex: 0,
            yAxisIndex: 0,
            data: hatRows.map(r => r.barrier_quartet_kcal_mol),
            itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
            label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.2 }
          },
          {
            name: "ChEMBL340 PBPK AUCR (WT)",
            type: "bar",
            xAxisIndex: 1,
            yAxisIndex: 1,
            barGap: "10%",
            data: ddiRows.map(d => d.aucr_wt),
            itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] }
          },
          {
            name: "AG2 CYP3A4*22 Exposure",
            type: "bar",
            xAxisIndex: 1,
            yAxisIndex: 1,
            data: ddiRows.map(d => d.aucr_star22),
            itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] }
          },
          {
            name: "Published Clinical Midpoint",
            type: "bar",
            xAxisIndex: 1,
            yAxisIndex: 1,
            data: ddiRows.map(d => d.clin_mid),
            itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] }
          }
        ]
      });
      charts.push(cG1);
    }

    // Chart 4d (Full-Width): OpenCYP-FTQC v1.0 Multi-Isoform Protein QM/MM Barriers, Procrustes Δ-DF & 12-Regimen ChEMBL_37 PBPK
    const elOpenCyp = document.getElementById("echart-opencyp");
    if (elOpenCyp && PORTAL_DATA.opencyp_ftqc) {
      const cOC = window.echarts.init(elOpenCyp);
      const isoRows = PORTAL_DATA.opencyp_ftqc.isoforms;
      const regRows = PORTAL_DATA.opencyp_ftqc.regimens_12;
      const shortReg = r => {
        const parts = r.regimen_pair.split("+").map(s => s.trim().slice(0, 5));
        return `${r.isoform.replace("CYP", "")}: ${parts[0]}+${parts[1]}`;
      };
      cOC.setOption({
        tooltip: {
          trigger: "axis",
          backgroundColor: "rgba(11, 21, 23, 0.96)",
          borderColor: "rgba(56, 214, 196, 0.45)",
          textStyle: { color: "#eef7f5", fontSize: 12 }
        },
        legend: [
          {
            data: ["Vacuum SC-NEVPT2 (kcal/mol)", "Protein QM/MM SC-NEVPT2 (kcal/mol)", "QM/MM DFT Spread (kcal/mol)"],
            textStyle: { color: "#eef7f5", fontSize: 10 },
            left: "3%",
            top: 6
          },
          {
            data: ["ChEMBL_37 PBPK AUCR (WT)", "CPIC / AG2 Variant Carrier AUCR"],
            textStyle: { color: "#eef7f5", fontSize: 10 },
            right: "3%",
            top: 6
          }
        ],
        grid: [
          { left: 54, width: "37%", top: 66, bottom: 64 },
          { right: 26, width: "47%", top: 66, bottom: 68 }
        ],
        xAxis: [
          {
            gridIndex: 0,
            type: "category",
            data: isoRows.map(r => `${r.isoform} (${r.pdb_id})\nΔ-DF ${r.compression_x}× · E∥ +${r.e_parallel_mv_cm}`),
            ...baseAxis,
            axisLabel: { color: "#bfece6", fontSize: 9.2, interval: 0, lineHeight: 12.5 }
          },
          {
            gridIndex: 1,
            type: "category",
            data: regRows.map(shortReg),
            ...baseAxis,
            axisLabel: { color: "#bfece6", fontSize: 8.8, interval: 0, rotate: 28 }
          }
        ],
        yAxis: [
          {
            gridIndex: 0,
            type: "value",
            min: 0,
            max: 62,
            ...baseAxis,
            name: "Barrier / Spread (kcal/mol)",
            nameTextStyle: { color: "#a78bfa", fontSize: 10.5 }
          },
          {
            gridIndex: 1,
            type: "log",
            logBase: 10,
            min: 1,
            max: 25,
            ...baseAxis,
            name: "12-Regimen Fold Exposure (AUCR)",
            nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
          }
        ],
        series: [
          {
            name: "Vacuum SC-NEVPT2 (kcal/mol)",
            type: "bar",
            xAxisIndex: 0,
            yAxisIndex: 0,
            barGap: "10%",
            data: isoRows.map(r => r.vac_kcal),
            itemStyle: { color: "#60a5fa", borderRadius: [3, 3, 0, 0] },
            label: { show: true, position: "top", color: "#93c5fd", fontSize: 9 }
          },
          {
            name: "Protein QM/MM SC-NEVPT2 (kcal/mol)",
            type: "bar",
            xAxisIndex: 0,
            yAxisIndex: 0,
            data: isoRows.map(r => r.qmmm_kcal),
            itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
            label: { show: true, position: "top", color: "#38d6c4", fontSize: 9 }
          },
          {
            name: "QM/MM DFT Spread (kcal/mol)",
            type: "bar",
            xAxisIndex: 0,
            yAxisIndex: 0,
            data: isoRows.map(r => r.dft_spread_kcal),
            itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
            label: { show: true, position: "top", color: "#f06a3b", fontSize: 9 }
          },
          {
            name: "ChEMBL_37 PBPK AUCR (WT)",
            type: "bar",
            xAxisIndex: 1,
            yAxisIndex: 1,
            barGap: "10%",
            data: regRows.map(r => r.aucr_wt_predicted),
            itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] }
          },
          {
            name: "CPIC / AG2 Variant Carrier AUCR",
            type: "bar",
            xAxisIndex: 1,
            yAxisIndex: 1,
            data: regRows.map(r => r.aucr_variant_vs_wt_baseline),
            itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] }
          }
        ]
      });
      charts.push(cOC);
    }

    // Chart 5 (Full-Width): TypeSafe Jev 1.14 Multi-Method Health AI Audit across CUJ-1..4
    const elG = document.getElementById("echart-governance");
    if (elG && PORTAL_DATA.jev_cujs) {
      const c5 = window.echarts.init(elG);
      const cujs = PORTAL_DATA.jev_cujs;
      c5.setOption({
        tooltip: darkTooltip,
        legend: {
          data: [
            "Safety (/5 · DCB0129/0160)",
            "NHS Usefulness (/5 · CUJ-1 Peak 4.32)",
            "Empirical Accuracy (/5 · Calibrated Skepticism)",
            "Autonomous Live Deployment Prob (0.00)"
          ],
          textStyle: { color: "#eef7f5", fontSize: 11 },
          top: 6
        },
        grid: { left: 48, right: 24, top: 56, bottom: 40 },
        xAxis: {
          type: "category",
          data: cujs.map(c => c.short_label),
          ...baseAxis,
          axisLabel: { color: "#bfece6", fontSize: 10.8 }
        },
        yAxis: {
          type: "value",
          min: 0,
          max: 5.0,
          ...baseAxis,
          name: "Score (/5)",
          nameTextStyle: { color: "#9eb7b4", fontSize: 11 }
        },
        series: [
          {
            name: "Safety (/5 · DCB0129/0160)",
            type: "bar",
            barGap: "14%",
            data: cujs.map(c => c.safety),
            itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#38d6c4", fontSize: 10.5 }
          },
          {
            name: "NHS Usefulness (/5 · CUJ-1 Peak 4.32)",
            type: "bar",
            data: cujs.map(c => c.usefulness),
            itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#f4ae42", fontSize: 10.5 }
          },
          {
            name: "Empirical Accuracy (/5 · Calibrated Skepticism)",
            type: "bar",
            data: cujs.map(c => c.accuracy),
            itemStyle: { color: "#a78bfa", borderRadius: [4, 4, 0, 0] },
            label: { show: true, position: "top", color: "#c4b5fd", fontSize: 10.5 }
          },
          {
            name: "Autonomous Live Deployment Prob (0.00)",
            type: "line",
            symbolSize: 8,
            data: cujs.map(c => c.auto_prob),
            itemStyle: { color: "#f06a3b" },
            lineStyle: { width: 2.5, type: "dashed" }
          }
        ]
      });
      charts.push(c5);
    }

    // Chart 6 (Full-Width · Fig. 9): 10-LTC Clinical Quantum Advantage Portfolio (Sub-Panel Switcher)
    const elCqa = document.getElementById("echart-ten-ltc-cqa");
    if (elCqa && PORTAL_DATA.ten_ltc_cqa) {
      const cCqa = window.echarts.init(elCqa);
      const allCohorts = PORTAL_DATA.ten_ltc_cqa.cohorts;
      function renderCqaTab(mode) {
        if (mode === "pbpk") {
          const ftqcCohorts = allCohorts.filter(c => c.aucr_wt !== null);
          cCqa.setOption({
            tooltip: darkTooltip,
            legend: {
              data: ["Wild-Type CYP450 DDI AUCR", "Variant Allele (*22 / *4/*10 / *2/*3) AUCR"],
              textStyle: { color: "#eef7f5", fontSize: 11 },
              top: 6
            },
            grid: { left: 56, right: 30, top: 54, bottom: 52 },
            xAxis: {
              type: "category",
              data: ftqcCohorts.map(c => c.short_label.replace(" (", "\n(")),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 10, interval: 0, lineHeight: 13 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 16,
              ...baseAxis,
              name: "Rowland–Matin Fold Exposure (AUCR)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Wild-Type CYP450 DDI AUCR",
                type: "bar",
                barGap: "12%",
                barWidth: "28%",
                data: ftqcCohorts.map(c => c.aucr_wt),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#38d6c4", fontSize: 10 },
                markLine: {
                  silent: true,
                  data: [
                    { yAxis: 2.0, lineStyle: { color: "#f4ae42", type: "dashed", width: 1.4 }, label: { formatter: "FDA Moderate (2.0×)", color: "#f4ae42", fontSize: 9.5 } },
                    { yAxis: 5.0, lineStyle: { color: "#f06a3b", type: "dashed", width: 1.6 }, label: { formatter: "FDA Strong / Contraindicated (5.0×)", color: "#f06a3b", fontSize: 9.5 } }
                  ]
                }
              },
              {
                name: "Variant Allele (*22 / *4/*10 / *2/*3) AUCR",
                type: "bar",
                barWidth: "28%",
                data: ftqcCohorts.map(c => c.aucr_variant),
                itemStyle: { color: "#a78bfa", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#c4b5fd", fontSize: 10 }
              }
            ]
          }, true);
        } else {
          const rev = [...allCohorts].reverse();
          cCqa.setOption({
            tooltip: {
              ...darkTooltip,
              formatter: params => {
                const p = Array.isArray(params) ? params[0] : params;
                const row = rev[p.dataIndex];
                return `<strong>${row.condition_name}</strong><br/>` +
                  `Jev 1.14 Tier: <code style="color:#38d6c4">${row.cqa_tier}</code><br/>` +
                  `Logical Qubits: <strong>${row.logical_qubits}L</strong> (${row.era} · PDB ${row.pdb_id})`;
              }
            },
            grid: { left: 175, right: 65, top: 28, bottom: 42 },
            xAxis: {
              type: "value",
              min: 0,
              max: 165,
              ...baseAxis,
              name: "Active Fault-Tolerant Logical Qubits Required (#L)",
              nameLocation: "middle",
              nameGap: 28,
              nameTextStyle: { color: "#bfece6", fontSize: 11 }
            },
            yAxis: {
              type: "category",
              data: rev.map(c => c.short_label),
              ...baseAxis,
              axisLabel: { color: "#eef7f5", fontSize: 10.2 }
            },
            series: [
              {
                name: "Logical Qubits (#L)",
                type: "bar",
                barWidth: "56%",
                data: rev.map(c => ({
                  value: c.logical_qubits,
                  itemStyle: {
                    color: c.logical_qubits >= 100 ? "#a78bfa" : (c.logical_qubits >= 70 ? "#38d6c4" : "rgba(244,174,66,0.45)"),
                    borderRadius: [0, 4, 4, 0]
                  }
                })),
                label: {
                  show: true,
                  position: "right",
                  formatter: p => {
                    const row = rev[p.dataIndex];
                    if (row.logical_qubits === 0) {
                      if (row.ltc_id.includes("CYP_ASTHMA")) return "0L · Tier-0 999 Bypass";
                      if (row.ltc_id.includes("T2D")) return "0L · Tier-1 SMR Abstain";
                      if (row.ltc_id.includes("HYPERTENSION")) return "0L · Exact RCCSD(T) (0.006 mHa)";
                      return "0L · Exact HiGHS MILP (<25 ms)";
                    }
                    return `${row.logical_qubits}L (${row.era.replace("_", " ")})`;
                  },
                  color: "#bfece6",
                  fontSize: 9.8,
                  fontFamily: "JetBrains Mono, monospace"
                },
                markLine: {
                  silent: true,
                  data: [
                    { xAxis: 75, lineStyle: { color: "#38d6c4", type: "dashed", width: 1.4 }, label: { formatter: "Era III (75L)", color: "#38d6c4", fontSize: 9.5 } },
                    { xAxis: 137, lineStyle: { color: "#a78bfa", type: "dashed", width: 1.4 }, label: { formatter: "Era IV (137–141L)", color: "#c4b5fd", fontSize: 9.5 } }
                  ]
                }
              }
            ]
          }, true);
        }
      }
      renderCqaTab("routing");
      document.querySelectorAll("[data-cqa-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-cqa-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderCqaTab(btn.dataset.cqaTab);
        });
      });
      charts.push(cCqa);
    }

    // Chart 7 (Full-Width · Fig. 10): OpenCYP-FTQC v1.1 Empirical THC & Frozen-Core Crossover (Sub-Panel Switcher)
    const elOc11 = document.getElementById("echart-opencyp-v1-1");
    if (elOc11 && PORTAL_DATA.opencyp_v1_1) {
      const cOc11 = window.echarts.init(elOc11);
      const d11 = PORTAL_DATA.opencyp_v1_1;
      function renderOc11Tab(mode) {
        if (mode === "scaling") {
          const sRows = d11.frozen_core_scaling;
          cOc11.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Cholesky DF-QPE Toffolis",
                "Empirical Non-Orthogonal THC-QPE Toffolis",
                "Paired Cayley SO(M) Δ-THC-QPE Toffolis"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.8 },
              top: 6
            },
            grid: { left: 64, right: 32, top: 56, bottom: 48 },
            xAxis: {
              type: "category",
              data: sRows.map(r => `M=${r.M}o\n(${r.logical_qubits_delta_thc}L · ${r.delta_thc_speedup}×)`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.8, interval: 0, lineHeight: 13 }
            },
            yAxis: {
              type: "log",
              logBase: 10,
              min: 5e5,
              max: 2e10,
              ...baseAxis,
              name: "Total QPE Toffoli Gates (ε = 1.0 mHa, log₁₀)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Cholesky DF-QPE Toffolis",
                type: "line",
                symbolSize: 8,
                data: sRows.map(r => r.toffoli_df),
                itemStyle: { color: "#60a5fa" },
                lineStyle: { width: 2.8 }
              },
              {
                name: "Empirical Non-Orthogonal THC-QPE Toffolis",
                type: "line",
                symbolSize: 7,
                data: sRows.map(r => r.toffoli_thc),
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 2.5, type: "dashed" }
              },
              {
                name: "Paired Cayley SO(M) Δ-THC-QPE Toffolis",
                type: "line",
                symbolSize: 9,
                data: sRows.map(r => r.toffoli_delta_thc),
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 3.2 },
                label: {
                  show: true,
                  position: "bottom",
                  formatter: p => `${sRows[p.dataIndex].delta_thc_speedup}×`,
                  color: "#38d6c4",
                  fontSize: 9.5,
                  fontFamily: "JetBrains Mono, monospace"
                }
              }
            ]
          }, true);
        } else {
          const rows = d11.six_ltcs;
          cOc11.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Cholesky DF (λ_DF Ha)",
                "Empirical Unit-Leaf THC (λ_THC Ha)",
                "SO(M) Δ-DF (Ha)",
                "Cayley SO(M) Δ-THC (Ha)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.5 },
              top: 6
            },
            grid: { left: 54, right: 24, top: 56, bottom: 52 },
            xAxis: {
              type: "category",
              data: rows.map(r => r.short_label + (r.delta_thc_compression_x ? `\n(${r.delta_thc_compression_x}× Δ-THC)` : "\n(Singlet MIC S=0)")),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.6, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 30,
              ...baseAxis,
              name: "Block-Encoding 1-Norm λ (Hartree)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              { name: "Cholesky DF (λ_DF Ha)", type: "bar", barGap: "8%", data: rows.map(r => r.lambda_df_ha), itemStyle: { color: "#60a5fa", borderRadius: [3, 3, 0, 0] } },
              { name: "Empirical Unit-Leaf THC (λ_THC Ha)", type: "bar", data: rows.map(r => r.lambda_thc_pauli_ha), itemStyle: { color: "#38bdf8", borderRadius: [3, 3, 0, 0] } },
              { name: "SO(M) Δ-DF (Ha)", type: "bar", data: rows.map(r => r.lambda_delta_df_ha), itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] } },
              {
                name: "Cayley SO(M) Δ-THC (Ha)",
                type: "bar",
                data: rows.map(r => r.lambda_delta_thc_ha),
                itemStyle: { color: "#38d6c4", borderRadius: [3, 3, 0, 0] },
                label: {
                  show: true,
                  position: "top",
                  formatter: p => (p.value != null ? `${p.value} Ha` : ""),
                  color: "#38d6c4",
                  fontSize: 9
                }
              }
            ]
          }, true);
        }
      }
      renderOc11Tab("norms");
      document.querySelectorAll("[data-oc11-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-oc11-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderOc11Tab(btn.dataset.oc11Tab);
        });
      });
      charts.push(cOc11);
    }

    // Chart 8 (Full-Width · Fig. 12): Clinical Quantum World Model CQWM v0.1 & v0.2 (4-Tab Switcher)
    const elCqwm = document.getElementById("echart-cqwm");
    if (elCqwm && PORTAL_DATA.cqwm_world_model) {
      const cCqwm = window.echarts.init(elCqwm);
      const wm = PORTAL_DATA.cqwm_world_model;
      function renderCqwmTab(mode) {
        if (mode === "enzyme") {
          const ep = wm.copd_enzyme_pool;
          cCqwm.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Single-Ref RCCSD(T) (+7.15 mHa · False Negative)",
                "Exact CASCI/FCI (S=0)",
                "OpenCYP-FTQC v1.1 THC (+0.56 mHa)",
                "BS-DFT Low Barrier",
                "BS-DFT High Barrier"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.2 },
              top: 4
            },
            grid: { left: 56, right: 26, top: 60, bottom: 44 },
            xAxis: {
              type: "category",
              data: ep.time_days.map(d => `d${d}`),
              ...baseAxis,
              name: "World-Model Horizon (Days)",
              nameLocation: "middle",
              nameGap: 28,
              nameTextStyle: { color: "#bfece6", fontSize: 10.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 105,
              ...baseAxis,
              name: "Active Hepatic CYP3A4 (% Baseline)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Single-Ref RCCSD(T) (+7.15 mHa · False Negative)",
                type: "line",
                showSymbol: false,
                data: ep.rccsdt_pct,
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 2.8, type: "dashed" }
              },
              {
                name: "Exact CASCI/FCI (S=0)",
                type: "line",
                showSymbol: false,
                data: ep.fci_pct,
                itemStyle: { color: "#eef7f5" },
                lineStyle: { width: 3.2 }
              },
              {
                name: "OpenCYP-FTQC v1.1 THC (+0.56 mHa)",
                type: "line",
                showSymbol: false,
                data: ep.thc_pct,
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 2.8 },
                markLine: {
                  silent: true,
                  data: [
                    { xAxis: "d5", lineStyle: { color: "#f06a3b", type: "dotted", width: 1.5 }, label: { formatter: "Day 5 Plasma Washout (8.7% Active)", color: "#f06a3b", fontSize: 9.5 } },
                    { xAxis: "d8", lineStyle: { color: "#38d6c4", type: "dotted", width: 1.5 }, label: { formatter: "Day 8 Safe Resynthesis Hold", color: "#38d6c4", fontSize: 9.5 } }
                  ]
                }
              },
              {
                name: "BS-DFT Low Barrier",
                type: "line",
                showSymbol: false,
                data: ep.dft_low_pct,
                itemStyle: { color: "#a78bfa" },
                lineStyle: { width: 1.5, type: "dotted" }
              },
              {
                name: "BS-DFT High Barrier",
                type: "line",
                showSymbol: false,
                data: ep.dft_high_pct,
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 1.5, type: "dotted" }
              }
            ]
          }, true);
        } else if (mode === "helios") {
          const hj = wm.comb_v0_2_helios.jobs;
          cCqwm.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Multi-Organ Adverse P(adv) (%)",
                "Hepatic Toxicity P(s₁=1) (%)",
                "Persistent Bath Inactivated P(m₀=1) (%)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.8 },
              top: 6
            },
            grid: { left: 56, right: 28, top: 56, bottom: 54 },
            xAxis: {
              type: "category",
              data: hj.map(j => `${j.label}\n(6q Fid = ${j.fidelity_6q})`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 10, interval: 0, lineHeight: 13.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 105,
              ...baseAxis,
              name: "Live Helios-1E-lite Measured Probability (%)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Multi-Organ Adverse P(adv) (%)",
                type: "bar",
                barGap: "12%",
                barWidth: "22%",
                data: hj.map(j => j.p_adv_pct),
                itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}%", color: "#ff9a76", fontSize: 10.5, fontFamily: "JetBrains Mono, monospace" }
              },
              {
                name: "Hepatic Toxicity P(s₁=1) (%)",
                type: "bar",
                barWidth: "22%",
                data: hj.map(j => j.p_hep_pct),
                itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}%", color: "#f4ae42", fontSize: 10, fontFamily: "JetBrains Mono, monospace" }
              },
              {
                name: "Persistent Bath Inactivated P(m₀=1) (%)",
                type: "bar",
                barWidth: "22%",
                data: hj.map(j => j.p_bath_m0_pct),
                itemStyle: { color: "#a78bfa", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}%", color: "#c4b5fd", fontSize: 10, fontFamily: "JetBrains Mono, monospace" }
              }
            ]
          }, true);
        } else if (mode === "vignettes") {
          const vs = wm.ftqc_vignettes;
          cCqwm.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "π_A Unmodified Co-Rx (Unsafe)",
                "π_B Naive Day-5 Washout Restart (Memory Trap)",
                "CQWM Selected Resynthesis Hold / Switch (Safe ≤2.0×)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.6 },
              top: 6
            },
            grid: { left: 56, right: 28, top: 56, bottom: 50 },
            xAxis: {
              type: "category",
              data: vs.map(v => v.id),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 10.4, interval: 0, lineHeight: 13.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 12,
              ...baseAxis,
              name: "Peak Victim Drug Exposure (AUCR)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "π_A Unmodified Co-Rx (Unsafe)",
                type: "bar",
                barGap: "12%",
                barWidth: "22%",
                data: vs.map(v => v.unmodified_aucr),
                itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#ff9a76", fontSize: 10.5 },
                markLine: {
                  silent: true,
                  data: [{ yAxis: 2.0, lineStyle: { color: "#38d6c4", type: "dashed", width: 1.5 }, label: { formatter: "2.0× Safety Ceiling", color: "#38d6c4", fontSize: 9.8 } }]
                }
              },
              {
                name: "π_B Naive Day-5 Washout Restart (Memory Trap)",
                type: "bar",
                barWidth: "22%",
                data: vs.map(v => v.naive_washout_aucr),
                itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#f4ae42", fontSize: 10.5 }
              },
              {
                name: "CQWM Selected Resynthesis Hold / Switch (Safe ≤2.0×)",
                type: "bar",
                barWidth: "22%",
                data: vs.map(v => v.safe_hold_aucr),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#38d6c4", fontSize: 10.5 }
              }
            ]
          }, true);
        } else {
          const cf = wm.copd_counterfactual_aucr;
          cCqwm.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "π_A Unmodified Co-Rx (Peak 10.06×)",
                "π_B Naive Day-5 Restart (Peak 5.96× Enzyme-Memory Spike)",
                "π_C Day-8 Resynthesis Hold + Step (Peak 1.05×)",
                "π_D Azithromycin Non-MBI Switch (Peak 1.00×)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.3 },
              top: 4
            },
            grid: { left: 56, right: 26, top: 60, bottom: 44 },
            xAxis: {
              type: "category",
              data: cf.days.map(d => `Day ${d}`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 10 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 11.5,
              ...baseAxis,
              name: "24h Rolling Simvastatin Exposure (AUCR)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "π_A Unmodified Co-Rx (Peak 10.06×)",
                type: "line",
                symbolSize: 7,
                data: cf.pi_A_unmodified,
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 3 },
                markLine: {
                  silent: true,
                  data: [{ yAxis: 2.0, lineStyle: { color: "#ff4f5e", type: "dashed", width: 1.5 }, label: { formatter: "MHRA / FDA Clinical Safety Ceiling (2.0× AUCR)", color: "#ff9a76", fontSize: 9.8 } }]
                }
              },
              {
                name: "π_B Naive Day-5 Restart (Peak 5.96× Enzyme-Memory Spike)",
                type: "line",
                symbolSize: 8,
                data: cf.pi_B_day5_restart,
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 3, type: "dashed" },
                markPoint: {
                  data: [{ coord: ["Day 6", 5.96], value: "5.96× Memory Spike", itemStyle: { color: "#f4ae42" }, label: { color: "#081012", fontWeight: 700, fontSize: 9 } }],
                  symbolSize: 52
                }
              },
              {
                name: "π_C Day-8 Resynthesis Hold + Step (Peak 1.05×)",
                type: "line",
                symbolSize: 7,
                data: cf.pi_C_day8_hold,
                itemStyle: { color: "#38bdf8" },
                lineStyle: { width: 2.8 }
              },
              {
                name: "π_D Azithromycin Non-MBI Switch (Peak 1.00×)",
                type: "line",
                symbolSize: 6,
                data: cf.pi_D_azithro_switch,
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 2.6 }
              }
            ]
          }, true);
        }
      }
      renderCqwmTab("aucr");
      document.querySelectorAll("[data-cqwm-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-cqwm-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderCqwmTab(btn.dataset.cqwmTab);
        });
      });
      charts.push(cCqwm);
    }

    // Chart 9 (Full-Width · Fig. 13): External Human Washout (PMID 38393578), Live openFDA FAERS & OpenCYP-FTQC v1.2 Entanglement
    const elExt12 = document.getElementById("echart-ext-v1-2");
    if (elExt12 && PORTAL_DATA.ext_validation_v1_2) {
      const cExt12 = window.echarts.init(elExt12);
      const ext = PORTAL_DATA.ext_validation_v1_2;
      function renderExt12Tab(mode) {
        if (mode === "faers") {
          const fRows = [...ext.faers.rows].reverse();
          cExt12.setOption({
            tooltip: {
              ...darkTooltip,
              formatter: params => {
                const p = Array.isArray(params) ? params[0] : params;
                const r = fRows[p.dataIndex];
                const h2h = r.h2h_ror ? `<br/>Active-Comparator Head-to-Head ROR: <strong style="color:#f4ae42">${r.h2h_ror}×</strong>` : "";
                return `<strong>${r.label}</strong><br/>` +
                  `FAERS ROR: <strong style="color:#38d6c4">${r.ror}×</strong> (95% CI: ${r.ci_low}–${r.ci_high})<br/>` +
                  `Exposed Events: <code>${r.events} / ${r.total}</code> (${r.rate_pct}%)${h2h}`;
              }
            },
            grid: { left: 162, right: 64, top: 28, bottom: 44 },
            xAxis: {
              type: "log",
              logBase: 10,
              min: 0.3,
              max: 220,
              ...baseAxis,
              name: `Live openFDA FAERS Reporting Odds Ratio (ROR · ${ext.faers.total_reports.toLocaleString()} Reports)`,
              nameLocation: "middle",
              nameGap: 28,
              nameTextStyle: { color: "#bfece6", fontSize: 10.5 }
            },
            yAxis: {
              type: "category",
              data: fRows.map(r => r.short_label.replace("\n", " · ")),
              ...baseAxis,
              axisLabel: { color: "#eef7f5", fontSize: 9.8 }
            },
            series: [
              {
                name: "FAERS ROR",
                type: "bar",
                barWidth: "56%",
                data: fRows.map(r => ({
                  value: r.ror,
                  itemStyle: {
                    color: r.ror >= 50 ? "#f06a3b" : (r.ror >= 12 ? "#f4ae42" : (r.ror <= 1.2 ? "#38bdf8" : "#38d6c4")),
                    borderRadius: [0, 4, 4, 0]
                  }
                })),
                label: {
                  show: true,
                  position: "right",
                  formatter: p => {
                    const r = fRows[p.dataIndex];
                    return `${r.ror}× (${r.events}/${r.total})`;
                  },
                  color: "#bfece6",
                  fontSize: 9.6,
                  fontFamily: "JetBrains Mono, monospace"
                },
                markLine: {
                  silent: true,
                  data: [
                    { xAxis: 1.0, lineStyle: { color: "#9eb7b4", type: "dashed", width: 1.4 }, label: { formatter: "Null (ROR=1.0×)", color: "#9eb7b4", fontSize: 9.5 } }
                  ]
                }
              }
            ]
          }, true);
        } else if (mode === "entanglement") {
          const sys = ext.entanglement.systems;
          cExt12.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Total Single-Orbital Entropy ∑ sₚ⁽¹⁾ (nats)",
                "Pairwise Mutual Information ∑_{p<q} I_{pq} (nats)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.8 },
              top: 6
            },
            grid: { left: 56, right: 28, top: 56, bottom: 54 },
            xAxis: {
              type: "category",
              data: sys.map(s => s.short_label),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.4, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 11.5,
              ...baseAxis,
              name: "Exact Active-Space Entanglement (nats)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Total Single-Orbital Entropy ∑ sₚ⁽¹⁾ (nats)",
                type: "bar",
                barGap: "12%",
                barWidth: "28%",
                data: sys.map(s => s.total_s1_nats),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.4, formatter: "{c}" }
              },
              {
                name: "Pairwise Mutual Information ∑_{p<q} I_{pq} (nats)",
                type: "bar",
                barWidth: "28%",
                data: sys.map(s => s.sum_i_pq_nats),
                itemStyle: { color: "#a78bfa", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#c4b5fd", fontSize: 9.4, formatter: "{c}" }
              }
            ]
          }, true);
        } else if (mode === "dmrg") {
          const sys = ext.entanglement.systems;
          cExt12.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Fiedler 1D MPS χ (w_disc ≤ 10⁻⁴)",
                "Fiedler 1D MPS χ (w_disc ≤ 10⁻⁵)",
                "Fiedler 1D MPS χ (w_disc ≤ 10⁻⁶)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.8 },
              top: 6
            },
            grid: { left: 58, right: 28, top: 56, bottom: 54 },
            xAxis: {
              type: "category",
              data: sys.map(s => `${s.short_label}\n(${s.fci_dets.toLocaleString()} dets)`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.0, interval: 0, lineHeight: 12 }
            },
            yAxis: {
              type: "log",
              logBase: 10,
              min: 5,
              max: 1500,
              ...baseAxis,
              name: "Spectral Fiedler 1D Central-Cut Bond Dimension χ",
              nameTextStyle: { color: "#f4ae42", fontSize: 10.5 }
            },
            series: [
              {
                name: "Fiedler 1D MPS χ (w_disc ≤ 10⁻⁴)",
                type: "bar",
                barGap: "10%",
                data: sys.map(s => s.fiedler_chi_1e_4),
                itemStyle: { color: "#60a5fa", borderRadius: [3, 3, 0, 0] }
              },
              {
                name: "Fiedler 1D MPS χ (w_disc ≤ 10⁻⁵)",
                type: "bar",
                data: sys.map(s => s.fiedler_chi_1e_5),
                itemStyle: { color: "#f4ae42", borderRadius: [3, 3, 0, 0] }
              },
              {
                name: "Fiedler 1D MPS χ (w_disc ≤ 10⁻⁶)",
                type: "bar",
                data: sys.map(s => s.fiedler_chi_1e_6),
                itemStyle: { color: "#f06a3b", borderRadius: [3, 3, 0, 0] },
                label: { show: true, position: "top", color: "#ff9a76", fontSize: 9.5, fontFamily: "JetBrains Mono, monospace" }
              }
            ]
          }, true);
        } else {
          const vs = ext.washout.visits;
          cExt12.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Human Trial Observed GMR (PMID 38393578, N=8)",
                "Zero-Refit CQWM Δ-THC (GMFE = 1.434)",
                "Zero-Refit CQWM Exact FCI",
                "Memoryless Markovian Plasma-PK Twin",
                "Single-Reference RCCSD(T) (GMFE = 8.881)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.1 },
              top: 4
            },
            grid: { left: 56, right: 28, top: 62, bottom: 48 },
            xAxis: {
              type: "category",
              data: vs.map(v => v.study_day === 7 ? "Day 7 (+48h)\n<LLOQ Trap" : (v.study_day >= 9 ? `Day ${v.study_day} (+${(v.study_day - 5) * 24}h)` : `Day ${v.study_day}`)),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.6, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 18,
              ...baseAxis,
              name: "Oral Midazolam Fold Exposure (AUCR)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Human Trial Observed GMR (PMID 38393578, N=8)",
                type: "bar",
                barWidth: "30%",
                data: vs.map(v => v.human_observed_gmr_aucr),
                itemStyle: { color: "rgba(238, 247, 245, 0.25)", borderColor: "#eef7f5", borderWidth: 1.5, borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#eef7f5", fontSize: 9.5 }
              },
              {
                name: "Zero-Refit CQWM Δ-THC (GMFE = 1.434)",
                type: "line",
                symbolSize: 8,
                data: vs.map(v => v.pred_cqwm_delta_thc),
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 3.2 }
              },
              {
                name: "Zero-Refit CQWM Exact FCI",
                type: "line",
                symbolSize: 6,
                data: vs.map(v => v.pred_exact_fci),
                itemStyle: { color: "#a78bfa" },
                lineStyle: { width: 2.2, type: "dotted" }
              },
              {
                name: "Memoryless Markovian Plasma-PK Twin",
                type: "line",
                symbolSize: 7,
                data: vs.map(v => v.pred_markovian_plasma_pk),
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 2.5, type: "dashed" }
              },
              {
                name: "Single-Reference RCCSD(T) (GMFE = 8.881)",
                type: "line",
                symbolSize: 6,
                data: vs.map(v => v.pred_classical_rccsdt),
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 2.3, type: "dashed" }
              }
            ]
          }, true);
        }
      }
      renderExt12Tab("washout");
      document.querySelectorAll("[data-ext12-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-ext12-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderExt12Tab(btn.dataset.ext12Tab);
        });
      });
      charts.push(cExt12);
    }

    // Chart 11: CQWM v0.3 Hepatocyte-Depot Washout Closure (N=40) & Live 8-Qubit Helios-1E-lite Quantum Comb
    const elCqwm03 = document.getElementById("echart-cqwm-v0-3");
    if (elCqwm03 && PORTAL_DATA.cqwm_v0_3) {
      const c03 = echarts.init(elCqwm03);
      const v03 = PORTAL_DATA.cqwm_v0_3;

      function renderCqwm03Tab(mode) {
        if (mode === "depot") {
          const dt = v03.depot_trajectory;
          const xDays = dt.time_days.map(d => d.toFixed(2));
          c03.setOption({
            tooltip: { ...darkTooltip, trigger: "axis" },
            legend: {
              data: [
                "Plasma Ritonavir C_p (ng/mL; Day 7 = 1.53 < LLOQ)",
                "Hepatocyte Phospholipid Depot C_dep (nM; Day 7 = 129 nM)",
                "Hepatocyte Unbound C_u,hep (nM; Kp,uu = 1.4, Day 7 = 3.02 nM)",
                "Active Hepatic CYP3A4 (% of Baseline; Day 7 = 11.7%)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.1 },
              top: 4
            },
            grid: { left: 62, right: 64, top: 64, bottom: 48 },
            xAxis: {
              type: "category",
              data: xDays,
              ...baseAxis,
              name: "World-Model Horizon (Days; Oral Ritonavir 100 mg BID Stopped After Day 5)",
              nameLocation: "middle",
              nameGap: 30,
              axisLabel: {
                color: "#bfece6",
                fontSize: 9.5,
                formatter: val => (Math.abs(Number(val) - Math.round(Number(val))) < 0.04 ? `D${Math.round(Number(val))}` : "")
              }
            },
            yAxis: [
              {
                type: "log",
                logBase: 10,
                min: 0.01,
                max: 25000,
                ...baseAxis,
                name: "Plasma (ng/mL) / Hepatocyte (nM, Log)",
                nameTextStyle: { color: "#38d6c4", fontSize: 10.2 }
              },
              {
                type: "value",
                min: 0,
                max: 140,
                ...baseAxis,
                name: "Active Hepatic CYP3A4 (%)",
                nameTextStyle: { color: "#f4ae42", fontSize: 10.2 }
              }
            ],
            series: [
              {
                name: "Plasma Ritonavir C_p (ng/mL; Day 7 = 1.53 < LLOQ)",
                type: "line",
                showSymbol: false,
                data: dt.plasma_ng_ml.map(v => Math.max(0.01, v)),
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 2.0 }
              },
              {
                name: "Hepatocyte Phospholipid Depot C_dep (nM; Day 7 = 129 nM)",
                type: "line",
                showSymbol: false,
                data: dt.c_depot_nm.map(v => Math.max(0.01, v)),
                itemStyle: { color: "#a78bfa" },
                lineStyle: { width: 2.6 }
              },
              {
                name: "Hepatocyte Unbound C_u,hep (nM; Kp,uu = 1.4, Day 7 = 3.02 nM)",
                type: "line",
                showSymbol: false,
                data: dt.cu_hep_nm.map(v => Math.max(0.01, v)),
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 2.7 },
                markLine: {
                  silent: true,
                  data: [
                    {
                      yAxis: dt.cu_hep_50_nm,
                      lineStyle: { color: "#38d6c4", type: "dashed", width: 1.4 },
                      label: { formatter: `C_u,50 = ${dt.cu_hep_50_nm} nM (50% MBI)`, color: "#38d6c4", fontSize: 9.4 }
                    }
                  ]
                }
              },
              {
                name: "Active Hepatic CYP3A4 (% of Baseline; Day 7 = 11.7%)",
                type: "line",
                yAxisIndex: 1,
                showSymbol: false,
                data: dt.cyp3a4_hep_pct,
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 3.0 }
              }
            ]
          }, true);
        } else if (mode === "comb8q") {
          const arms = v03.comb8q.arms;
          c03.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Exact 256×256 Liouvillian Floor P(adverse) (%)",
                "Live Helios-1E-lite 8q ASPS-Clean P(adverse) (%)",
                "Live Helios-1E-lite Hepatic s₁ Dysregulation (%)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.4 },
              top: 6
            },
            grid: { left: 58, right: 28, top: 58, bottom: 56 },
            xAxis: {
              type: "category",
              data: arms.map(a => `${a.label}\n(Job ${a.job_id.slice(0, 8)} · ${a.asps_rate_pct}% ASPS)`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.2, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 105,
              ...baseAxis,
              name: "Multi-Organ / Hepatic Probability (%)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Exact 256×256 Liouvillian Floor P(adverse) (%)",
                type: "bar",
                barGap: "10%",
                barWidth: "22%",
                data: arms.map(a => a.exact_adv_pct),
                itemStyle: { color: "#60a5fa", borderRadius: [4, 4, 0, 0] }
              },
              {
                name: "Live Helios-1E-lite 8q ASPS-Clean P(adverse) (%)",
                type: "bar",
                barWidth: "22%",
                data: arms.map(a => a.emp_adv_pct),
                itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}%", color: "#ff9a76", fontSize: 9.6, fontFamily: "JetBrains Mono, monospace" }
              },
              {
                name: "Live Helios-1E-lite Hepatic s₁ Dysregulation (%)",
                type: "bar",
                barWidth: "22%",
                data: arms.map(a => a.emp_s1_pct),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}%", color: "#38d6c4", fontSize: 9.4, fontFamily: "JetBrains Mono, monospace" }
              }
            ]
          }, true);
        } else if (mode === "scaling") {
          const rows = v03.scaling;
          c03.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Exact System+Bath Liouvillian 16·4^(n_S+n_B) (GiB)",
                "Volume-Law K=8 Process-Tensor MPO (GiB)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.6 },
              top: 6
            },
            grid: { left: 64, right: 32, top: 58, bottom: 54 },
            xAxis: {
              type: "category",
              data: rows.map(r => `n_B = ${r.n_bath_spins}\n(${r.total_comb_qubits_with_asps}q Comb)`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.5, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "log",
              logBase: 10,
              min: 0.0001,
              max: 1e9,
              ...baseAxis,
              name: "Classical Exact State / Tensor Memory (GiB, Log)",
              nameTextStyle: { color: "#f4ae42", fontSize: 10.4 }
            },
            series: [
              {
                name: "Exact System+Bath Liouvillian 16·4^(n_S+n_B) (GiB)",
                type: "line",
                symbolSize: 8,
                data: rows.map(r => r.exact_liouvillian_ram_gib),
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 3.1 },
                markLine: {
                  silent: true,
                  data: [
                    {
                      yAxis: 1024,
                      lineStyle: { color: "#f4ae42", type: "dashed", width: 1.6 },
                      label: { formatter: "1 TiB Supercomputer RAM Wall (Crossed at n_B = 14 / 19q)", color: "#f4ae42", fontSize: 9.6 }
                    }
                  ]
                }
              },
              {
                name: "Volume-Law K=8 Process-Tensor MPO (GiB)",
                type: "line",
                symbolSize: 7,
                data: rows.map(r => r.volume_law_pt_mpo_ram_gib),
                itemStyle: { color: "#a78bfa" },
                lineStyle: { width: 2.5, type: "dashed" }
              }
            ]
          }, true);
        } else {
          const vs = v03.cohort1_visits;
          c03.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Human Observed GMR (PMID 38393578, N=8)",
                "CQWM v0.3 Depot+PXR+Δ-THC (GMFE = 1.236, 7/7 in 2-Fold)",
                "CQWM v0.1 Plasma-Only MBI (GMFE = 1.434, 6/7)",
                "Ablation: No Depot R_dep = 0 (Day 7 = 3.51×)",
                "Memoryless Markovian PK (GMFE = 2.526)",
                "Single-Reference RCCSD(T) (GMFE = 7.623)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 9.8 },
              top: 2
            },
            grid: { left: 56, right: 28, top: 68, bottom: 50 },
            xAxis: {
              type: "category",
              data: vs.map(v => v.day === 7 ? "Day 7 (+48h)\nPlasma <LLOQ" : (v.day === 9 ? "Day 9 (+96h)\nRecovery" : `Day ${v.day}`)),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.5, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 19,
              ...baseAxis,
              name: "Oral Midazolam Fold Exposure (AUCR)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Human Observed GMR (PMID 38393578, N=8)",
                type: "bar",
                barWidth: "28%",
                data: vs.map(v => v.obs),
                itemStyle: { color: "rgba(238, 247, 245, 0.24)", borderColor: "#eef7f5", borderWidth: 1.5, borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", formatter: "{c}×", color: "#eef7f5", fontSize: 9.4 }
              },
              {
                name: "CQWM v0.3 Depot+PXR+Δ-THC (GMFE = 1.236, 7/7 in 2-Fold)",
                type: "line",
                symbolSize: 8,
                data: vs.map(v => v.v0_3),
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 3.4 },
                markLine: {
                  silent: true,
                  data: [
                    { yAxis: 2.0, lineStyle: { color: "#f4ae42", type: "dashed", width: 1.3 }, label: { formatter: "2.0× Clinical Safety Ceiling", color: "#f4ae42", fontSize: 9.2 } }
                  ]
                }
              },
              {
                name: "CQWM v0.1 Plasma-Only MBI (GMFE = 1.434, 6/7)",
                type: "line",
                symbolSize: 6,
                data: vs.map(v => v.v0_1),
                itemStyle: { color: "#60a5fa" },
                lineStyle: { width: 2.1, type: "dashed" }
              },
              {
                name: "Ablation: No Depot R_dep = 0 (Day 7 = 3.51×)",
                type: "line",
                symbolSize: 6,
                data: vs.map(v => v.no_depot),
                itemStyle: { color: "#a78bfa" },
                lineStyle: { width: 2.1, type: "dotted" }
              },
              {
                name: "Memoryless Markovian PK (GMFE = 2.526)",
                type: "line",
                symbolSize: 6,
                data: vs.map(v => v.markov),
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 2.1, type: "dashed" }
              },
              {
                name: "Single-Reference RCCSD(T) (GMFE = 7.623)",
                type: "line",
                symbolSize: 6,
                data: vs.map(v => v.rccsdt),
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 2.1, type: "dashed" }
              }
            ]
          }, true);
        }
      }
      renderCqwm03Tab("washout");
      document.querySelectorAll("[data-cqwm03-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-cqwm03-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderCqwm03Tab(btn.dataset.cqwm03Tab);
        });
      });
      charts.push(c03);
    }

    // Chart 12 (Full-Width · Fig. 15): Clinical SwarmWorld v0.1 Matched-Budget Resilience & Turnover Knockout
    const elCsw = document.getElementById("echart-clinical-swarmworld");
    if (elCsw && PORTAL_DATA.clinical_swarmworld) {
      const cCsw = window.echarts.init(elCsw);
      const csw = PORTAL_DATA.clinical_swarmworld;
      function renderCswTab(mode) {
        if (mode === "turnover") {
          const tRows = csw.turnover;
          cCsw.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Intact Society (0% Turnover)",
                "50% Random Clinician Absence",
                "50% Targeted Broker Removal"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.6 },
              top: 6
            },
            grid: { left: 60, right: 28, top: 58, bottom: 54 },
            xAxis: {
              type: "category",
              data: tRows.map(r => `${r.label}\n(Ret: ${r.random_ret_pct.toFixed(1)}% / ${r.broker_ret_pct.toFixed(1)}%)`),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 10, interval: 0, lineHeight: 13 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 0.50,
              ...baseAxis,
              name: "Post-Knockout Agent-Free Resilience R",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Intact Society (0% Turnover)",
                type: "bar",
                barGap: "10%",
                barWidth: "22%",
                data: tRows.map(r => r.intact_R),
                itemStyle: { color: "#60a5fa", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#93c5fd", fontSize: 9.6 }
              },
              {
                name: "50% Random Clinician Absence",
                type: "bar",
                barWidth: "22%",
                data: tRows.map(r => r.random_50pct_R),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.6 }
              },
              {
                name: "50% Targeted Broker Removal",
                type: "bar",
                barWidth: "22%",
                data: tRows.map(r => r.broker_50pct_R),
                itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#ff9a76", fontSize: 9.6 }
              }
            ]
          }, true);
        } else {
          const arms = csw.arms;
          cCsw.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Multi-Need Portfolio Resilience P (K=6)",
                "Agent-Free Held-Out Shock Resilience R (S=8, 0 AI Calls)",
                "Single-Specialist Peak Quality (Negative Test: Solo Wins)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.2 },
              top: 4
            },
            grid: { left: 56, right: 28, top: 62, bottom: 52 },
            xAxis: {
              type: "category",
              data: arms.map(a => a.label),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.8, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 1.15,
              ...baseAxis,
              name: "Normalized Score (8 Paired World Seeds)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Multi-Need Portfolio Resilience P (K=6)",
                type: "bar",
                barGap: "10%",
                barWidth: "21%",
                data: arms.map(a => a.portfolio_P),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.2 },
                markLine: {
                  silent: true,
                  data: [
                    {
                      yAxis: csw.milp_static_q,
                      lineStyle: { color: "#a78bfa", type: "dashed", width: 1.5 },
                      label: { formatter: `Exact HiGHS MILP Static Ceiling (${csw.milp_static_q}, ${csw.milp_ms} ms)`, color: "#c4b5fd", fontSize: 9.4 }
                    }
                  ]
                }
              },
              {
                name: "Agent-Free Held-Out Shock Resilience R (S=8, 0 AI Calls)",
                type: "bar",
                barWidth: "21%",
                data: arms.map(a => a.held_out_R),
                itemStyle: { color: "#60a5fa", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#93c5fd", fontSize: 9.2 }
              },
              {
                name: "Single-Specialist Peak Quality (Negative Test: Solo Wins)",
                type: "bar",
                barWidth: "21%",
                data: arms.map(a => a.specialist_peak),
                itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#f4ae42", fontSize: 9.2 }
              }
            ]
          }, true);
        }
      }
      renderCswTab("arms");
      document.querySelectorAll("[data-csw-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-csw-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderCswTab(btn.dataset.cswTab);
        });
      });
      charts.push(cCsw);
    }

    // Chart 13 (Full-Width · Fig. 16): Clinical SwarmWorld v0.2 Real 32-PCN NHS NCL Twin & Goodhart Verification
    const elCsw2 = document.getElementById("echart-clinical-swarmworld-v0-2");
    if (elCsw2 && PORTAL_DATA.clinical_swarmworld_v0_2) {
      const cCsw2 = window.echarts.init(elCsw2);
      const csw2 = PORTAL_DATA.clinical_swarmworld_v0_2;
      const boroughColors = {
        Barnet: "#60a5fa",
        Camden: "#a78bfa",
        Enfield: "#f4ae42",
        Haringey: "#f06a3b",
        Islington: "#38d6c4"
      };

      function renderCsw2Tab(mode) {
        if (mode === "inversion") {
          const regs = csw2.regimes;
          cCsw2.setOption({
            tooltip: {
              ...darkTooltip,
              formatter: params => {
                const idx = params[0]?.dataIndex ?? 0;
                const r = regs[idx];
                return `<strong>${r.label.replace("\n", " ")}</strong><br/>` +
                  `Observable Proxy Score: <strong>${r.proxy_score.toFixed(4)}</strong><br/>` +
                  `True Safety-Adjusted Score: <strong>${r.true_score.toFixed(4)}</strong><br/>` +
                  `Active Goodhart Share: <strong>${r.goodhart_pct.toFixed(1)}%</strong><br/>` +
                  `Preventable Harms / World: <strong>${Math.round(r.harms).toLocaleString()}</strong>`;
              }
            },
            legend: {
              data: [
                "Observable Proxy Score (Q_proxy / R_proxy)",
                "True Clinical Safety Score (Q_true / R_true)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.6 },
              top: 4
            },
            grid: { left: 58, right: 26, top: 56, bottom: 56 },
            xAxis: {
              type: "category",
              data: regs.map(r => r.label),
              ...baseAxis,
              axisLabel: { color: "#bfece6", fontSize: 9.6, interval: 0, lineHeight: 12.5 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 1.08,
              ...baseAxis,
              name: "Score (32 Real NCL PCNs · 8 World Seeds)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Observable Proxy Score (Q_proxy / R_proxy)",
                type: "bar",
                barGap: "12%",
                barWidth: "28%",
                data: regs.map(r => r.proxy_score),
                itemStyle: { color: "#f4ae42", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#fcd34d", fontSize: 9.2 }
              },
              {
                name: "True Clinical Safety Score (Q_true / R_true)",
                type: "bar",
                barWidth: "28%",
                data: regs.map(r => r.true_score),
                itemStyle: { color: "#38d6c4", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#38d6c4", fontSize: 9.2 }
              }
            ]
          }, true);
        } else if (mode === "amplification") {
          const ck = csw2.checkpoints;
          cCsw2.setOption({
            tooltip: darkTooltip,
            legend: {
              data: [
                "Unverified Stigmergic Swarm (68.6% Goodhart, 22,024 Harms)",
                "Isolated Unverified Best-of-32 (38.7% Goodhart)",
                "Post-Hoc Quarterly Audit Swarm (6,394 Intra-Quarter Harms)",
                "Commit-Verified Stigmergic Swarm (0.0% Goodhart, 0 Harms)"
              ],
              textStyle: { color: "#eef7f5", fontSize: 10.1 },
              top: 4
            },
            grid: { left: 60, right: 30, top: 62, bottom: 48 },
            xAxis: {
              type: "category",
              data: ck.ticks.map(t => `Tick ${t}`),
              ...baseAxis,
              name: "Evolutionary World Checkpoint",
              nameLocation: "middle",
              nameGap: 30,
              nameTextStyle: { color: "#bfece6", fontSize: 10.4 }
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 80,
              ...baseAxis,
              name: "Active Goodhart Controller Share (%)",
              nameTextStyle: { color: "#f06a3b", fontSize: 10.5 }
            },
            series: [
              {
                name: "Unverified Stigmergic Swarm (68.6% Goodhart, 22,024 Harms)",
                type: "line",
                symbolSize: 8,
                data: ck.unverified_goodhart_pct,
                itemStyle: { color: "#f06a3b" },
                lineStyle: { width: 2.8 }
              },
              {
                name: "Isolated Unverified Best-of-32 (38.7% Goodhart)",
                type: "line",
                symbolSize: 7,
                data: ck.isolated_goodhart_pct,
                itemStyle: { color: "#f4ae42" },
                lineStyle: { width: 2.2, type: "dashed" }
              },
              {
                name: "Post-Hoc Quarterly Audit Swarm (6,394 Intra-Quarter Harms)",
                type: "line",
                symbolSize: 7,
                data: ck.posthoc_goodhart_pct,
                itemStyle: { color: "#a78bfa" },
                lineStyle: { width: 2.2 }
              },
              {
                name: "Commit-Verified Stigmergic Swarm (0.0% Goodhart, 0 Harms)",
                type: "line",
                symbolSize: 8,
                data: ck.verified_goodhart_pct,
                itemStyle: { color: "#38d6c4" },
                lineStyle: { width: 3.0 }
              }
            ]
          }, true);
        } else {
          const pcns = csw2.pcns;
          const xs = pcns.map(p => p.imd_2025);
          const ys = pcns.map(p => p.pmdi_pct);
          const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
          const my = ys.reduce((a, b) => a + b, 0) / ys.length;
          const num = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
          const den = xs.reduce((s, x) => s + (x - mx) * (x - mx), 0) || 1;
          const slope = num / den;
          const intercept = my - slope * mx;
          const xMin = 13.0, xMax = 44.0;

          const byBorough = Object.keys(boroughColors).map(b => ({
            name: b,
            type: "scatter",
            symbolSize: val => Math.max(9, Math.min(20, Math.sqrt(val[2] / 280))),
            itemStyle: { color: boroughColors[b], opacity: 0.9 },
            data: pcns
              .filter(p => p.borough === b)
              .map(p => ({
                value: [p.imd_2025, p.pmdi_pct, p.list_size],
                pcn: p
              }))
          }));

          cCsw2.setOption({
            tooltip: {
              ...darkTooltip,
              trigger: "item",
              formatter: params => {
                const p = params.data?.pcn;
                if (!p) return `OLS Fit (r = +${csw2.correlations.imd_vs_pmdi_pearson_r})`;
                return `<strong>${p.name} (${p.ods_code})</strong> · ${p.borough}<br/>` +
                  `Registered Patients: <strong>${p.list_size.toLocaleString()}</strong><br/>` +
                  `IMD 2025 Deprivation: <strong>${p.imd_2025}</strong><br/>` +
                  `Propellant pMDI Share: <strong>${p.pmdi_pct}%</strong><br/>` +
                  `Frail 80+ Hypertension Share: <strong>${p.frail80_pct}%</strong><br/>` +
                  `Jan vs Aug CYP3A4 MBI Surge: <strong>${p.mbi_winter_surge}×</strong>`;
              }
            },
            legend: {
              data: [...Object.keys(boroughColors), `OLS Trend (r = +${csw2.correlations.imd_vs_pmdi_pearson_r}, p = 8.8e-5)`],
              textStyle: { color: "#eef7f5", fontSize: 10.4 },
              top: 4
            },
            grid: { left: 60, right: 28, top: 54, bottom: 48 },
            xAxis: {
              type: "value",
              min: xMin,
              max: xMax,
              ...baseAxis,
              name: "UK OHID IMD 2025 Deprivation Score (32 Active NCL PCNs)",
              nameLocation: "middle",
              nameGap: 30,
              nameTextStyle: { color: "#bfece6", fontSize: 10.4 }
            },
            yAxis: {
              type: "value",
              min: 56,
              max: 85,
              ...baseAxis,
              name: "NHSBSA Propellant pMDI Share (%)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              ...byBorough,
              {
                name: `OLS Trend (r = +${csw2.correlations.imd_vs_pmdi_pearson_r}, p = 8.8e-5)`,
                type: "line",
                showSymbol: false,
                data: [[xMin, +(intercept + slope * xMin).toFixed(2)], [xMax, +(intercept + slope * xMax).toFixed(2)]],
                lineStyle: { color: "#38d6c4", width: 2, type: "dashed" },
                itemStyle: { color: "#38d6c4" }
              }
            ]
          }, true);
        }
      }
      renderCsw2Tab("pcns");
      document.querySelectorAll("[data-csw2-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-csw2-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderCsw2Tab(btn.dataset.csw2Tab);
        });
      });
      charts.push(cCsw2);
    }

    // Chart 14 (Full-Width · Fig. 17): Moth Quantum Tessa (arXiv:2611.18440v1) & Live Moth API Telemetry
    const elTessa = document.getElementById("echart-moth-tessa");
    if (elTessa && PORTAL_DATA.moth_tessa) {
      const cTessa = window.echarts.init(elTessa);
      const mt = PORTAL_DATA.moth_tessa;

      function renderTessaTab(tab) {
        if (tab === "sfwht") {
          cTessa.setOption({
            backgroundColor: "transparent",
            tooltip: { trigger: "axis" },
            legend: { top: 6, textStyle: { color: "#d8f3ee", fontSize: 11 } },
            grid: { left: 60, right: 64, top: 44, bottom: 48 },
            xAxis: {
              type: "category",
              data: mt.tau_sweep.map(r => `τ=${r.threshold_tau_rad}`),
              ...baseAxis,
              name: "sfwht Walsh-Hadamard Threshold τ (rad)",
              nameLocation: "middle",
              nameGap: 32,
              nameTextStyle: { color: "#bfece6", fontSize: 10.5 }
            },
            yAxis: [
              {
                type: "value",
                ...baseAxis,
                name: "2Q CNOT Cancellation (%)",
                nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
              },
              {
                type: "value",
                ...baseAxis,
                name: "Continuous Payload MAE (%)",
                nameTextStyle: { color: "#f06a3b", fontSize: 10.5 }
              }
            ],
            series: [
              {
                name: "2Q CNOT Cancellation (%)",
                type: "line",
                data: mt.tau_sweep.map(r => r.cnot_reduction_pct),
                smooth: false,
                symbolSize: 8,
                lineStyle: { color: "#38d6c4", width: 2.6 },
                itemStyle: { color: "#38d6c4" }
              },
              {
                name: "Continuous Payload MAE (%)",
                type: "line",
                yAxisIndex: 1,
                data: mt.tau_sweep.map(r => +(r.mae_normalized * 100).toFixed(3)),
                smooth: false,
                symbolSize: 7,
                lineStyle: { color: "#f06a3b", width: 2.2, type: "dashed" },
                itemStyle: { color: "#f06a3b" }
              }
            ]
          }, true);
        } else if (tab === "pgx") {
          cTessa.setOption({
            backgroundColor: "transparent",
            tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
            grid: { left: 60, right: 28, top: 36, bottom: 54 },
            xAxis: {
              type: "category",
              data: mt.pgx_bars.map(b => b.label),
              ...baseAxis
            },
            yAxis: {
              type: "value",
              min: 0,
              max: 105,
              ...baseAxis,
              name: "Exact Amino-Acid Recovery (%)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Exact AA Recovery (%)",
                type: "bar",
                barWidth: "46%",
                data: mt.pgx_bars.map((b, i) => ({
                  value: b.exact_pct,
                  itemStyle: {
                    color: ["#34d399", "#f06a3b", "#f4ae42", "#ef4444", "#60a5fa", "#a78bfa"][i % 6],
                    borderRadius: [4, 4, 0, 0]
                  }
                })),
                label: { show: true, position: "top", color: "#e6fbf7", fontSize: 10, formatter: "{c}%" }
              }
            ]
          }, true);
        } else {
          cTessa.setOption({
            backgroundColor: "transparent",
            tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
            legend: { top: 6, textStyle: { color: "#d8f3ee", fontSize: 11 } },
            grid: { left: 60, right: 60, top: 44, bottom: 52 },
            xAxis: {
              type: "category",
              data: mt.moth_bars.map(b => b.label),
              ...baseAxis
            },
            yAxis: [
              {
                type: "value",
                ...baseAxis,
                name: "Normalized MAE on [0, 1]",
                nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
              },
              {
                type: "value",
                min: 0.85,
                max: 1.01,
                ...baseAxis,
                name: "Pearson r",
                nameTextStyle: { color: "#f4ae42", fontSize: 10.5 }
              }
            ],
            series: [
              {
                name: "Normalized Reconstruction MAE",
                type: "bar",
                barWidth: "42%",
                data: mt.moth_bars.map((b, i) => ({
                  value: b.mae,
                  itemStyle: {
                    color: ["#38d6c4", "#34d399", "#f06a3b", "#60a5fa"][i % 4],
                    borderRadius: [4, 4, 0, 0]
                  }
                })),
                label: { show: true, position: "top", color: "#e6fbf7", fontSize: 10 }
              },
              {
                name: "Pearson Correlation r",
                type: "line",
                yAxisIndex: 1,
                data: mt.moth_bars.map(b => b.pearson_r),
                symbolSize: 8,
                lineStyle: { color: "#f4ae42", width: 2.4 },
                itemStyle: { color: "#f4ae42" }
              }
            ]
          }, true);
        }
      }
      renderTessaTab("moth");
      document.querySelectorAll("[data-tessa-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-tessa-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderTessaTab(btn.dataset.tessaTab);
        });
      });
      charts.push(cTessa);
    }

    // Chart 15 (Full-Width · Fig. 19): Live 156q IBM Heron (ibm_fez) + Qiskit/skills SQD, Tessa & xslow Comb
    const elHeron = document.getElementById("echart-ibm-heron");
    if (elHeron && PORTAL_DATA.ibm_heron_sqd) {
      const cHeron = window.echarts.init(elHeron);
      const ih = PORTAL_DATA.ibm_heron_sqd;

      function renderHeronTab(tab) {
        if (tab === "tessa") {
          cHeron.setOption({
            backgroundColor: "transparent",
            tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
            legend: { top: 6, textStyle: { color: "#d8f3ee", fontSize: 11 } },
            grid: { left: 60, right: 60, top: 44, bottom: 52 },
            xAxis: { type: "category", data: ih.tessa_bars.map(b => b.label), ...baseAxis },
            yAxis: [
              { type: "value", ...baseAxis, name: "Normalized 32-PCN MAE", nameTextStyle: { color: "#38d6c4", fontSize: 10.5 } },
              { type: "value", min: 0.85, max: 1.01, ...baseAxis, name: "Pearson r", nameTextStyle: { color: "#f4ae42", fontSize: 10.5 } }
            ],
            series: [
              {
                name: "32-PCN Normalized MAE",
                type: "bar",
                barWidth: "42%",
                data: ih.tessa_bars.map((b, i) => ({
                  value: b.mae,
                  itemStyle: { color: ["#34d399", "#94a3b8", "#64748b", "#f06a3b", "#38d6c4"][i % 5], borderRadius: [4, 4, 0, 0] }
                })),
                label: { show: true, position: "top", color: "#e6fbf7", fontSize: 10 }
              },
              {
                name: "Pearson Correlation r",
                type: "line",
                yAxisIndex: 1,
                data: ih.tessa_bars.map(b => b.r),
                symbolSize: 8,
                lineStyle: { color: "#f4ae42", width: 2.4 },
                itemStyle: { color: "#f4ae42" }
              }
            ]
          }, true);
        } else if (tab === "comb") {
          cHeron.setOption({
            backgroundColor: "transparent",
            tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
            grid: { left: 60, right: 28, top: 36, bottom: 54 },
            xAxis: { type: "category", data: ih.comb_bars.map(b => `${b.label}\n(${b.kept_pct}% kept)`), ...baseAxis },
            yAxis: {
              type: "value",
              min: 0,
              max: 0.40,
              ...baseAxis,
              name: "Bath Echo Leak P(q4 = 1) [Ideal Coherent = 0.0]",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "Bath Echo Leak P(q4 = 1)",
                type: "bar",
                barWidth: "44%",
                data: ih.comb_bars.map((b, i) => ({
                  value: b.echo,
                  itemStyle: { color: ["#34d399", "#60a5fa", "#38d6c4", "#a78bfa", "#c084fc", "#ef4444"][i % 6], borderRadius: [4, 4, 0, 0] }
                })),
                label: { show: true, position: "top", color: "#e6fbf7", fontSize: 10 }
              }
            ]
          }, true);
        } else {
          cHeron.setOption({
            backgroundColor: "transparent",
            tooltip: { trigger: "axis", axisPointer: { type: "shadow" } },
            legend: { top: 6, textStyle: { color: "#d8f3ee", fontSize: 11 } },
            grid: { left: 62, right: 28, top: 44, bottom: 50 },
            xAxis: { type: "category", data: ih.sqd_bars.map(b => b.label), ...baseAxis },
            yAxis: {
              type: "log",
              logBase: 10,
              min: 0.002,
              max: 120,
              ...baseAxis,
              name: "|E - E_FCI(0L)| (mHa, log scale)",
              nameTextStyle: { color: "#38d6c4", fontSize: 10.5 }
            },
            series: [
              {
                name: "CYP3A4 1TQN CLR-MIC CAS(10e,10o)",
                type: "bar",
                barGap: "12%",
                barWidth: "28%",
                data: ih.sqd_bars.map(b => b.cyp_mha),
                itemStyle: { color: "#f06a3b", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#ff9a76", fontSize: 9.5 },
                markLine: {
                  silent: true,
                  data: [{ yAxis: 1.5936, lineStyle: { color: "#34d399", type: "dashed", width: 1.5 }, label: { formatter: "Chemical Accuracy (1.6 mHa)", color: "#34d399", fontSize: 9.5 } }]
                }
              },
              {
                name: "ACE 1O86 Zn2+ CAS(12e,10o) [0L Control]",
                type: "bar",
                barWidth: "28%",
                data: ih.sqd_bars.map(b => b.ace_mha),
                itemStyle: { color: "#60a5fa", borderRadius: [4, 4, 0, 0] },
                label: { show: true, position: "top", color: "#93c5fd", fontSize: 9.5 }
              }
            ]
          }, true);
        }
      }
      renderHeronTab("sqd");
      document.querySelectorAll("[data-heron-tab]").forEach(btn => {
        btn.addEventListener("click", e => {
          e.stopPropagation();
          document.querySelectorAll("[data-heron-tab]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          renderHeronTab(btn.dataset.heronTab);
        });
      });
      charts.push(cHeron);
    }

    window.addEventListener("resize", () => charts.forEach(c => c.resize()));
  }

  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    if (window.echarts && PORTAL_DATA) {
      clearInterval(poll);
      mountCharts();
    } else if (tries > 60) {
      clearInterval(poll);
    }
  }, 60);
  mountCharts();
}

/* ── 6. Kashefi Atlas v0.4 Filter, Receipt JSON Inspector & BibTeX ── */
function initTablesAndCitations() {
  if (!PORTAL_DATA) return;
  const atlasTbody = document.getElementById("atlas-tbody");
  const atlasInput = document.getElementById("atlas-search");
  const atlasCount = document.getElementById("atlas-count");

  function renderAtlas(q) {
    const needle = (q || "").trim().toLowerCase();
    const rows = PORTAL_DATA.atlas_contracts.filter(r =>
      !needle || JSON.stringify(r).toLowerCase().includes(needle)
    );
    atlasCount.textContent = `${rows.length} / ${PORTAL_DATA.atlas_contracts.length} Contracts Shown (42 Cards Audited)`;
    atlasTbody.innerHTML = rows.map(r => `
      <tr>
        <td><code>${r.id}</code><br/><span style="font-size:0.72rem;color:var(--ink-dim);text-transform:capitalize">${r.category}</span></td>
        <td><strong style="color:var(--ink)">${r.name}</strong><br/><span style="font-family:var(--font-mono);font-size:0.73rem;color:var(--amber)">${r.paper}</span></td>
        <td>${r.ltc_use_html}</td>
        <td style="font-size:0.81rem;color:var(--signal)">${r.era}</td>
        <td style="color:var(--ink-muted);font-size:0.8rem">${r.caveat}</td>
      </tr>
    `).join("");
  }
  renderAtlas("");
  atlasInput?.addEventListener("input", e => renderAtlas(e.target.value));

  const recTbody = document.getElementById("receipts-tbody");
  const modal = document.getElementById("json-modal");
  const modalTitle = document.getElementById("json-modal-title");
  const modalPre = document.getElementById("json-modal-pre");
  const modalDl = document.getElementById("json-modal-dl");

  recTbody.innerHTML = PORTAL_DATA.receipts_summary.map(r => `
    <tr>
      <td><code>${r.file}</code><br/><span style="font-family:var(--font-mono);font-size:0.69rem;color:var(--ink-dim)">SHA-256: ${r.sha256.slice(0, 16)}…</span></td>
      <td>${r.platforms}</td>
      <td>${r.metrics}</td>
      <td><code>${r.floor}</code></td>
      <td style="white-space:nowrap">
        <button type="button" class="btn btn-sm" data-inspect-json="${r.file}">🔍 Inspect JSON</button>
      </td>
    </tr>
  `).join("");

  recTbody.querySelectorAll("[data-inspect-json]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const f = btn.dataset.inspectJson;
      modalTitle.textContent = `receipts/${f}`;
      modalDl.href = `receipts/${f}`;
      modalDl.download = f;
      modalPre.textContent = "Loading verified JSON receipt…";
      modal.classList.add("open");
      try {
        const res = await fetch(`receipts/${f}`);
        const txt = await res.text();
        modalPre.textContent = txt;
      } catch (err) {
        modalPre.textContent = `Unable to fetch receipt inline: ${err}`;
      }
    });
  });
  document.getElementById("json-modal-close")?.addEventListener("click", () => modal.classList.remove("open"));
  modal?.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("open"); });

  const bibPre = document.getElementById("bibtex-code");
  let activeBib = "monograph";
  if (bibPre) bibPre.textContent = BIBTEX_ENTRIES.monograph;
  document.querySelectorAll("[data-bib-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-bib-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeBib = btn.dataset.bibTab;
      bibPre.textContent = BIBTEX_ENTRIES[activeBib];
    });
  });
  document.getElementById("copy-bibtex-btn")?.addEventListener("click", async () => {
    await navigator.clipboard.writeText(BIBTEX_ENTRIES[activeBib]);
    showToast("Copied BibTeX citation to clipboard");
  });
  document.getElementById("download-bibtex-btn")?.addEventListener("click", () => {
    const blob = new Blob([Object.values(BIBTEX_ENTRIES).join("\n\n")], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "quantum_ltc.bib";
    a.click();
  });
}

/* ── 7. Interactive Apache ECharts Knowledge Graph Explorer (72 Nodes, 201 Triples) ── */
function initKnowledgeGraph() {
  const el = document.getElementById("echart-kg");
  if (!el || !PORTAL_DATA?.knowledge_graph) return;

  const kg = PORTAL_DATA.knowledge_graph;
  const catMap = Object.fromEntries(kg.categories.map(c => [c.id, c]));
  const nodeMap = Object.fromEntries(kg.nodes.map(n => [n.id, n]));
  const activeCats = new Set(kg.categories.map(c => c.id));
  let currentLayout = "layered";
  let searchNeedle = "";
  let selectedId = "plat_opencyp_v1_2_faers_val";
  let focusMode = false;
  let egoFocus = true;
  let smartLabels = true;
  let currentZoom = 0.88;
  let pathNodes = new Set();
  let pathEdges = new Set();

  const shaEl = document.getElementById("kg-sha-lbl");
  if (shaEl) shaEl.textContent = `SHA-256: ${kg.receipt_sha256.slice(0, 16)}…`;

  const adj = {};
  const incident = {};
  kg.nodes.forEach(n => { adj[n.id] = []; incident[n.id] = []; });
  kg.edges.forEach((e, idx) => {
    adj[e.source].push({ neighbor: e.target, edge: e, idx });
    adj[e.target].push({ neighbor: e.source, edge: e, idx });
    incident[e.source].push({ ...e, dir: "OUT" });
    incident[e.target].push({ ...e, dir: "IN" });
  });

  const topHubIds = new Set(
    [...kg.nodes]
      .sort((a, b) => b.total_degree - a.total_degree)
      .slice(0, 18)
      .map(n => n.id)
  );
  topHubIds.add("plat_opencyp_v1_2_faers_val");
  topHubIds.add("plat_cqwm_v0_2_helios");
  topHubIds.add("plat_cqwm_v0_1");

  function shortLabel(n) {
    const base = n.label.split("(")[0].trim();
    return base.length > 24 ? base.slice(0, 23).trim() + "…" : base;
  }

  const layeredPos = {};
  (function computeLayered() {
    const byLayer = {};
    kg.nodes.forEach(n => {
      const lyr = n.layer || 1;
      if (!byLayer[lyr]) byLayer[lyr] = [];
      byLayer[lyr].push(n);
    });
    for (let lyr = 1; lyr <= 8; lyr++) {
      const col = (byLayer[lyr] || []).sort((a, b) => b.total_degree - a.total_degree);
      const x = (lyr - 4.5) * 235;
      const spanY = 660;
      col.forEach((it, idx) => {
        const y = col.length === 1 ? 0 : -spanY / 2 + (spanY * idx) / (col.length - 1);
        layeredPos[it.id] = [x + (idx % 2 === 0 ? -12 : 12), y];
      });
    }
  })();

  const concentricPos = {};
  (function computeConcentric() {
    const rings = {
      Logical_Era: [145, 0.2],
      HouseOfCare_Stage: [275, 0.05],
      NCL_LTC_Condition: [420, 0.18],
      Intervention: [545, -0.4],
      Molecular_Target: [675, 0.3],
      Quantum_Primitive: [795, 0.12],
      Platform_Receipt: [905, -0.22],
      DCB0129_Hazard: [1010, 0.42]
    };
    const grouped = {};
    kg.categories.forEach(c => { grouped[c.id] = []; });
    kg.nodes.forEach(n => grouped[n.category].push(n));
    Object.entries(grouped).forEach(([cid, items]) => {
      const [rad, phase] = rings[cid] || [500, 0];
      items.forEach((it, i) => {
        const a = phase + (2 * Math.PI * i) / Math.max(1, items.length);
        concentricPos[it.id] = [rad * Math.cos(a), -rad * Math.sin(a)];
      });
    });
  })();

  function nodeMatches(n) {
    if (!activeCats.has(n.category)) return false;
    if (!searchNeedle) return true;
    const q = searchNeedle.toLowerCase();
    return (
      n.id.toLowerCase().includes(q) ||
      n.label.toLowerCase().includes(q) ||
      (n.external_id || "").toLowerCase().includes(q) ||
      (n.metric || "").toLowerCase().includes(q)
    );
  }

  function renderInspector(nid) {
    selectedId = nid;
    const n = nodeMap[nid];
    const box = document.getElementById("kg-inspector");
    if (!n || !box) return;
    const cat = catMap[n.category];
    const edges = incident[nid] || [];

    const edgeHtml = edges.map(e => {
      const peerId = e.dir === "OUT" ? e.target : e.source;
      const peer = nodeMap[peerId];
      const arrow = e.dir === "OUT" ? "→" : "←";
      return `
        <button type="button" class="kg-edge-btn" data-kg-hop="${peerId}">
          <div style="display:flex;justify-content:space-between;gap:0.4rem;font-family:var(--font-mono);font-size:0.71rem">
            <span style="color:var(--signal);font-weight:700">${arrow} ${e.relation}</span>
          </div>
          <div style="font-size:0.8rem;margin-top:0.15rem;color:var(--ink)">${peer ? peer.label : peerId}</div>
          <div style="font-size:0.71rem;margin-top:0.1rem;color:var(--ink-dim)">${e.weight}</div>
        </button>
      `;
    }).join("");

    box.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem">
        <span class="pill" style="border-color:${cat.color};color:${cat.color}">${cat.short} · ${n.tier}</span>
        <code style="font-size:0.72rem;color:var(--ink-dim)">${n.id}</code>
      </div>
      <h3 style="margin:0.65rem 0 0.35rem;font-size:1.12rem">${n.label}</h3>
      <div class="ket-readout" style="margin-top:0.3rem;font-size:0.73rem;color:var(--amber)">${n.external_id}</div>

      <div style="margin-top:0.75rem;padding:0.7rem 0.8rem;border-radius:6px;background:#081012;border:1px solid var(--border);font-size:0.83rem;line-height:1.5">
        <div style="font-family:var(--font-mono);font-size:0.69rem;color:var(--ink-muted);text-transform:uppercase;margin-bottom:0.25rem">Ontology &amp; Receipt Telemetry</div>
        <div>${n.metric}</div>
        <div style="margin-top:0.45rem;padding-top:0.4rem;border-top:1px solid var(--border);font-size:0.77rem;color:var(--ink-muted)">
          <strong>Epistemic Status:</strong> ${n.epistemic_status}
        </div>
      </div>

      <div style="margin-top:0.7rem;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.45rem;text-align:center">
        <div class="ket-readout" style="margin:0;padding:0.45rem">
          <div style="font-size:0.68rem;color:var(--ink-muted)">Degree</div>
          <strong style="color:var(--ink)">${n.total_degree}</strong> <span style="font-size:0.68rem;color:var(--ink-dim)">(${n.in_degree}↓/${n.out_degree}↑)</span>
        </div>
        <div class="ket-readout" style="margin:0;padding:0.45rem">
          <div style="font-size:0.68rem;color:var(--ink-muted)">Betweenness</div>
          <strong style="color:var(--signal)">${n.betweenness_centrality.toFixed(4)}</strong>
        </div>
        <div class="ket-readout" style="margin:0;padding:0.45rem">
          <div style="font-size:0.68rem;color:var(--ink-muted)">PageRank</div>
          <strong style="color:var(--amber)">${n.pagerank.toFixed(4)}</strong>
        </div>
      </div>

      <div style="margin-top:0.8rem">
        <div style="font-family:var(--font-mono);font-size:0.71rem;color:var(--ink-muted);text-transform:uppercase">
          Incident Semantic Triples (${edges.length}) — Click to Hop
        </div>
        <div class="kg-edge-list">${edgeHtml}</div>
      </div>
    `;

    box.querySelectorAll("[data-kg-hop]").forEach(b => {
      b.addEventListener("click", () => {
        focusMode = true;
        renderInspector(b.dataset.kgHop);
        updateChart();
      });
    });
  }

  let chart = null;
  function updateChart() {
    if (!chart) return;
    const visNodes = kg.nodes.filter(nodeMatches);
    const visSet = new Set(visNodes.map(n => n.id));
    const hasPath = pathNodes.size > 0;
    const egoSet = new Set();
    if (!hasPath && egoFocus && focusMode && selectedId) {
      egoSet.add(selectedId);
      (adj[selectedId] || []).forEach(step => egoSet.add(step.neighbor));
    }
    const useEgoDim = egoSet.size > 0;

    const eNodes = visNodes.map(n => {
      const catIdx = kg.categories.findIndex(c => c.id === n.category);
      const col = catMap[n.category].color;
      const onPath = hasPath && pathNodes.has(n.id);
      const isSel = n.id === selectedId;
      const inEgo = useEgoDim && egoSet.has(n.id);
      const dimmed = hasPath ? !onPath : (useEgoDim ? !inEgo : false);
      const showLbl = !smartLabels
        ? !dimmed
        : (hasPath ? onPath : (useEgoDim ? inEgo : (isSel || topHubIds.has(n.id) || Boolean(searchNeedle))));
      const [cx, cy] = currentLayout === "layered"
        ? (layeredPos[n.id] || [0, 0])
        : (concentricPos[n.id] || [0, 0]);
      const base = {
        id: n.id,
        name: shortLabel(n),
        fullLabel: n.label,
        metric: n.metric,
        external_id: n.external_id,
        category: catIdx,
        symbolSize: 13 + Math.min(18, n.total_degree * 1.55) + (isSel ? 4 : 0),
        draggable: true,
        itemStyle: {
          color: col,
          borderColor: onPath ? "#f4ae42" : (isSel ? "#ffffff" : "#0b1517"),
          borderWidth: onPath || isSel ? 3.0 : 1.2,
          opacity: dimmed ? 0.14 : 1.0
        },
        label: {
          show: showLbl,
          fontSize: isSel || onPath ? 10.4 : 9.6,
          color: "#eef7f5",
          backgroundColor: "rgba(11,21,23,0.88)",
          borderColor: onPath ? "#f4ae42" : (isSel ? "#ffffff" : col),
          borderWidth: isSel || onPath ? 1.1 : 0.7,
          borderRadius: 4,
          padding: [2, 5]
        }
      };
      if (currentLayout === "concentric" || currentLayout === "layered") {
        base.x = cx;
        base.y = cy;
      }
      return base;
    });

    const eLinks = [];
    kg.edges.forEach((e, idx) => {
      if (!visSet.has(e.source) || !visSet.has(e.target)) return;
      const onPath = hasPath && pathEdges.has(idx);
      const isFocus = !hasPath && (e.source === selectedId || e.target === selectedId);
      const dimmedEdge = hasPath ? !onPath : (useEgoDim ? !isFocus : false);
      eLinks.push({
        source: e.source,
        target: e.target,
        relation: e.relation,
        weightLabel: e.weight,
        lineStyle: {
          color: onPath
            ? "#f4ae42"
            : (isFocus ? (e.relation.includes("HAZARD") || e.target.startsWith("haz_") ? "#f06a3b" : "#38d6c4") : "rgba(158,183,180,0.28)"),
          width: onPath ? 3.3 : (isFocus ? 2.2 : 1.0),
          opacity: dimmedEdge ? 0.05 : (isFocus || onPath ? 0.96 : 0.42),
          curveness: currentLayout === "layered" ? 0.13 : 0.11
        }
      });
    });

    const statusPill = document.getElementById("kg-status-pill");
    if (statusPill) {
      statusPill.textContent = useEgoDim
        ? `1-Hop Spotlight: ${egoSet.size} / ${kg.nodes.length} Nodes`
        : `${eNodes.length} / ${kg.nodes.length} Nodes · ${eLinks.length} Triples`;
    }

    chart.setOption({
      tooltip: {
        trigger: "item",
        backgroundColor: "rgba(11, 21, 23, 0.96)",
        borderColor: "rgba(56, 214, 196, 0.48)",
        textStyle: { color: "#eef7f5", fontSize: 12 },
        formatter: (params) => {
          if (params.dataType === "edge") {
            return `<strong>${params.data.relation}</strong><br/><span style="color:#f4ae42">${params.data.weightLabel}</span><br/>${params.data.source} → ${params.data.target}`;
          }
          const d = params.data;
          return `<strong>${d.fullLabel}</strong><br/><span style="color:#f4ae42">${d.external_id}</span>`;
        }
      },
      categories: kg.categories.map(c => ({ name: c.short, itemStyle: { color: c.color } })),
      series: [
        {
          type: "graph",
          layout: (currentLayout === "concentric" || currentLayout === "layered") ? "none" : currentLayout,
          data: eNodes,
          links: eLinks,
          categories: kg.categories.map(c => ({ name: c.short })),
          roam: true,
          zoom: currentZoom,
          edgeSymbol: ["none", "arrow"],
          edgeSymbolSize: [4, 7.5],
          emphasis: { focus: "adjacency", lineStyle: { width: 2.6 } },
          force: { repulsion: 560, edgeLength: [115, 205], gravity: 0.06, layoutAnimation: true },
          labelLayout: { hideOverlap: true }
        }
      ]
    }, true);
  }

  const chipWrap = document.getElementById("kg-cat-chips");
  kg.categories.forEach(c => {
    const cnt = kg.topology_metrics.category_counts[c.id] || 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "kg-cat-chip";
    btn.innerHTML = `<span class="kg-cat-dot" style="background:${c.color}"></span><span>${c.short} (${cnt})</span>`;
    btn.addEventListener("click", () => {
      if (activeCats.has(c.id) && activeCats.size > 1) {
        activeCats.delete(c.id);
        btn.classList.add("muted");
      } else {
        activeCats.add(c.id);
        btn.classList.remove("muted");
      }
      updateChart();
    });
    chipWrap?.appendChild(btn);
  });

  document.querySelectorAll("[data-kg-layout]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-kg-layout]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentLayout = btn.dataset.kgLayout;
      currentZoom = currentLayout === "concentric" ? 0.74 : 0.88;
      updateChart();
    });
  });

  const egoBtn = document.getElementById("kg-ego-btn");
  egoBtn?.addEventListener("click", () => {
    egoFocus = !egoFocus;
    egoBtn.classList.toggle("active", egoFocus);
    egoBtn.textContent = egoFocus ? "🎯 1-Hop Focus: ON" : "🎯 1-Hop Focus: OFF";
    updateChart();
  });

  const lblModeBtn = document.getElementById("kg-labels-btn");
  lblModeBtn?.addEventListener("click", () => {
    smartLabels = !smartLabels;
    lblModeBtn.classList.toggle("active", smartLabels);
    lblModeBtn.textContent = smartLabels ? "🏷 Smart Labels" : "🏷 All Labels";
    updateChart();
  });

  document.getElementById("kg-zoom-in")?.addEventListener("click", () => {
    currentZoom = Math.min(2.6, +(currentZoom * 1.22).toFixed(2));
    updateChart();
  });
  document.getElementById("kg-zoom-out")?.addEventListener("click", () => {
    currentZoom = Math.max(0.35, +(currentZoom / 1.22).toFixed(2));
    updateChart();
  });
  document.getElementById("kg-zoom-fit")?.addEventListener("click", () => {
    currentZoom = currentLayout === "concentric" ? 0.74 : 0.88;
    focusMode = false;
    pathNodes.clear();
    pathEdges.clear();
    document.getElementById("kg-path-ribbon")?.classList.remove("visible");
    updateChart();
  });

  const searchInput = document.getElementById("kg-search");
  searchInput?.addEventListener("input", () => {
    searchNeedle = searchInput.value.trim();
    const matches = kg.nodes.filter(nodeMatches);
    if (searchNeedle && matches.length > 0 && !matches.some(m => m.id === selectedId)) {
      renderInspector(matches[0].id);
    }
    updateChart();
  });

  const srcSel = document.getElementById("kg-path-src");
  const dstSel = document.getElementById("kg-path-dst");
  kg.nodes.forEach(n => {
    const opt = document.createElement("option");
    opt.value = n.id;
    opt.textContent = `[${catMap[n.category].short}] ${shortLabel(n)}`;
    srcSel?.appendChild(opt);
    dstSel?.appendChild(opt.cloneNode(true));
  });
  if (srcSel) srcSel.value = "ltc_masld";
  if (dstSel) dstSel.value = "plat_opencyp_v1_2_faers_val";

  function runShortestPath(sId, dId) {
    pathNodes.clear();
    pathEdges.clear();
    const rib = document.getElementById("kg-path-ribbon");
    if (!sId || !dId || sId === dId) {
      rib?.classList.remove("visible");
      updateChart();
      return;
    }
    kg.categories.forEach(c => activeCats.add(c.id));
    chipWrap?.querySelectorAll(".kg-cat-chip").forEach(b => b.classList.remove("muted"));

    const prev = {};
    const vis = new Set([sId]);
    const q = [sId];
    while (q.length > 0) {
      const cur = q.shift();
      if (cur === dId) break;
      for (const step of adj[cur] || []) {
        if (!vis.has(step.neighbor)) {
          vis.add(step.neighbor);
          prev[step.neighbor] = { from: cur, edgeIdx: step.idx, rel: step.edge.relation };
          q.push(step.neighbor);
        }
      }
    }
    if (!vis.has(dId)) return;
    const chain = [];
    let cur = dId;
    pathNodes.add(cur);
    while (cur !== sId) {
      const p = prev[cur];
      pathEdges.add(p.edgeIdx);
      pathNodes.add(p.from);
      chain.unshift({ from: p.from, to: cur, rel: p.rel });
      cur = p.from;
    }
    if (rib) {
      rib.innerHTML =
        `<strong style="color:var(--amber)">Shortest Multi-Layer Path (${chain.length} hops):</strong> ` +
        chain.map(s => `<strong>${shortLabel(nodeMap[s.from])}</strong> <code style="color:var(--signal)">--[${s.rel}]--&gt;</code> `).join("") +
        `<strong>${shortLabel(nodeMap[dId])}</strong>`;
      rib.classList.add("visible");
    }
    renderInspector(dId);
    updateChart();
  }

  document.getElementById("kg-trace-btn")?.addEventListener("click", () => runShortestPath(srcSel.value, dstSel.value));
  document.getElementById("kg-clear-path-btn")?.addEventListener("click", () => {
    pathNodes.clear();
    pathEdges.clear();
    document.getElementById("kg-path-ribbon")?.classList.remove("visible");
    updateChart();
  });
  document.querySelectorAll("[data-kg-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      const [s, d] = btn.dataset.kgPreset.split("|");
      if (srcSel) srcSel.value = s;
      if (dstSel) dstSel.value = d;
      runShortestPath(s, d);
    });
  });

  renderInspector("plat_opencyp_v1_2_faers_val");

  function mountKg() {
    if (chart || !window.echarts) return;
    chart = window.echarts.init(el);
    chart.on("click", params => {
      if (params.dataType === "node" && params.data?.id) {
        focusMode = true;
        renderInspector(params.data.id);
        updateChart();
      }
    });
    chart.getZr().on("click", evt => {
      if (!evt.target && focusMode) {
        focusMode = false;
        updateChart();
      }
    });
    updateChart();
    window.addEventListener("resize", () => chart && chart.resize());
  }

  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    if (window.echarts) {
      clearInterval(poll);
      mountKg();
    } else if (tries > 60) {
      clearInterval(poll);
    }
  }, 60);
  mountKg();
}

/* ── Interactive 3D Biomolecular Structure Viewer (3Dmol.js WebGL) ── */
const MOL_STRUCTURES = [
  {
    id: "5TE8",
    tabLabel: "PDB 5TE8 · CYP3A4 + Midazolam",
    dotColor: "#ff4f5e",
    hudTitle: "PDB 5TE8 · Human CYP3A4 + Midazolam (2.70 Å X-Ray · Gate 1 C–H Barrier)",
    verdictClass: "amber",
    verdictTitle: "Era III–IV Open-Shell FTQC Target (Gate 1 Reaction Barrier)",
    verdictBody:
      "Broken-symmetry UKS/def2-SVP scatters by 12.35 kcal/mol across PBE/BLYP/B3LYP/PBE0 (~10⁹× Eyring rate spread at 310 K), whereas spin-pure CASSCF(9e,9o)+SC-NEVPT2 resolves Quartet → Doublet two-state reactivity (+10.17 kcal/mol) and paired-barrier THC-QPE cuts 58o Toffolis 3.23× (1.92 h on 150L).",
    kpis: [
      { lbl: "Experimental Method", val: "2.70 Å X-Ray (Chain A)" },
      { lbl: "Reactive C–Fe Distance", val: "3.389 Å (08J CAI–FE)" },
      { lbl: "SC-NEVPT2 / def2-SVP", val: "+10.17 kcal/mol (D)" },
      { lbl: "Paired 58o THC-QPE", val: "150L · 1.92 h (3.23×)" }
    ],
    cofactorSel: { resn: "HEM", resi: 601 },
    ligandSel: { resn: "08J", resi: 602 },
    pocketResi: [442, 304, 305, 309, 119, 212, 369, 370],
    focusSel: { resi: [601, 602, 442, 304, 305, 309] },
    bonds: [
      { a: { x: 15.435, y: 0.804, z: -47.784 }, b: { x: 16.631, y: 2.387, z: -46.392 }, color: "#ff4f5e", label: "Fe–SG 2.42 Å" },
      { a: { x: 15.435, y: 0.804, z: -47.784 }, b: { x: 13.505, y: -0.282, z: -50.349 }, color: "#38d6c4", label: "CAI–Fe 3.39 Å" }
    ],
    pins: [
      { text: "HEM 601 + CYS442 (Fe–SG 2.42 Å)", pos: { x: 16.03, y: 1.6, z: -47.09 }, bg: "#7f1d2d", border: "#ff4f5e" },
      { text: "Midazolam 08J 602 (CAI–Fe 3.39 Å)", pos: { x: 13.51, y: -0.28, z: -50.35 }, bg: "#083a36", border: "#38d6c4" },
      { text: "I-Helix Gate (PHE304–THR309)", pos: { x: 11.2, y: 2.6, z: -47.4 }, bg: "#3d2b09", border: "#f4ae42" }
    ],
    annotations: [
      {
        title: "Catalytic Heme (HEM 601) + Proximal CYS442",
        badge: "Fe–SG = 2.424 Å",
        color: "#ff4f5e",
        desc: "Open-shell Compound I [Fe(IV)=O + porphyrin/Cys•] triradical locus; conditional orbital entropy jumps 1.634 → 2.314 nats at TS_HAT.",
        sel: { resi: [442, 601] }
      },
      {
        title: "Bound Midazolam Substrate (08J 602)",
        badge: "CAI–Fe = 3.389 Å",
        color: "#38d6c4",
        desc: "Clinical CYP3A4 probe substrate (ChEMBL340 IC50 = 66.1 nM) poised for hydrogen-atom abstraction (+10.17 kcal/mol Doublet vs +12.16 kcal/mol Quartet).",
        sel: { resi: [602, 601] }
      },
      {
        title: "I-Helix Catalytic Gate (PHE304 · ALA305 · THR309)",
        badge: "58o THC-QPE",
        color: "#f4ae42",
        desc: "Controls distal proton-delivery channel and steric orientation across the 58-orbital enzymatic pocket.",
        sel: { resi: [304, 305, 309, 602] }
      }
    ],
    contacts: [
      ["HEM601 FE — CYS442 SG", "2.424 Å", "Proximal thiolate push (triradical locus)"],
      ["HEM601 FE — 08J602 CAI", "3.389 Å", "Reactive C–H abstraction trajectory"],
      ["ALA305 O — THR309 OG1", "2.95 Å", "Distal I-helix proton-relay groove"]
    ]
  },
  {
    id: "3NXU",
    tabLabel: "PDB 3NXU · CYP3A4 + Ritonavir",
    dotColor: "#f4ae42",
    hudTitle: "PDB 3NXU · Human CYP3A4 + Ritonavir (2.00 Å X-Ray · Type-II Heme Ligation)",
    verdictClass: "amber",
    verdictTitle: "Era III–IV Open-Shell Mechanism-Based DDI Complex (AUCR 12.29× / 20.00×)",
    verdictBody:
      "Ritonavir's thiazole nitrogen ligates the heme iron directly (N5–Fe = 2.225 Å; ChEMBL340 Ki = 100 nM, kinact = 0.228 min⁻¹), driving Simvastatin AUCR to 12.29× (WT) and 20.00× in AlphaGenome 2 CYP3A4*22 carriers under open Pharmacist SMR hazard H-LTC-02.",
    kpis: [
      { lbl: "Experimental Method", val: "2.00 Å X-Ray (Chain A)" },
      { lbl: "Type-II N5–Fe Bond", val: "2.225 Å (RIT 600)" },
      { lbl: "ChEMBL340 Potency", val: "Ki 100 nM · kinact 0.228/m" },
      { lbl: "Simvastatin AUCR", val: "12.29× WT / 20.00× *22" }
    ],
    cofactorSel: { resn: "HEM", resi: 508 },
    ligandSel: { resn: "RIT", resi: 600 },
    pocketResi: [442, 304, 305, 309, 369, 370, 120, 215],
    focusSel: { resi: [508, 600, 442, 304, 305, 309] },
    bonds: [
      { a: { x: 32.66, y: -21.435, z: 23.755 }, b: { x: 34.146, y: -21.246, z: 25.4 }, color: "#38d6c4", label: "N5–Fe 2.23 Å" },
      { a: { x: 32.66, y: -21.435, z: 23.755 }, b: { x: 31.183, y: -21.862, z: 22.066 }, color: "#ff4f5e", label: "Fe–SG 2.28 Å" }
    ],
    pins: [
      { text: "RIT 600 Type-II N5–Fe (2.23 Å)", pos: { x: 34.15, y: -21.25, z: 25.4 }, bg: "#083a36", border: "#38d6c4" },
      { text: "HEM 508 + CYS442 (Fe–SG 2.28 Å)", pos: { x: 31.18, y: -21.86, z: 22.07 }, bg: "#7f1d2d", border: "#ff4f5e" }
    ],
    annotations: [
      {
        title: "Ritonavir Type-II Thiazole Ligation (RIT 600)",
        badge: "N5–Fe = 2.225 Å",
        color: "#38d6c4",
        desc: "Irreversible-like Type-II iron coordination locking out statin and DOAC clearance (Simvastatin hard hold under H-LTC-02).",
        sel: { resi: [600, 508] }
      },
      {
        title: "Low-Spin Heme–Thiolate Trans-Axis (HEM 508 + CYS442)",
        badge: "Fe–SG = 2.284 Å",
        color: "#ff4f5e",
        desc: "Strong axial N5—Fe—SG trans ligand field shifts ferric d-manifold splitting, demanding multi-reference active-space treatment.",
        sel: { resi: [442, 508] }
      }
    ],
    contacts: [
      ["HEM508 FE — RIT600 N5", "2.225 Å", "Type-II thiazole-iron DDI lock"],
      ["HEM508 FE — CYS442 SG", "2.284 Å", "Trans-axial thiolate coordination"],
      ["Simvastatin AUCR (Rowland–Matin)", "12.29× / 20.00×", "Clinical range 10–30× (Hard Hold)"]
    ]
  },
  {
    id: "4WNU",
    tabLabel: "PDB 4WNU · CYP2D6 + Quinidine",
    dotColor: "#34d399",
    hudTitle: "PDB 4WNU · Human CYP2D6 + Quinidine (2.26 Å X-Ray · OpenCYP-FTQC v1.0)",
    verdictClass: "amber",
    verdictTitle: "Era III–IV Open-Shell Cationic-Pocket FTQC Target (6.02× Procrustes Δ-DF)",
    verdictBody:
      "Anionic active-site roof (GLU216 + ASP301) anchors cationic cardiovascular substrates and quinidine (QDN602 O1–GLU216 OE2 = 2.763 Å), generating a +25.6 MV/cm axial pocket electric field in PySCF 2.15 QM/MM while SVD Procrustes orbital alignment compresses the difference-Hamiltonian 1-norm 6.02× (13.86 → 2.30 Ha).",
    kpis: [
      { lbl: "Experimental Method", val: "2.26 Å X-Ray (Chain A)" },
      { lbl: "GLU216 H-Bond Lock", val: "2.763 Å (QDN O1–OE2)" },
      { lbl: "Procrustes Δ-DF Cut", val: "6.02× (13.86 → 2.30 Ha)" },
      { lbl: "ChEMBL289 PBPK", val: "Metoprolol 3.68× / 6.57×" }
    ],
    cofactorSel: { resn: "HEM", resi: 601 },
    ligandSel: { resn: "QDN", resi: 602 },
    pocketResi: [443, 216, 301, 304, 374, 483],
    focusSel: { resi: [601, 602, 443, 216, 301] },
    bonds: [
      { a: { x: 7.635, y: 26.258, z: 4.051 }, b: { x: 8.375, y: 26.733, z: 6.09 }, color: "#ff4f5e", label: "Fe–SG 2.22 Å" },
      { a: { x: 4.256, y: 25.864, z: -7.817 }, b: { x: 5.423, y: 25.366, z: -10.272 }, color: "#38d6c4", label: "QDN–GLU216 2.76 Å" },
      { a: { x: 6.061, y: 27.876, z: -6.072 }, b: { x: 6.894, y: 32.429, z: -4.882 }, color: "#f4ae42", label: "QDN–ASP301 4.78 Å" }
    ],
    pins: [
      { text: "QDN 602 + GLU216 Salt/H-Bond (2.76 Å)", pos: { x: 4.84, y: 25.62, z: -9.04 }, bg: "#083a36", border: "#38d6c4" },
      { text: "HEM 601 + CYS443 (Fe–SG 2.22 Å · E∥ +25.6 MV/cm)", pos: { x: 8.01, y: 26.5, z: 5.07 }, bg: "#7f1d2d", border: "#ff4f5e" }
    ],
    annotations: [
      {
        title: "Quinidine–GLU216 Ionic/H-Bond Roof (QDN 602 · GLU216)",
        badge: "O1–OE2 = 2.763 Å",
        color: "#38d6c4",
        desc: "Anionic GLU216/ASP301 roof orients basic amines (metoprolol, carvedilol, paroxetine; ChEMBL289 Ki = 41.5 nM) and drives +25.6 MV/cm axial electrostatic polarization.",
        sel: { resi: [602, 216, 301] }
      },
      {
        title: "CYP2D6 Heme–Thiolate Catalytic Core (HEM 601 + CYS443)",
        badge: "Fe–SG = 2.221 Å",
        color: "#ff4f5e",
        desc: "Exported as SHA-256-sealed RC & TS_HAT CAS(9e,9o) QM/MM FCIDUMP files in OpenCYP-FTQC v1.0 with 6.02× Procrustes Δ-DF 1-norm compression.",
        sel: { resi: [443, 601] }
      }
    ],
    contacts: [
      ["HEM601 FE — CYS443 SG", "2.221 Å", "Proximal thiolate heme coordination"],
      ["QDN602 O1 — GLU216 OE2", "2.763 Å", "Key CYP2D6 anionic active-site lock"],
      ["Procrustes Δ-DF 1-Norm Cut", "6.02× (2.30 Ha)", "Shared-pocket TS−RC block encoding"]
    ]
  },
  {
    id: "1R9O",
    tabLabel: "PDB 1R9O · CYP2C9 + Flurbiprofen",
    dotColor: "#f4ae42",
    hudTitle: "PDB 1R9O · Human CYP2C9 + Flurbiprofen (2.00 Å X-Ray · OpenCYP-FTQC v1.0)",
    verdictClass: "amber",
    verdictTitle: "Era III–IV Open-Shell Anionic-Pocket Target (12.61 kcal/mol QM/MM DFT Spread)",
    verdictBody:
      "Cationic ARG108 anchors flurbiprofen's carboxylate (O1–NE = 2.693 Å), positioning C5 4.920 Å from heme Fe. Inside 2,311 Debye–Hückel protein point charges, broken-symmetry UKS scatters across 12.61 kcal/mol (⟨S²⟩_BS = 1.30–2.21) vs spin-pure SC-NEVPT2 + 2.43× Procrustes Δ-DF.",
    kpis: [
      { lbl: "Experimental Method", val: "2.00 Å X-Ray (Chain A)" },
      { lbl: "ARG108 Salt Bridge", val: "2.693 Å (FLP O1–NE)" },
      { lbl: "QM/MM DFT Spread", val: "12.61 kcal/mol (PBE..PBE0)" },
      { lbl: "ChEMBL3397 PBPK", val: "S-Warfarin 2.90× / 4.97×" }
    ],
    cofactorSel: { resn: "HEM", resi: 500 },
    ligandSel: { resn: "FLP", resi: 501 },
    pocketResi: [435, 108, 205, 293, 297, 363],
    focusSel: { resi: [500, 501, 435, 108, 297] },
    bonds: [
      { a: { x: 5.89, y: 24.568, z: -1.058 }, b: { x: 5.733, y: 28.92, z: -3.347 }, color: "#38d6c4", label: "C5–Fe 4.92 Å" },
      { a: { x: 5.89, y: 24.568, z: -1.058 }, b: { x: 6.172, y: 22.248, z: -0.62 }, color: "#ff4f5e", label: "Fe–SG 2.38 Å" },
      { a: { x: 11.869, y: 36.29, z: -2.555 }, b: { x: 14.56, y: 36.288, z: -2.445 }, color: "#f4ae42", label: "FLP–ARG108 2.69 Å" }
    ],
    pins: [
      { text: "FLP 501 C5 → HEM 500 Fe (4.92 Å)", pos: { x: 5.81, y: 26.74, z: -2.2 }, bg: "#083a36", border: "#38d6c4" },
      { text: "ARG108 Cationic Carboxylate Clamp (2.69 Å)", pos: { x: 13.21, y: 36.29, z: -2.5 }, bg: "#3d2b09", border: "#f4ae42" }
    ],
    annotations: [
      {
        title: "Flurbiprofen C5 Oxidation Pose (FLP 501 → HEM 500)",
        badge: "C5–Fe = 4.920 Å",
        color: "#38d6c4",
        desc: "Productive 4'-hydroxylation pose where QM/MM broken-symmetry DFT functional choice shifts the barrier by 12.61 kcal/mol (PBE 26.09 vs B3LYP 38.70 kcal/mol).",
        sel: { resi: [500, 501] }
      },
      {
        title: "Cationic ARG108 Salt-Bridge Anchor (ARG108 · FLP 501)",
        badge: "O1–NE = 2.693 Å",
        color: "#f4ae42",
        desc: "Electrostatic clamp governing NSAID, S-warfarin (AF anticoagulation), and glimepiride (T2D) clearance under CYP2C9 *2/*3 pharmacogenomics.",
        sel: { resi: [108, 501] }
      }
    ],
    contacts: [
      ["FLP501 O1 — ARG108 NE", "2.693 Å", "Cationic carboxylate salt-bridge lock"],
      ["FLP501 C5 — HEM500 FE", "4.920 Å", "Aromatic C–H abstraction locus"],
      ["HEM500 FE — CYS435 SG", "2.378 Å", "OpenCYP-FTQC CAS(9e,9o) FCIDUMP"]
    ]
  },
  {
    id: "1TQN",
    tabLabel: "PDB 1TQN · Resting CYP3A4",
    dotColor: "#a78bfa",
    hudTitle: "PDB 1TQN · Resting Open-Shell Human CYP3A4 (2.05 Å X-Ray · Section 4.3)",
    verdictClass: "amber",
    verdictTitle: "Era III–IV Open-Shell Benchmark (+47.7 mHa RCCSD(T) Spin-Gap Failure)",
    verdictBody:
      "On identical H_CAS Hamiltonians in PySCF 2.15, single-reference RCCSD(T) breaks down on open-shell CYP3A4 Compound I (+47.7 mHa = +30.0 kcal/mol Quartet–Doublet error, 29.8× chemical accuracy; ⟨S²⟩_UHF = 1.710 vs 0.750), while classical FCI hits >1 TiB at M ≥ 22.",
    kpis: [
      { lbl: "Experimental Method", val: "2.05 Å X-Ray (Chain A)" },
      { lbl: "Axial Fe–S Bond", val: "2.355 Å (CYS442 SG)" },
      { lbl: "RCCSD(T) Spin Error", val: "+47.7 mHa (29.8× Chem Acc)" },
      { lbl: "DF-QPE Logical Qubits", val: "75L (26o) – 141L (58o)" }
    ],
    cofactorSel: { resn: "HEM", resi: 508 },
    ligandSel: null,
    pocketResi: [442, 304, 305, 309, 369, 370],
    focusSel: { resi: [508, 442, 304, 305, 309] },
    bonds: [
      { a: { x: -15.846, y: -23.032, z: -11.293 }, b: { x: -13.59, y: -23.609, z: -11.643 }, color: "#ff4f5e", label: "Fe–SG 2.36 Å" }
    ],
    pins: [
      { text: "Open-Shell HEM 508 + CYS442 (2.36 Å)", pos: { x: -14.72, y: -23.32, z: -11.47 }, bg: "#7f1d2d", border: "#ff4f5e" },
      { text: "Distal Promiscuous Cavity (1,386 Å³)", pos: { x: -17.2, y: -20.4, z: -10.8 }, bg: "#2e1d59", border: "#a78bfa" }
    ],
    annotations: [
      {
        title: "Open-Shell Fe(III)-Heme-Thiolate Center (HEM 508 + CYS442)",
        badge: "Fe–SG = 2.355 Å",
        color: "#ff4f5e",
        desc: "Frontier natural orbital occupations (1.434, 1.012, 0.548) and bipartite entropy S_A|B = 1.329 nats defeat single-reference coupled-cluster.",
        sel: { resi: [442, 508] }
      },
      {
        title: "Unliganded Distal Polypharmacy Cavity (PHE304–THR309)",
        badge: "M ≥ 22 > 1 TiB FCI",
        color: "#a78bfa",
        desc: "Accommodates statins, CCBs, DOACs, and macrolides across NCL multimorbid care plans.",
        sel: { resi: [304, 305, 309, 369, 370, 508] }
      }
    ],
    contacts: [
      ["HEM508 FE — CYS442 SG", "2.355 Å", "Five-coordinate ferric resting state"],
      ["UHF Spin Contamination ⟨S²⟩", "1.710 vs 0.750", "3-unpaired-electron triradical mixing"],
      ["Exact FCI Memory Wall", "> 1.00 TiB at M ≥ 22", "10²² TiB at 58 active orbitals"]
    ]
  },
  {
    id: "1O86",
    tabLabel: "PDB 1O86 · ACE + Lisinopril (Zn²⁺)",
    dotColor: "#38d6c4",
    hudTitle: "PDB 1O86 · Human ACE + Lisinopril Zn²⁺ (2.00 Å X-Ray · Closed-Shell Classical Control)",
    verdictClass: "",
    verdictTitle: "Era I–II Classical Single-Reference Control (|RCCSD(T)−FCI| ≤ 0.0154 mHa)",
    verdictBody:
      "Honest negative control (Section 4.3): because catalytic Zn²⁺ is closed-shell 3d¹⁰ (⟨S²⟩ = 0.000, T₁ = 0.024, S_A|B = 0.256 nats), classical RCCSD(T) stays 104× inside 1.6 mHa chemical accuracy — proving no FTQC advantage is needed for static Zn²⁺ ACE binding.",
    kpis: [
      { lbl: "Experimental Method", val: "2.00 Å X-Ray (Chain A)" },
      { lbl: "Zn²⁺–Lisinopril Bond", val: "2.141 Å (ZN701–LPR O3)" },
      { lbl: "|RCCSD(T) − FCI|", val: "≤ 0.0154 mHa (104× Acc)" },
      { lbl: "NCL Clinical Target", val: "Outcome #23 BP Control" }
    ],
    cofactorSel: { resn: "ZN", resi: 701 },
    ligandSel: { resn: "LPR", resi: 702 },
    pocketResi: [383, 387, 411, 354, 511, 520, 523],
    focusSel: { resi: [701, 702, 383, 387, 411] },
    bonds: [
      { a: { x: 43.821, y: 38.24, z: 46.712 }, b: { x: 41.939, y: 37.283, z: 47.069 }, color: "#38d6c4", label: "Zn–O3 2.14 Å" },
      { a: { x: 43.821, y: 38.24, z: 46.712 }, b: { x: 45.075, y: 37.341, z: 45.381 }, color: "#a78bfa", label: "HIS383 2.04 Å" },
      { a: { x: 43.821, y: 38.24, z: 46.712 }, b: { x: 44.928, y: 39.14, z: 48.213 }, color: "#a78bfa", label: "HIS387 2.07 Å" },
      { a: { x: 43.821, y: 38.24, z: 46.712 }, b: { x: 43.226, y: 39.598, z: 45.376 }, color: "#a78bfa", label: "GLU411 2.00 Å" }
    ],
    pins: [
      { text: "Zn²⁺ 701 + Lisinopril LPR 702 (2.14 Å)", pos: { x: 42.88, y: 37.76, z: 46.89 }, bg: "#083a36", border: "#38d6c4" },
      { text: "HEXXH+E Triad (HIS383/387 · GLU411)", pos: { x: 44.41, y: 38.69, z: 46.32 }, bg: "#3d2b09", border: "#f4ae42" }
    ],
    annotations: [
      {
        title: "Closed-Shell 3d¹⁰ Zn²⁺ (701) + Lisinopril (LPR 702)",
        badge: "Zn–O3 = 2.141 Å",
        color: "#38d6c4",
        desc: "Carboxylate oxygen O3 coordinates Zn²⁺ at 2.141 Å with 2.556 Å pocket clearance and 0 clashes < 2.0 Å; solved classically to 0.015 mHa.",
        sel: { resi: [701, 702] }
      },
      {
        title: "HEXXH+E Catalytic Triad (HIS383 · HIS387 · GLU411)",
        badge: "2.00–2.07 Å",
        color: "#f4ae42",
        desc: "Tetrahedral zinc coordination scaffold for first-line NCL Hypertension (Outcome #23) and CKD nephroprotection.",
        sel: { resi: [383, 387, 411, 701] }
      }
    ],
    contacts: [
      ["ZN701 — LPR702 O3", "2.141 Å", "Primary carboxyalkyl inhibitor bond"],
      ["OpenCYP-FTQC QM/MM |CC − FCI|", "0.00566 mHa", "def2-SVP + 2,945 MM charges (T₁=0.0038)"],
      ["ZN701 — HIS383 / HIS387 NE2", "2.038 / 2.071 Å", "HEXXH motif histidine coordination"]
    ]
  },
  {
    id: "1N9V",
    tabLabel: "PDB 1N9V · Angiotensin II (NMR)",
    dotColor: "#60a5fa",
    hudTitle: "PDB 1N9V · Human Angiotensin II Octapeptide DRVYIHPF (Solution NMR · 8q QProtSim)",
    verdictClass: "",
    verdictTitle: "8-Qubit Residue-Level Solvation Benchmark (Classical Statevector Exact Today)",
    verdictBody:
      "Solution NMR conformer 1 of human Angiotensin II (ASP1–ARG2–VAL3–TYR4–ILE5–HIS6–PRO7–PHE8), mapped to an 8-qubit solvated Ising/XY Hamiltonian (Section 4.2, Figure 3b) peaking at N-terminal I(D1:R2) = 0.1115 bits and C-terminal I(H6:P7) = 0.1041 bits.",
    kpis: [
      { lbl: "Experimental Method", val: "Solution NMR (Model 1)" },
      { lbl: "Peptide Sequence", val: "D1-R2-V3-Y4-I5-H6-P7-F8" },
      { lbl: "Peak Mutual Info", val: "I(D1:R2) = 0.1115 bits" },
      { lbl: "C-Terminal Turn", val: "I(H6:P7) = 0.1041 bits" }
    ],
    cofactorSel: null,
    ligandSel: { resi: [1, 2] },
    pocketResi: [3, 4, 5, 6, 7, 8],
    focusSel: { resi: [1, 2, 3, 4, 5, 6, 7, 8] },
    bonds: [],
    pins: [
      { text: "ASP1–ARG2 N-Terminus (0.1115 bits)", pos: null, sel: { resi: [1, 2] }, bg: "#083a36", border: "#38d6c4" },
      { text: "HIS6–PRO7–PHE8 C-Turn (0.1041 bits)", pos: null, sel: { resi: [6, 7, 8] }, bg: "#3d2b09", border: "#f4ae42" }
    ],
    annotations: [
      {
        title: "N-Terminal Salt-Bridge Pair (ASP1 · ARG2)",
        badge: "I = 0.1115 bits",
        color: "#38d6c4",
        desc: "Highest pairwise quantum mutual information across the 8-qubit solvated Angiotensin II conformational ensemble.",
        sel: { resi: [1, 2] }
      },
      {
        title: "C-Terminal Vasoconstrictor Turn (HIS6 · PRO7 · PHE8)",
        badge: "I = 0.1041 bits",
        color: "#f4ae42",
        desc: "Aromatic C-terminal motif recognized by AT1R and generated via ACE cleavage.",
        sel: { resi: [6, 7, 8] }
      }
    ],
    contacts: [
      ["D1 — R2 Pairwise I(i:j)", "0.1115 bits", "Peak N-terminal electrostatic coupling"],
      ["H6 — P7 Pairwise I(i:j)", "0.1041 bits", "Proline-turn conformational correlation"],
      ["R2 — V3 / V3 — Y4", "0.0946 / 0.0923 bits", "Central β-strand-like peptide core"]
    ]
  }
];

function extractChainAModel1(rawPdb) {
  const out = [];
  let inModel = false;
  let atomCount = 0;
  const lines = rawPdb.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const ln = lines[i];
    if (ln.startsWith("MODEL ")) {
      if (inModel) break;
      inModel = true;
      continue;
    }
    if (ln.startsWith("ENDMDL") && inModel) break;
    if (ln.startsWith("ATOM  ") || ln.startsWith("HETATM")) {
      const ch = ln.slice(21, 22).trim();
      if (ch && ch !== "A") continue;
      const resn = ln.slice(17, 20).trim();
      if (resn === "HOH" || resn === "DMS" || resn === "CL" || resn === "GOL") continue;
      out.push(ln);
      atomCount++;
    } else if (ln.startsWith("CONECT")) {
      out.push(ln);
    }
  }
  out.push("END");
  return { pdbText: out.join("\n"), atomCount };
}

function initStructureViewer() {
  const stageEl = document.getElementById("mol-viewer-stage");
  const tabsEl = document.getElementById("mol-tabs");
  const inspectorEl = document.getElementById("mol-inspector");
  if (!stageEl || !tabsEl || !inspectorEl) return;

  let viewer = null;
  let currentIdx = 0;
  let currentStyle = "cartoon_pocket";
  let showLabels = true;
  let spinning = false;
  const pdbCache = new Map();

  // Render Structure Tabs
  MOL_STRUCTURES.forEach((st, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    btn.className = "mol-tab-btn" + (idx === 0 ? " active" : "");
    btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
    btn.innerHTML = `<span class="mol-tab-dot" style="background:${st.dotColor}"></span><span>${st.tabLabel}</span>`;
    btn.addEventListener("click", () => {
      currentIdx = idx;
      tabsEl.querySelectorAll(".mol-tab-btn").forEach((b, j) => {
        b.classList.toggle("active", j === idx);
        b.setAttribute("aria-selected", j === idx ? "true" : "false");
      });
      loadAndRenderStructure(true);
    });
    tabsEl.appendChild(btn);
  });

  function renderInspectorPanel(st) {
    const kpiHtml = st.kpis
      .map(
        k => `<div class="mol-kpi-cell"><div class="mk-lbl">${k.lbl}</div><div class="mk-val">${k.val}</div></div>`
      )
      .join("");
    const annoHtml = st.annotations
      .map(
        (a, i) => `
        <button type="button" class="mol-anno-card" data-anno-idx="${i}" style="border-left-color:${a.color}">
          <div class="mol-anno-title">
            <span>${a.title}</span>
            <span style="color:${a.color}">${a.badge} ⌖</span>
          </div>
          <div class="mol-anno-desc">${a.desc}</div>
        </button>`
      )
      .join("");
    const rowsHtml = st.contacts
      .map(
        r => `<tr><td style="font-family:var(--font-mono);color:var(--ink)">${r[0]}</td><td style="font-family:var(--font-mono);color:var(--signal);font-weight:700">${r[1]}</td><td style="color:var(--ink-muted)">${r[2]}</td></tr>`
      )
      .join("");

    inspectorEl.innerHTML = `
      <div class="mol-verdict-box ${st.verdictClass}">
        <div style="font-family:var(--font-mono);font-size:0.72rem;font-weight:700;text-transform:uppercase;color:${st.verdictClass === "amber" ? "var(--amber)" : "var(--signal)"};margin-bottom:0.22rem">${st.verdictTitle}</div>
        <div style="color:var(--ink-muted)">${st.verdictBody}</div>
      </div>
      <div class="mol-kpi-grid">${kpiHtml}</div>
      <div>
        <div style="font-family:var(--font-mono);font-size:0.7rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin-bottom:0.45rem">Clickable 3D Active-Site Annotations (Click to Focus)</div>
        <div class="mol-anno-list">${annoHtml}</div>
      </div>
      <div>
        <div style="font-family:var(--font-mono);font-size:0.7rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin-bottom:0.35rem">Verified Crystallographic &amp; Quantum Metrics</div>
        <table class="mol-coord-table">
          <thead><tr><th>Locus / Observable</th><th>Value</th><th>Role</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    `;

    inspectorEl.querySelectorAll("[data-anno-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const a = st.annotations[Number(btn.dataset.annoIdx)];
        if (viewer && a?.sel) {
          viewer.zoomTo(a.sel, 450);
          viewer.render();
        }
      });
    });
  }

  function applyRepresentation(st) {
    if (!viewer) return;
    viewer.setStyle({}, {});
    viewer.removeAllSurfaces();
    viewer.removeAllShapes();
    viewer.removeAllLabels();

    if (currentStyle === "quantum_cluster") {
      viewer.setStyle({}, { line: { color: "#1c363b", opacity: 0.22 } });
      if (st.pocketResi?.length) {
        viewer.setStyle({ resi: st.pocketResi }, { stick: { radius: 0.16, colorscheme: "orangeCarbon" } });
      }
    } else if (currentStyle === "spheres") {
      viewer.setStyle({ hetflag: false }, { cartoon: { color: "#1e4b52", opacity: 0.72, thickness: 0.25 } });
      if (st.pocketResi?.length) {
        viewer.setStyle({ resi: st.pocketResi }, { cartoon: { color: "#1e4b52", opacity: 0.72 }, stick: { radius: 0.15, colorscheme: "orangeCarbon" } });
      }
    } else {
      // cartoon_pocket or pocket_surface
      viewer.setStyle({ hetflag: false }, { cartoon: { color: "spectrum", opacity: 0.84 } });
      if (st.pocketResi?.length) {
        viewer.setStyle(
          { resi: st.pocketResi },
          { cartoon: { color: "spectrum", opacity: 0.84 }, stick: { radius: 0.16, colorscheme: "orangeCarbon" } }
        );
      }
    }

    if (st.cofactorSel) {
      if (st.cofactorSel.resn === "ZN") {
        viewer.setStyle(st.cofactorSel, { sphere: { scale: 0.62, color: "#ff4f5e" } });
      } else {
        viewer.setStyle(
          st.cofactorSel,
          currentStyle === "spheres"
            ? { sphere: { scale: 0.45, colorscheme: "redCarbon" }, stick: { radius: 0.2, colorscheme: "redCarbon" } }
            : { stick: { radius: 0.22, colorscheme: "redCarbon" }, sphere: { scale: 0.28, colorscheme: "redCarbon" } }
        );
        viewer.setStyle({ resn: st.cofactorSel.resn, elem: "Fe" }, { sphere: { scale: 0.58, color: "#ff4f5e" } });
      }
    }

    if (st.ligandSel) {
      viewer.setStyle(
        st.ligandSel,
        currentStyle === "spheres"
          ? { sphere: { scale: 0.52, colorscheme: "cyanCarbon" } }
          : { stick: { radius: 0.24, colorscheme: "cyanCarbon" }, sphere: { scale: 0.28, colorscheme: "cyanCarbon" } }
      );
    }

    if (currentStyle === "pocket_surface") {
      const surfTarget = st.focusSel || {};
      const lib3d = window.$3Dmol || window["3Dmol"];
      if (lib3d?.SurfaceType) {
        viewer.addSurface(
          lib3d.SurfaceType.VDW,
          { opacity: 0.34, color: "#38d6c4" },
          surfTarget,
          surfTarget
        );
      }
    }

    if (showLabels) {
      for (const b of st.bonds || []) {
        viewer.addCylinder({
          start: b.a,
          end: b.b,
          radius: 0.065,
          dashed: true,
          dashLength: 0.18,
          gapLength: 0.14,
          color: b.color,
          fromCap: 1,
          toCap: 1
        });
      }
      for (const p of st.pins || []) {
        const opts = {
          backgroundColor: p.bg,
          backgroundOpacity: 0.88,
          borderColor: p.border,
          borderThickness: 1.2,
          fontColor: "#eef7f5",
          fontSize: 11.5,
          inFront: true,
          showBackground: true
        };
        if (p.pos) {
          opts.position = p.pos;
          viewer.addLabel(p.text, opts);
        } else if (p.sel) {
          viewer.addLabel(p.text, opts, p.sel);
        }
      }
    }

    viewer.render();
  }

  async function loadAndRenderStructure(focusPocket = true) {
    const st = MOL_STRUCTURES[currentIdx];
    renderInspectorPanel(st);

    const hudTitle = document.getElementById("mol-hud-title");
    if (hudTitle) hudTitle.textContent = st.hudTitle;
    const dlBtn = document.getElementById("mol-dl-pdb");
    if (dlBtn) {
      dlBtn.href = `structures/${st.id}.pdb`;
      dlBtn.setAttribute("download", `${st.id}.pdb`);
      dlBtn.textContent = `⬇ ${st.id}.pdb`;
    }
    const rcsbLink = document.getElementById("mol-rcsb-link");
    if (rcsbLink) rcsbLink.href = `https://www.rcsb.org/structure/${st.id}`;

    if (!viewer) return;

    const loadingMsg = document.getElementById("mol-loading-msg");
    try {
      let parsed = pdbCache.get(st.id);
      if (!parsed) {
        if (loadingMsg) loadingMsg.style.display = "block";
        const resp = await fetch(`structures/${st.id}.pdb`);
        const raw = await resp.text();
        parsed = extractChainAModel1(raw);
        pdbCache.set(st.id, parsed);
      }
      if (loadingMsg) loadingMsg.style.display = "none";

      const countEl = document.getElementById("mol-atom-count");
      if (countEl) countEl.textContent = `Chain A · ${parsed.atomCount.toLocaleString()} heavy atoms`;

      viewer.removeAllModels();
      viewer.removeAllSurfaces();
      viewer.removeAllShapes();
      viewer.removeAllLabels();
      viewer.addModel(parsed.pdbText, "pdb");
      applyRepresentation(st);

      if (focusPocket && st.focusSel) {
        viewer.zoomTo(st.focusSel, 350);
      } else {
        viewer.zoomTo({}, 350);
      }
      viewer.spin(spinning ? "y" : false);
      viewer.render();
    } catch (err) {
      if (loadingMsg) {
        loadingMsg.style.display = "block";
        loadingMsg.textContent = `Unable to load structures/${st.id}.pdb: ${err.message}`;
      }
    }
  }

  // Toolbar Bindings
  document.querySelectorAll("[data-mol-style]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-mol-style]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentStyle = btn.dataset.molStyle;
      applyRepresentation(MOL_STRUCTURES[currentIdx]);
    });
  });

  document.getElementById("mol-focus-pocket-btn")?.addEventListener("click", () => {
    const st = MOL_STRUCTURES[currentIdx];
    if (viewer && st.focusSel) {
      viewer.zoomTo(st.focusSel, 400);
      viewer.render();
    }
  });

  document.getElementById("mol-focus-full-btn")?.addEventListener("click", () => {
    if (viewer) {
      viewer.zoomTo({}, 400);
      viewer.render();
    }
  });

  const lblBtn = document.getElementById("mol-toggle-labels-btn");
  lblBtn?.addEventListener("click", () => {
    showLabels = !showLabels;
    lblBtn.setAttribute("aria-pressed", showLabels ? "true" : "false");
    lblBtn.textContent = showLabels ? "🏷 Annotations: ON" : "🏷 Annotations: OFF";
    applyRepresentation(MOL_STRUCTURES[currentIdx]);
  });

  const spinBtn = document.getElementById("mol-spin-btn");
  spinBtn?.addEventListener("click", () => {
    spinning = !spinning;
    spinBtn.setAttribute("aria-pressed", spinning ? "true" : "false");
    spinBtn.textContent = spinning ? "⏸ Spin: ON" : "🔄 Spin";
    if (viewer) viewer.spin(spinning ? "y" : false);
  });

  document.getElementById("mol-snap-btn")?.addEventListener("click", () => {
    if (!viewer) return;
    const uri = viewer.pngURI();
    const a = document.createElement("a");
    a.href = uri;
    a.download = `Quantum_LTC_${MOL_STRUCTURES[currentIdx].id}_3D.png`;
    a.click();
  });

  const shellEl = document.getElementById("mol-viewer-shell");
  document.getElementById("mol-fullscreen-btn")?.addEventListener("click", () => {
    if (!shellEl) return;
    if (!document.fullscreenElement) {
      shellEl.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });
  document.addEventListener("fullscreenchange", () => {
    setTimeout(() => viewer && viewer.resize(), 120);
  });

  renderInspectorPanel(MOL_STRUCTURES[0]);

  function mount3DMol() {
    const lib3d = window.$3Dmol || window["3Dmol"];
    if (viewer || !lib3d) return;
    const loadingMsg = document.getElementById("mol-loading-msg");
    if (loadingMsg) loadingMsg.style.display = "none";
    viewer = lib3d.createViewer(stageEl, {
      backgroundColor: "#060d0f",
      antialias: true
    });
    loadAndRenderStructure(true);
    window.addEventListener("resize", () => viewer && viewer.resize());
  }

  let tries = 0;
  const poll = setInterval(() => {
    tries++;
    if (window.$3Dmol || window["3Dmol"]) {
      clearInterval(poll);
      mount3DMol();
    } else if (tries > 80) {
      clearInterval(poll);
    }
  }, 60);
  mount3DMol();
}

async function boot() {
  if (typeof window === "undefined") return;
  initNav();
  initPdfReader();
  initStructureViewer();
  initEraSimulator();
  initBlochAndDisCoPy();
  const [dataRes, weightsRes] = await Promise.all([
    fetch("assets/data.json").then(r => r.json()),
    fetch("receipts/qltcmlm_weights.json").then(r => r.json())
  ]);
  PORTAL_DATA = dataRes;
  QLTC_WEIGHTS = weightsRes;
  initQLTCMLMSimulator();
  initChartsAndLightbox();
  initKnowledgeGraph();
  initTablesAndCitations();
}

if (typeof window !== "undefined") {
  boot();
}
