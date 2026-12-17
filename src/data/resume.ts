export const site = {
  name: 'Imad Charradi',
  handle: 'damitheswitch',
  role: 'AI Researcher',
  interests: 'AI agents · Longevity research',
  tagline: 'I work on AI and biology, with a focus on aging. I also build multi-agent systems.',
  description:
    "Imad Charradi (@damitheswitch) works on AI, computational biology, aging research, and multi-agent systems. M.Sc. student in AI at Xidian University.",
  location: "Xi'an, China · Morocco",
  email: 'charradiimad7@gmail.com',
  cv: { url: '/Imad_Charradi_CV.pdf', label: 'resume' },
  socials: {
    github: 'https://github.com/damitheswitch',
    linkedin: 'https://www.linkedin.com/in/imad-charradi/',
    kaggle: 'https://www.kaggle.com/imadcharradi',
    huggingface: 'https://huggingface.co/DAMIcn',
    x: 'https://x.com/MARCN3334/',
  },
  community: {
    name: 'AIRMN',
    repo: 'https://github.com/damitheswitch/airmn',
    discord: 'https://discord.gg/w9jkvrNHWy',
  },
};

export const rotatorPhrases = [
  'work on AI and biology.',
  'study aging with computational tools.',
  'build multi-agent systems.',
  'am an AI grad student at Xidian.',
  'shipped therealchina.net.',
  'co-founded AIRMN, an AI community.',
  'am open to research opportunities.',
];

export const heroTerminal = {
  focus: 'AI for biology · aging research · multi-agent evaluation',
  study: 'm.sc. AI @ Xidian',
  status: 'researching AI for biology',
};

export const contactIntro = "I'm open to research collaborations, internships, freelance work, or just a good conversation about multi-agent systems and AI for biology and aging.";

export const about = [
  "I started out studying life sciences in Morocco, switched to computer science in China, and am now doing an M.Sc. in Artificial Intelligence at Xidian University.",
  "I work on AI for biology, aging research, and multi-agent LLM systems. My work spans computational tools, open benchmarks, and empirical studies across epigenetics, longevity pharmacology, spatial transcriptomics, Cell Painting, and collective LLM decision-making.",
  "Before Xidian, I built production AI agent systems in Hangzhou and shipped therealchina.net. I also co-founded AIRMN, a community of 100+ Moroccan AI researchers and builders, where our accepted AAAI TrustAgent Workshop paper started.",
];

export const currently = [
  'AI for Biology & Aging',
  'Epigenetics & Longevity Benchmarks',
  'Multi-Agent Evaluation & Collective Memory',
];

export interface NewsItem {
  // Kept for ordering, not rendered: most items share a month for now.
  date: string;
  text: string;
  url?: string;
}

export const news: NewsItem[] = [
  {
    date: 'Dec 2026',
    text: 'Submitted hidden DNA methylation array reuse manuscript (methylaudit) to Genome Biology.',
    url: 'https://doi.org/10.21203/rs.3.rs-11898022/v2',
  },
  {
    date: 'Dec 2026',
    text: 'Accepted at AAAI TrustAgent Workshop: Rare, Relevant, and Still Wrong (multi-agent LLM memory).',
    url: 'https://huggingface.co/spaces/AIRMN-1/collective-memory-demo',
  },
  {
    date: 'Dec 2026',
    text: 'Released 3 open aging benchmarks (10/10 Kaggle + Hugging Face) and 3 interactive Hugging Face Spaces.',
    url: 'https://huggingface.co/DAMIcn',
  },
  {
    date: 'Oct 2026',
    text: 'Co-founded AIRMN (AI Research Moroccan Network), grown to 100+ active researchers and builders.',
    url: 'https://github.com/damitheswitch/airmn',
  },
];

export const collaboration = {
  label: '07 · collaborate',
  title: 'Hard problems, shared effort.',
  intro: "I'm actively looking for collaborators working on similar research questions in multi-agent systems and AI for biology and aging.",
  invitation: "Let's form a team, pool compute, data, and expertise, and work through hard problems together. If our interests overlap, I'd like to hear what you're exploring and where we could contribute to each other's work.",
  action: 'discuss a research idea →',
  subject: 'Research collaboration',
  communityAction: 'meet researchers in AIRMN ↗',
};

export const projectHeading = 'Built & in progress';

