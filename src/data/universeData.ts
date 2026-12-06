export type MonolithVisualKind =
  | 'scan-gauge'
  | 'heatmap'
  | 'orbital-rings'
  | 'wireframe-core'
  | 'clinical-matrix'
  | 'tactical-grid';

export type CredFilterTab = 'all' | 'internships-hackathons' | 'ai-ml' | 'industry';

export interface UniverseProject {
  id: string;
  indexLabel: string;
  eyebrow: string;
  titleRegular: string;
  titleItalic: string;
  description: string;
  tags: string[];
  visualKind: MonolithVisualKind;
  metricValue: string;
  metricLabel: string;
  align: 'left' | 'right';
  previewKind: 'iframe' | 'clinical-risk' | 'vision-lab';
  previewUrl?: string;
  liveUrl?: string;
  githubUrl: string;
  quickRoutes?: Array<{ label: string; url: string }>;
}

export interface ToolkitCategory {
  id: string;
  index: string;
  label: string;
  items: string[];
}

export interface NumberBarItem {
  id: string;
  value: string;
  label: string;
  heightFactor: number;
}

export interface ExperienceRole {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  credentialId?: string;
  badge?: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface JourneyMilestone {
  id: string;
  indexLabel: string;
  year: string;
  role: string;
  org: string;
  meta: string;
}

export interface UniverseCredential {
  id: string;
  issuer: string;
  title: string;
  category: Exclude<CredFilterTab, 'all'>;
  year: string;
  credentialId?: string;
  highlight?: string;
  badgeImage?: string;
  citationSummary: string;
  linkedinPostUrl?: string;
  linkedinPostLabel?: string;
  verifyUrl?: string;
  additionalLinks?: Array<{ label: string; url: string }>;
}

export function resolveAssetUrl(path: string): string {
  if (!path || /^(https?:)?\/\//i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  if (base === './' || base === '.') return `./${clean}`;
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}

export interface AboutDossier {
  eyebrow: string;
  headlineRegular: string;
  headlineItalic: string;
  paragraphs: string[];
  facts: Array<{ label: string; value: string }>;
  pillars: Array<{ title: string; detail: string }>;
}

export const ABOUT_PROFILE: AboutDossier = {
  eyebrow: '(01B) ABOUT ME · WHO I AM',
  headlineRegular: 'Engineering with',
  headlineItalic: 'clarity & curiosity.',
  paragraphs: [
    'I am Yash Pardeshi, a Computer Science undergraduate at Medicaps University, Indore (80.2% cumulative score), building at the intersection of Generative AI, Computer Vision, and interactive 3D WebGL systems.',
    'Across three technical internships at Bharat Space Education Research Centre (BSERC) — earning an AI Tech Intern certification and a Top-Cohort Letter of Recommendation for a 60 FPS MATLAB-validated UAV simulator — plus national rounds at ISRO Bharatiya Antariksh Hackathon 2026 and Smart India Hackathon (Top 100 / 300+ teams), I focus on software that holds up cleanly in real-world use.',
  ],
  facts: [
    { label: 'DEGREE', value: 'B.Tech CSE · Medicaps University (2025–2029)' },
    { label: 'CORE FOCUS', value: 'Generative AI · OpenCV · Three.js / WebGL' },
    { label: 'RECOGNITION', value: 'BSERC Top-Cohort LoR · SIH Top 100 · ISRO BAH 26' },
    { label: 'LOCATION', value: 'Indore, MP, India · Open to Internships & SWE/AI Roles' },
  ],
  pillars: [
    {
      title: 'Research to Runtime',
      detail: 'Turning academic papers and MATLAB solvers into fast interactive browser and Streamlit deployments.',
    },
    {
      title: 'Offline-First Craft',
      detail: 'Shipping self-contained 100% local tools with strict CSP policies and clean user telemetry.',
    },
    {
      title: 'Visual Precision',
      detail: 'Pairing spatial 3D graphics with readable typography, responsiveness, and tactile motion.',
    },
  ],
};

export const PROFILE = {
  monogram: 'Y.',
  fullName: 'YASH PARDESHI',
  roleTitle: 'Full-Stack & AI/ML Developer',
  cornerRightTop: 'AI SYSTEMS · INTERFACES',
  cornerRightBottom: 'Indore — 2026',
  portrait: '/assets/yash-portrait-cosmic.png',
  resumePdf: '/assets/Yash_Pardeshi_Resume_Photo_2026.pdf',
  cvPdf: '/assets/Yash_Pardeshi_CV_2026.pdf',
  email: 'varunpardeshi3264@gmail.com',
  location: 'Indore, MP, India',
  github: 'https://github.com/varun3264-pardeshi',
  linkedin: 'https://www.linkedin.com/in/yash-pardeshi-84898b37a/',
};

export const UNIVERSE_PROJECTS: UniverseProject[] = [
  {
    id: 'everyday-toolkit',
    indexLabel: '01 / 06',
    eyebrow: 'WEB · OFFLINE SUITE',
    titleRegular: 'Everyday',
    titleItalic: 'Toolkit',
    description:
      '17 self-contained browser tools and 6 Chrome extensions running 100% locally with strict CSP security, SHA-256 PIN lock, and instant offline execution.',
    tags: ['JAVASCRIPT', 'OFFLINE PWA', 'PDF-LIB', 'CSP', 'CHROME EXT'],
    visualKind: 'scan-gauge',
    metricValue: '23',
    metricLabel: 'LIVE BUILDS',
    align: 'right',
    previewKind: 'iframe',
    previewUrl: 'https://varun3264-pardeshi.github.io/offline-digital-tools/',
    liveUrl: 'https://varun3264-pardeshi.github.io/offline-digital-tools/',
    githubUrl: 'https://github.com/varun3264-pardeshi/offline-digital-tools',
    quickRoutes: [
      { label: 'Live GitHub Site', url: 'https://varun3264-pardeshi.github.io/offline-digital-tools/' },
      { label: 'Local Bundle Hub', url: '/demos/toolkit/index.html' },
      { label: 'PDF Studio', url: '/demos/toolkit/project-01-pdf-studio/index.html' },
      { label: 'Photo Fixer', url: '/demos/toolkit/project-02-form-photo-fixer/index.html' },
      { label: 'Resume Builder', url: '/demos/toolkit/project-03-resume-builder/index.html' },
    ],
  },
  {
    id: 'cd-uav-3d',
    indexLabel: '02 / 06',
    eyebrow: '3D · AEROSPACE',
    titleRegular: 'Delta-Wing',
    titleItalic: 'Simulator',
    description:
      '25-state aerodynamic trim solver and 60 FPS WebGL flight simulator for a 3.50 kg UAV ((L/D)_max = 8.16) validated against MATLAB baselines (<0.5% delta).',
    tags: ['THREE.JS', 'WEBGL', 'MATLAB', 'FASTAPI', 'CFD SHADERS'],
    visualKind: 'heatmap',
    metricValue: '60 FPS',
    metricLabel: 'BSERC LoR',
    align: 'left',
    previewKind: 'iframe',
    previewUrl: 'https://varun3264-pardeshi.github.io/Cropped-Delta-UAV-Analysis/index.html',
    liveUrl: 'https://varun3264-pardeshi.github.io/Cropped-Delta-UAV-Analysis/index.html',
    githubUrl: 'https://github.com/varun3264-pardeshi/Cropped-Delta-UAV-Analysis',
  },
  {
    id: 'antariksh-sankalp',
    indexLabel: '03 / 06',
    eyebrow: 'AI · SATELLITE VISION',
    titleRegular: 'Antariksh',
    titleItalic: 'Sankalp',
    description:
      '3-stage PyTorch & OpenCV thermal infrared satellite enhancement pipeline built for ISRO Bharatiya Antariksh Hackathon 2026 (87.3% terrain scan accuracy).',
    tags: ['PYTHON', 'PYTORCH', 'OPENCV', 'STREAMLIT', 'THERMAL IR'],
    visualKind: 'orbital-rings',
    metricValue: '87.3%',
    metricLabel: 'ISRO BAH 26',
    align: 'right',
    previewKind: 'iframe',
    previewUrl: 'https://varun3264-pardeshi.github.io/project-iSRO-/',
    liveUrl: 'https://varun3264-pardeshi.github.io/project-iSRO-/',
    githubUrl: 'https://github.com/varun3264-pardeshi/project-iSRO-',
  },
  {
    id: 'military-intel-ai',
    indexLabel: '04 / 06',
    eyebrow: 'BSERC · LIVE STREAMLIT',
    titleRegular: 'Tactical',
    titleItalic: 'Threat AI',
    description:
      'Live deployed AI-Based Military Intelligence & Threat Analysis platform for automated surveillance interpretation, anomaly detection, and tactical threat scoring.',
    tags: ['PYTHON', 'OPENCV', 'STREAMLIT', 'COMPUTER VISION', 'LIVE APP'],
    visualKind: 'tactical-grid',
    metricValue: 'LIVE',
    metricLabel: 'STREAMLIT',
    align: 'left',
    previewKind: 'iframe',
    previewUrl: 'https://varun3264-pardeshi-ai-based-military-intelligence-an-app-lnvm5n.streamlit.app/?embed=true',
    liveUrl: 'https://varun3264-pardeshi-ai-based-military-intelligence-an-app-lnvm5n.streamlit.app/Home',
    githubUrl: 'https://github.com/varun3264-pardeshi/AI-Based-Military-Intelligence-and-Threat-Analysis',
    quickRoutes: [
      {
        label: 'Live Streamlit Embed',
        url: 'https://varun3264-pardeshi-ai-based-military-intelligence-an-app-lnvm5n.streamlit.app/?embed=true',
      },
    ],
  },
  {
    id: 'web-engine-studio',
    indexLabel: '05 / 06',
    eyebrow: 'ENGINE · RAPIER PHYSICS',
    titleRegular: '3D Web',
    titleItalic: 'Engine',
    description:
      'Browser-based 3D authoring viewport featuring procedural studio lighting, Q/W/E/R gizmos, Rapier WASM rigid-body simulation, and .GLB asset loading.',
    tags: ['REACT 19', 'TYPESCRIPT', 'R3F', 'RAPIER WASM', 'VITEST'],
    visualKind: 'wireframe-core',
    metricValue: 'WASM',
    metricLabel: '3D STUDIO',
    align: 'right',
    previewKind: 'iframe',
    previewUrl: '/demos/3d-web-engine/index.html',
    liveUrl: '/demos/3d-web-engine/index.html',
    githubUrl: 'https://github.com/varun3264-pardeshi',
  },
  {
    id: 'healthcare-360',
    indexLabel: '06 / 06',
    eyebrow: 'ML · CLINICAL BI',
    titleRegular: 'HealthCare',
    titleItalic: '360 Suite',
    description:
      'Clinical risk analytics platform analyzing chronic disease correlations across age, BMI, blood pressure, and cholesterol via Python, FastAPI, and Tableau.',
    tags: ['PYTHON', 'FASTAPI', 'TABLEAU', 'STREAMLIT', 'NUMPY'],
    visualKind: 'clinical-matrix',
    metricValue: 'BI + ML',
    metricLabel: 'PULSEPOINT',
    align: 'left',
    previewKind: 'clinical-risk',
    githubUrl: 'https://github.com/varun3264-pardeshi/Health-Care-360-Smartbrige-project',
  },
];

export const TOOLKIT_CATEGORIES: ToolkitCategory[] = [
  { id: 'languages', index: '01', label: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'MATLAB'] },
  { id: 'frontend', index: '02', label: 'Frontend', items: ['React 19', 'Three.js', 'Motion', 'HTML5', 'CSS3'] },
  { id: 'ai-vision', index: '03', label: 'AI & Vision', items: ['PyTorch', 'OpenCV', 'GenAI', 'LLMs', 'NumPy'] },
  { id: 'sim-3d', index: '04', label: '3D & Sim', items: ['R3F', 'Rapier WASM', 'WebGL2', 'CFD'] },
  { id: 'backend', index: '05', label: 'Data & APIs', items: ['FastAPI', 'Streamlit', 'Tableau', 'PWA'] },
  { id: 'core', index: '06', label: 'Core CS', items: ['DSA', 'OOP', 'Git', 'Vitest'] },
];

export const NUMBER_BARS: NumberBarItem[] = [
  { id: 'tools', value: '23+', label: 'OFFLINE APPS & EXT', heightFactor: 0.78 },
  { id: 'score', value: '80.2%', label: 'B.TECH CSE SCORE', heightFactor: 1.0 },
  { id: 'intern', value: '3x', label: 'BSERC INTERNSHIPS', heightFactor: 0.62 },
  { id: 'certs', value: '17★', label: 'VERIFIED CERTS', heightFactor: 0.54 },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'bserc-ai-tech-intern',
    role: 'AI Tech Intern (Advanced Generative AI)',
    organization: 'Bharat Space Education Research Centre (BSERC)',
    period: 'Oct 2026 – Nov 2026',
    location: 'Remote, India',
    credentialId: 'BSERC-2026-AI-0182',
    badge: 'Featured Role · GenAI',
    summary:
      'Designed structured LLM prompt-engineering workflows and automated generative AI evaluation pipelines across 15+ technical aerospace telemetry modules.',
    highlights: [
      'Engineered deterministic prompt-chaining and verification templates for multi-format technical telemetry synthesis.',
      'Automated structured benchmark checks improving output reliability across aerospace domain evaluation tasks.',
    ],
    stack: ['Python', 'Generative AI', 'LLM Evaluation', 'Prompt Engineering'],
  },
  {
    id: 'bserc-defspace-autumn',
    role: 'Def-Space Autumn Intern — Aerospace & UAV Simulation',
    organization: 'Bharat Space Education Research Centre (BSERC)',
    period: 'Oct 2026 – Nov 2026',
    location: 'Remote, India',
    credentialId: 'BSERC-2026-AI-0216',
    badge: 'Letter of Recommendation',
    summary:
      'Engineered a 25-state aerodynamic trim solver and 60 FPS WebGL flight simulator for a 3.50 kg Cropped Delta Wing UAV validated vs MATLAB.',
    highlights: [
      'Achieved (L/D)_max = 8.16, 28.71 km range, and 41.83 min endurance with <0.5% MATLAB trim velocity variance.',
      'Awarded formal Top-Cohort Letter of Recommendation by BSERC leadership.',
    ],
    stack: ['Three.js', 'WebGL', 'MATLAB', 'Aerodynamics', 'FastAPI'],
  },
  {
    id: 'bserc-defspace-summer',
    role: 'Def-Space Summer Intern — AI & Military Intelligence',
    organization: 'Bharat Space Education Research Centre (BSERC)',
    period: 'Jun 2026 – Aug 2026',
    location: 'Remote, India',
    credentialId: 'BSERC-DSI-2026-1867',
    summary:
      'Built an automated surveillance interpretation, anomaly detection, and tactical threat assessment platform in Python, OpenCV, and Streamlit.',
    highlights: [
      'Shipped live web deployment on Streamlit Cloud featuring real-time threat scoring and computer vision inspection.',
    ],
    stack: ['Python', 'OpenCV', 'Streamlit', 'Computer Vision'],
  },
  {
    id: 'medicaps-mentor',
    role: 'AI/ML Peer Mentor & Hackathon Team Lead',
    organization: 'Medicaps University CS Community',
    period: '2026 – Present',
    location: 'Indore, MP, India',
    badge: 'SIH Top 100 · ISRO BAH',
    summary:
      'Mentored undergraduate engineering peers in Python, PyTorch, OpenCV, and Git workflows across national hackathons.',
    highlights: [
      'Guided student collaborators through SIH 2026 (Top 100 out of 300+ internal teams) and ISRO BAH 2026.',
    ],
    stack: ['Python', 'PyTorch', 'OpenCV', 'Git & GitHub'],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'medicaps',
    indexLabel: '(06) THE JOURNEY — 01',
    year: '2025',
    role: 'B.Tech, Computer Science',
    org: 'Medicaps University, Indore',
    meta: 'JUL 2025 – MAR 2029 · CUMULATIVE SCORE 80.2% · DSA, OOP, DBMS, AI/ML',
  },
  {
    id: 'bserc-summer',
    indexLabel: '(06) THE JOURNEY — 02',
    year: '2026',
    role: 'Def-Space Summer Intern',
    org: 'Bharat Space Education Research Centre',
    meta: 'JUN 2026 – AUG 2026 · AI & MILITARY THREAT ANALYSIS · ID: BSERC-DSI-2026-1867',
  },
  {
    id: 'bserc-autumn',
    indexLabel: '(06) THE JOURNEY — 03',
    year: '2026',
    role: 'AI Tech Intern & UAV Sim LoR',
    org: 'Bharat Space Education Research Centre',
    meta: 'OCT 2026 – NOV 2026 · GENAI & FLIGHT SIM · ID: BSERC-2026-AI-0182 / 0216',
  },
];