export interface ExperienceItem {
  role: string;
  org: string;
  location: string;
  period: string;
  bullets: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'AI Agent Engineer · E-commerce Automation',
    org: 'Hangzhou Mokelili Technology Co., Ltd.',
    location: 'Hangzhou, China',
    period: 'Jan 2026 - May 2026',
    bullets: [
      'Architected and developed full-stack AI agent systems for e-commerce automation: winning product selection, multi-modal content generation (image, video, text), and automated publishing across platforms.',
      'Built data-driven analytics to measure ad performance and support optimized ad-spend decisions.',
      'Engineered API integration pipelines, web scrapers, and n8n workflows for automated content processing.',
      'Delivered production AI automation for online sellers and cross-border marketers with a small engineering team, managing self-hosting, testing, and deployment end to end.',
    ],
  },
  {
    role: 'Python Engineer Intern · R&D',
    org: 'DRONEMAR Morocco',
    location: 'Casablanca, Morocco',
    period: 'May 2025 - Sep 2025',
    bullets: [
      'Worked on backend development, data processing pipelines, and system integration for autonomous drone operations.',
      'Contributed to the Drone Autonomous Flight monitoring platform as a Python engineer in the R&D department.',
      'Developed features for real-time drone flight monitoring and data analysis systems.',
    ],
  },
  {
    role: 'Information Systems & Data Support Intern',
    org: 'JAD CARROSSERIE',
    location: 'Casablanca, Morocco',
    period: 'Jun 2024 - Sep 2024',
    bullets: [
      'Automated internal workflows and data processing with Python scripts, saving 10+ hours of manual reporting weekly.',
      'Structured and managed MySQL databases for document digitization, querying, and reporting.',
      'Supported digital transformation by modernizing legacy document systems.',
    ],
  },
];

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  url?: string;
  note?: string;
  links?: { label: string; url: string }[];
}

// Ordered strongest first, not by date. The first one gets the featured card.
export const publications: Publication[] = [
  {
    title: 'Hidden reuse of DNA methylation arrays across public datasets can inflate apparent epigenetic clock accuracy',
    authors: ['Imad Charradi', 'Rongfang Wang', 'Zhiguo Zhou'],
    venue: 'Submitted to Genome Biology · Research Square preprint v2',
    year: '2026',
    url: 'https://www.researchsquare.com/article/rs-11898022/v2',
    note: 'An audit of hidden array reuse and its consequences for epigenetic clock evaluation.',
    links: [
      {
        label: 'PDF',
        url: 'https://assets-eu.researchsquare.com/files/rs-11898022/v2_covered_36a61277-e637-48e6-9321-f5dc6e1c7482.pdf',
      },
      { label: 'DOI', url: 'https://doi.org/10.21203/rs.3.rs-11898022/v2' },
      { label: 'Code', url: 'https://github.com/damitheswitch/hidden-replicates-methylation' },
      { label: 'Data', url: 'https://doi.org/10.5281/zenodo.24076744' },
      { label: 'Interactive demo', url: 'https://huggingface.co/spaces/DAMIcn/methylaudit-explorer' },
      { label: 'bio.tools', url: 'https://bio.tools/methylaudit' },
    ],
  },
  {
    title: 'Study provenance shapes compound rankings in worm lifespan prediction benchmarks',
    authors: ['Imad Charradi'],
    venue: 'Submitted to npj Aging · Research Square preprint v2',
    year: '2026',
    url: 'https://www.researchsquare.com/article/rs-11884121/v2',
    links: [
      {
        label: 'PDF',
        url: 'https://assets-eu.researchsquare.com/files/rs-11884121/v2_covered_854ecb92-eab7-464b-9592-c16ea498e2f0.pdf?c=1797409908',
      },
      { label: 'DOI', url: 'https://doi.org/10.21203/rs.3.rs-11884121/v2' },
      { label: 'Code & data', url: 'https://doi.org/10.5281/zenodo.24538122' },
      { label: 'Interactive demo', url: 'https://huggingface.co/spaces/DAMIcn/drugage-explorer' },
      { label: 'Hugging Face', url: 'https://huggingface.co/datasets/DAMIcn/drugage-worm-lifespan-benchmark' },
      { label: 'Kaggle', url: 'https://www.kaggle.com/datasets/imadcharradi/drugage-worm-lifespan-benchmark' },
    ],
  },
  {
    title: 'Rare, Relevant, and Still Wrong: How Memory Fails LLM Group Decisions',
    authors: ['Anouar Imel', 'Imad Charradi', 'Abderrahman Sghir', 'Khalil El Khammar'],
    venue: 'Accepted at AAAI TrustAgent Workshop · arXiv:2610.37624',
    year: '2026',
    url: 'https://arxiv.org/abs/2610.37624',
    note: 'Accepted at the AAAI TrustAgent Workshop. Camera-ready version in preparation.',
    links: [
      { label: 'PDF', url: 'https://arxiv.org/pdf/2610.37624' },
      { label: 'arXiv', url: 'https://arxiv.org/abs/2610.37624' },
      { label: 'Interactive demo', url: 'https://huggingface.co/spaces/AIRMN-1/collective-memory-demo' },
      { label: 'Hugging Face', url: 'https://huggingface.co/papers/2610.37624' },
    ],
  },
];

export interface OpenSourceItem {
  title: string;
  year: string;
  description: string;
  url: string;
  tags: string[];
  links: { label: string; url: string }[];
}

export const openSource: OpenSourceItem[] = [
  {
    title: 'methylaudit',
    year: '2026',
    description:
      'Open-source Python CLI and auditing graph for detecting hidden reused and same-source DNA methylation arrays across public GEO cohorts before epigenetic clock evaluation.',
    url: 'https://github.com/damitheswitch/hidden-replicates-methylation',
    tags: ['Software', 'Epigenetics'],
    links: [
      { label: 'GitHub', url: 'https://github.com/damitheswitch/hidden-replicates-methylation' },
      { label: 'bio.tools', url: 'https://bio.tools/methylaudit' },
      { label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.24075801' },
      { label: 'Interactive demo', url: 'https://huggingface.co/spaces/DAMIcn/methylaudit-explorer' },
    ],
  },
  {
    title: 'drugage-worm-lifespan-benchmark',
    year: '2026',
    description:
      'Study-split, source-annotated C. elegans lifespan benchmark cohorts (Ribeiro, Barardo, Kapsiani, AgeXtend) and parsed DrugAge reference tables for leakage-safe geroprotector ML.',
    url: 'https://huggingface.co/datasets/DAMIcn/drugage-worm-lifespan-benchmark',
    tags: ['Dataset', 'Aging'],
    links: [
      { label: 'Hugging Face', url: 'https://huggingface.co/datasets/DAMIcn/drugage-worm-lifespan-benchmark' },
      { label: 'Kaggle 10/10', url: 'https://www.kaggle.com/datasets/imadcharradi/drugage-worm-lifespan-benchmark' },
      { label: 'Zenodo', url: 'https://doi.org/10.5281/zenodo.24538122' },
      { label: 'Interactive demo', url: 'https://huggingface.co/spaces/DAMIcn/drugage-explorer' },
    ],
  },
  {
    title: 'jump-senescence-audit',
    year: '2026',
    description:
      'Scored perturbation tables across 12,597 ORF genes, 7,974 CRISPR knockouts, and 115,193 compounds from JUMP cpg0016 and PERISCOPE for preregistered senescence morphology evaluation.',
    url: 'https://huggingface.co/datasets/DAMIcn/jump-senescence-audit',
    tags: ['Dataset', 'Cell Painting'],
    links: [
      { label: 'GitHub', url: 'https://github.com/damitheswitch/jump-senescence-audit' },
      { label: 'Hugging Face', url: 'https://huggingface.co/datasets/DAMIcn/jump-senescence-audit' },
      { label: 'Kaggle 10/10', url: 'https://www.kaggle.com/datasets/imadcharradi/jump-senescence-audit' },
    ],
  },
  {
    title: 'liver-mrna-nuclear-retention',
    year: '2026',
    description:
      'Cross-assay spatial transcriptomics benchmark tables comparing nuclear-to-cytoplasmic mRNA density ratios across Xenium 5K, Visium HD (HiVis), bulk fractionation, and SenNet JAX.',
    url: 'https://huggingface.co/datasets/DAMIcn/liver-mrna-nuclear-retention',
    tags: ['Dataset', 'Spatial Transcriptomics'],
    links: [
      { label: 'GitHub', url: 'https://github.com/damitheswitch/liver-mrna-nuclear-retention' },
      { label: 'Hugging Face', url: 'https://huggingface.co/datasets/DAMIcn/liver-mrna-nuclear-retention' },
      { label: 'Kaggle 10/10', url: 'https://www.kaggle.com/datasets/imadcharradi/liver-mrna-nuclear-retention' },
    ],
  },
  {
    title: 'china-universities',
    year: '2026',
    description:
      'Open dataset of 582 Chinese universities: names, location, 985/211 tags, rankings, and crests. 1,200+ downloads across Hugging Face and Kaggle.',
    url: 'https://huggingface.co/datasets/DAMIcn/china-universities',
    tags: ['Dataset'],
    links: [
      { label: 'GitHub', url: 'https://github.com/damitheswitch/china-universities-dataset' },
      { label: 'Hugging Face', url: 'https://huggingface.co/datasets/DAMIcn/china-universities' },
      { label: 'Kaggle 10/10', url: 'https://www.kaggle.com/datasets/imadcharradi/china-universities' },
    ],
  },
];

export interface Award {
  title: string;
  org: string;
  year: string;
  note?: string;
}

export const awards: Award[] = [
  {
    title: 'First-class Huashan Excellence Scholarship',
    org: 'Xidian University',
    year: '2026',
    note: '4 recipients school-wide',
  },
  {
    title: 'Merit-based scholarship',
    org: 'China Jiliang University',
    year: '2022 - 2026',
    note: 'Awarded four years in a row',
  },
];

export interface Project {
  title: string;
  subtitle?: string;
  description: string;
  tags: string[];
  repo?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    title: 'JUMP Senescence Morphology Audit',
    subtitle: 'Cell Painting · Preregistered Audit',
    description:
      'Preregistered evaluation of whether JUMP cpg0016 and PERISCOPE Cell Painting atlases can rank genetic regulators of senescence-like arrest morphology. Found that apoptosis norm dominance, cell-count essentiality, feature pruning, and short assay windows confound both linear and cosine arrest scores.',
    tags: ['Cell Painting', 'Aging', 'Preregistered Audit', 'Python'],
    repo: 'https://github.com/damitheswitch/jump-senescence-audit',
    live: 'https://huggingface.co/datasets/DAMIcn/jump-senescence-audit',
  },
  {
    title: 'Liver mRNA Nuclear Retention Benchmark',
    subtitle: 'Spatial Transcriptomics · Measurement Audit',
    description:
      'Cross-assay benchmark of nuclear-to-cytoplasmic mRNA density ratios in liver across Xenium 5K, Visium HD (HiVis), and bulk fractionation. Audited 3 um perinuclear ring geometry bias, depth thinning vs cytoplasmic loss, and slide-column age confounding in SenNet JAX data.',
    tags: ['Spatial Transcriptomics', 'Xenium', 'Aging', 'Python'],
    repo: 'https://github.com/damitheswitch/liver-mrna-nuclear-retention',
    live: 'https://huggingface.co/datasets/DAMIcn/liver-mrna-nuclear-retention',
  },
  {
    title: 'The Real China (TRC)',
    subtitle: 'Live Product · Passion Project',
    description:
      'Built a live platform where international students can browse 580+ Chinese universities and share reviews without creating an account. Recent work added tools for review authors to manage comments.',
    tags: ['TypeScript', 'Supabase', 'Netlify', 'Full-Stack'],
    repo: 'https://github.com/damitheswitch/therealchina',
    live: 'https://therealchina.net',
  },
  {
    title: 'BrainIB: Replication Audit',
    subtitle: 'Brain Networks · Completed Report',
    description:
      'Completed a replication report on a graph information bottleneck model for brain networks. Compared the released model with simpler baselines and tested how implementation and evaluation choices affected the results.',
    tags: ['Brain Networks', 'Graph Learning', 'Reproducibility', 'PyTorch'],
  },
  {
    title: 'AIRMN',
    subtitle: 'AI Community · Co-Founder',
    description:
      'AI Research Moroccan Network: a global community for AI researchers, students, and engineers connected to Morocco. Co-founded and grown to 100+ active contributors: paper discussions, conference deadline alerts, mentorship, and collaboration across institutions. Our multi-agent LLM paper stemmed from it.',
    tags: ['Community', 'Discord', 'AI Research'],
    repo: 'https://github.com/damitheswitch/airmn',
    live: 'https://discord.gg/w9jkvrNHWy',
  },
  {
    title: 'Traffic Analysis & Vehicle Detection',
    subtitle: 'Undergraduate Thesis',
    description:
      'End-to-end computer vision pipeline for real-time traffic monitoring, multi-object tracking, and rule-violation detection. Fine-tuned custom detection models for vehicle attributes and optimized inference for live video streams.',
    tags: ['PyTorch', 'YOLO', 'OpenCV', 'Python'],
  },
  {
    title: 'AI Agent Platform',
    subtitle: 'Production System',
    description:
      'Production AI agents generating images, videos, and content while orchestrating complex e-commerce workflows through API pipelines, scrapers, and n8n automation.',
    tags: ['Multi-Agent Systems', 'n8n', 'LLMs', 'Python'],
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Languages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'Kotlin', 'C', 'HTML/CSS'],
  },
  {
    label: 'AI, ML & Computer Vision',
    items: ['PyTorch', 'vLLM', 'TensorFlow', 'OpenCV', 'YOLO', 'Scikit-learn', 'XGBoost', 'Feature Engineering'],
  },
  {
    label: 'LLMs & Agent Systems',
    items: ['AI Agent Development', 'Multi-Agent Systems', 'Qwen / Llama / DeepSeek', 'RAG', 'LLM Integration', 'Vector Databases', 'Embeddings', 'Prompt Engineering', 'n8n'],
  },
  {
    label: 'Research Methods',
    items: ['LLM Evaluation', 'Benchmark Design', 'Ablations', 'Bootstrap Statistics'],
  },
  {
    label: 'Backend & Systems',
    items: ['Django', 'Flask', 'REST APIs', 'Microservices', 'System Design', 'Auth & Authorization', 'SQL'],
  },
  {
    label: 'Data & Cloud',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'AWS S3', 'Apache Spark', 'Hadoop'],
  },
  {
    label: 'DevOps & Infra',
    items: ['Docker', 'Docker Compose', 'Linux', 'Nginx', 'Git', 'Bash', 'CI/CD'],
  },
];