export const UNIVERSE_CREDENTIALS: UniverseCredential[] = [
  {
    id: 'bserc-lor',
    issuer: 'BSERC',
    title: 'BSERC Letter of Recommendation + 3x Internships',
    category: 'internships-hackathons',
    year: 'Nov 2026',
    credentialId: 'BSERC-2026-AI-0216',
    highlight: 'Top Cohort LoR',
    citationSummary:
      'Awarded formal Letter of Recommendation among top-performing cohort interns for engineering the 25-state Cropped Delta Wing UAV solver and real-time 60 FPS flight simulator.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7527398447243550720/',
    linkedinPostLabel: 'LinkedIn Post (Autumn Internship)',
    additionalLinks: [
      {
        label: 'Recommendation Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7523952092923875328/',
      },
    ],
  },
  {
    id: 'bserc-ai-tech',
    issuer: 'BSERC',
    title: 'Advanced Generative AI Tech Internship',
    category: 'internships-hackathons',
    year: 'Nov 2026',
    credentialId: 'BSERC-2026-AI-0182',
    citationSummary:
      'Completed remote AI Tech Internship designing structured LLM prompt workflows and evaluation checks across 15+ technical aerospace modules.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7529570519310852096/',
  },
  {
    id: 'bserc-summer',
    issuer: 'BSERC',
    title: 'Def-Space Summer Intern — AI & Military Intelligence',
    category: 'internships-hackathons',
    year: 'Aug 2026',
    credentialId: 'BSERC-DSI-2026-1867',
    citationSummary:
      'Completed 6+ week research internship building automated OpenCV & Python surveillance interpretation and anomaly detection.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7491875420871495680/',
    additionalLinks: [
      {
        label: 'Project Certificate Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7491879670037053440/',
      },
    ],
  },
  {
    id: 'devfest-indore',
    issuer: 'GDG INDORE',
    title: 'Google Developer Groups — DevFest Indore 2026',
    category: 'industry',
    year: 'Nov 2026',
    highlight: 'Community Badge',
    badgeImage: '/assets/devfest-badge.png',
    citationSummary:
      'Official community developer badge holder at Google Developer Groups DevFest Indore 2026.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7530243300067364865/',
  },
  {
    id: 'ms-ai-alg',
    issuer: 'MICROSOFT',
    title: 'Microsoft AI & ML Algorithms & Techniques',
    category: 'ai-ml',
    year: 'Nov 2026',
    credentialId: '2W3TTFPT91ED',
    highlight: 'Microsoft Verified',
    citationSummary:
      'Verified training across supervised and unsupervised machine learning algorithms, model tuning, and evaluation metrics.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7531365342338682880/',
    verifyUrl: 'https://coursera.org/verify/2W3TTFPT91ED',
  },
  {
    id: 'ms-foundations',
    issuer: 'MICROSOFT',
    title: 'Microsoft Foundations of AI & Machine Learning',
    category: 'ai-ml',
    year: 'Nov 2026',
    credentialId: 'SIO2LJL9BIX1',
    citationSummary:
      'Completed Microsoft foundational machine learning curriculum covering feature engineering, pipelines, and responsible AI.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7497164069267972096/',
    verifyUrl: 'https://www.coursera.org/account/accomplishments/records/SIO2LJL9BIX1',
  },
  {
    id: 'ms-genai',
    issuer: 'MICROSOFT',
    title: 'Microsoft Intro to Generative AI & Agents',
    category: 'ai-ml',
    year: 'Nov 2026',
    citationSummary:
      'Completed Microsoft coursework on foundation models, autonomous agent patterns, and applied generative AI workflows.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7487719974317219840/',
  },
  {
    id: 'google-prompting',
    issuer: 'GOOGLE',
    title: 'Google — Discover the Art of Prompting',
    category: 'ai-ml',
    year: 'Nov 2026',
    credentialId: 'B18UZZKRCKRK',
    highlight: 'Google AI Essentials',
    citationSummary:
      'Completed Google AI Essentials certification on systematic prompt design, iteration, constraints, and multimodal reasoning.',
    linkedinPostUrl: 'https://www.linkedin.com/in/yash-pardeshi-84898b37a/details/certifications/',
    linkedinPostLabel: 'View on LinkedIn Certifications',
    verifyUrl: 'https://coursera.org/verify/B18UZZKRCKRK',
  },
  {
    id: 'google-productivity',
    issuer: 'GOOGLE',
    title: 'Google — Maximize Productivity With AI Tools',
    category: 'ai-ml',
    year: 'Nov 2026',
    credentialId: 'FG7CEABH15LJ',
    citationSummary:
      'Applied generative AI workflows for rapid research, documentation synthesis, and software workflow automation.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7533392247246135296/',
    verifyUrl: 'https://coursera.org/verify/FG7CEABH15LJ',
  },
  {
    id: 'google-intro-ai',
    issuer: 'GOOGLE',
    title: 'Google — Introduction to AI',
    category: 'ai-ml',
    year: 'Nov 2026',
    credentialId: 'JB96STWH05T4',
    citationSummary:
      'Verified foundational coursework in neural networks, modern generative AI capabilities, and practical deployment.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7533045537508392960/',
    verifyUrl: 'https://coursera.org/verify/JB96STWH05T4',
  },
  {
    id: 'anthropic',
    issuer: 'ANTHROPIC',
    title: 'Anthropic Claude 101 Verified',
    category: 'ai-ml',
    year: '2026',
    credentialId: '48r7pv7db29v',
    highlight: 'Anthropic Verified',
    citationSummary:
      'Certified by Anthropic in structured Claude reasoning, context grounding, and developer workflow acceleration.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7486384858475327488/',
    verifyUrl: 'https://verify.skilljar.com/c/48r7pv7db29v',
  },
  {
    id: 'isro-bah',
    issuer: 'ISRO',
    title: 'ISRO Bharatiya Antariksh Hackathon 2026',
    category: 'internships-hackathons',
    year: '2026',
    credentialId: '2026H2S06BAH-P36696',
    citationSummary:
      'Official national participant recognition building 3-stage PyTorch & OpenCV thermal infrared satellite enhancement.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7500178512302178304/',
    verifyUrl: 'https://certificate.hack2skill.com/verify/2026H2S06BAH-P36696',
  },
  {
    id: 'sih-2026',
    issuer: 'MEDICAPS SIH',
    title: 'Smart India Hackathon 2026 — Top 100 / 300+ Teams',
    category: 'internships-hackathons',
    year: '2026',
    highlight: 'Top 100 Qualifier',
    citationSummary:
      'Ranked among the Top 100 out of 300+ competing engineering teams in the Medicaps University SIH 2026 internal round.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7511984467570520064/',
  },
  {
    id: 'nasscom-data',
    issuer: 'NASSCOM',
    title: 'NASSCOM AI Data Engineering Analyst',
    category: 'industry',
    year: '2026',
    citationSummary:
      'Completed industry credentialing in data engineering workflows, analytics transformations, and AI readiness.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7486463462945247232/',
  },
  {
    id: 'tata-forage',
    issuer: 'TATA / FORAGE',
    title: '3x Tata Group Forage Job Simulations',
    category: 'industry',
    year: '2026',
    credentialId: 'criD8iNogcMo6udXy',
    citationSummary:
      'Completed Tata Group industry simulations spanning GenAI Powered Data Analytics, Data Visualization, and Cybersecurity.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7480563839667851264/',
    linkedinPostLabel: 'LinkedIn Post (Data Viz)',
    additionalLinks: [
      {
        label: 'GenAI Analytics Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7476972218795675648/',
      },
      {
        label: 'Cybersecurity Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7476969996720619521/',
      },
    ],
  },
  {
    id: 'tcs-ion',
    issuer: 'TCS iON',
    title: 'TCS iON Career Edge & AI Foundation',
    category: 'industry',
    year: '2026',
    credentialId: '279243-33140621-1016',
    citationSummary:
      'Completed TCS iON Career Edge Young Professional & AI Foundation certification.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7530840298923601920/',
    linkedinPostLabel: 'LinkedIn Post (AI Foundation)',
    additionalLinks: [
      {
        label: 'Young Professional Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7497165259850510336/',
      },
    ],
  },
  {
    id: 'cisco-infosys-outskill',
    issuer: 'CISCO · INFOSYS',
    title: 'Cisco Data Science, Infosys Deep Learning & Outskill GenAI',
    category: 'industry',
    year: '2026',
    citationSummary:
      'Completed specialized industry modules covering Cisco Data Science, Infosys Springboard Deep Learning, and Outskill Generative AI.',
    linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7518305031536861184/',
    linkedinPostLabel: 'Infosys Deep Learning Post',
    verifyUrl: 'https://www.credly.com/badges/0e8711b2-ebc4-4b87-9bfb-e63fc05a528e/linked_in_profile',
    additionalLinks: [
      {
        label: 'Cisco Data Science Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7487875706228695040/',
      },
      {
        label: 'Outskill GenAI Post',
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7497162799559856128/',
      },
    ],
  },
];