export interface Education {
  school: string;
  degree: string;
  period: string;
  details?: string;
}

export const education: Education[] = [
  {
    school: 'Xidian University · Xi’an, China',
    degree: 'M.Sc. Artificial Intelligence and Technology',
    period: 'Sep 2026 - Jul 2029',
    details: 'Graduate research student in the School of AI.',
  },
  {
    school: 'China Jiliang University · Hangzhou, China',
    degree: 'B.Eng. Computer Science and Technology',
    period: 'Sep 2022 - Jun 2026',
    details: 'GPA 86.3%. Merit-based scholarship awarded 4 years in a row.',
  },
  {
    school: 'Ibn Zohr University · CUAM, Ait Melloul, Morocco',
    degree: 'Undergraduate studies in Life Sciences',
    period: '2020 - 2022',
    details: 'Attended into the fourth semester of the second year; withdrew with no degree awarded. This coursework gave me a foundation in biology that informs my current research.',
  },
];

export const certificates = [
  { name: 'Machine Learning Specialization', issuer: 'Coursera · Andrew Ng', date: 'Jul 2026' },
  { name: 'Intermediate Machine Learning', issuer: 'Kaggle', date: 'Sep 2025' },
  { name: 'Back-End Web Development and Foundations', issuer: 'ALX Academy', date: 'Apr 2025' },
  { name: 'Seminar on Quality Infrastructure Construction and Connectivity', issuer: 'SAMRDRC · Certificate of Achievement', date: '2024' },
  { name: 'Responsive Web Design', issuer: 'freeCodeCamp', date: 'Aug 2024' },
  { name: 'Open P-TECH for Africa', issuer: 'INJAZ Al-Maghrib · Junior Achievement Worldwide', date: '2021' },
];

export const languages = [
  { name: 'Arabic', code: 'ar', level: 'Native' },
  { name: 'English', code: 'en', level: 'C1' },
  { name: 'French', code: 'fr', level: 'B2' },
  { name: 'Mandarin', code: 'zh', level: 'HSK 3' },
];

export const volunteering = [
  {
    role: 'Officer · Liaison Department',
    org: 'International Student Union · Xidian University',
    period: 'Nov 2026 - Present',
    description: 'Coordinate communication and outreach between international students, university offices, and partner organizations at Xidian University.',
  },
  {
    role: 'Co-Founder',
    org: 'AIRMN · AI Research Moroccan Network',
    period: 'Oct 2026 - Present',
    description: 'Online community for AI researchers connected to Morocco. Grew it to 100+ active contributors; the multi-agent LLM paper stemmed from a collaboration within it.',
  },
  {
    role: 'Project Leader',
    org: 'ENACTUS · Faculté des Sciences Appliquées Ait Melloul',
    period: 'Sep 2020 - Jun 2022',
    description: 'Led economic empowerment initiatives, guiding cross-functional student teams to deploy sustainable community projects.',
  },
  {
    role: 'Team Member · B2C Marketing',
    org: 'AIESEC Agadir',
    period: 'Feb 2022 - Jun 2022',
    description: 'Focused on leads and conversion, helping youth find opportunities worldwide.',
  },
];
