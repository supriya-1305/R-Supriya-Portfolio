export interface ProjectItem {
  id: string;
  title: string;
  category: 'SOC & Threat Detection' | 'ML Security' | 'Cryptography' | 'Full-Stack Web';
  metricBadge: string;
  techStack: string[];
  summary: string;
  details: string;
  architectureHighlights: string[];
  securityOutcomes: string[];
  image: string;
  imageAlt: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  focus: string;
}

export const HERO_VISUAL_PATH = '/src/assets/images/hero_soc_visual_1796131140645.jpg';

export const PROFILE = {
  name: 'R Supriya',
  badge: 'Open to SOC Analyst, Threat Analysis & VAPT Internships / Roles',
  roleTitle: 'MCA Cybersecurity Student | SOC & Threat Detection Specialist | Full-Stack Developer',
  bio: 'Aspiring SOC Analyst and Cybersecurity Specialist pursuing an MCA in Cybersecurity at Chanakya University (CGPA: 8.56/10). Experienced in engineering AI-driven security automation platforms using Wazuh, Sysmon, Python, and MITRE ATT&CK, alongside secure full-stack cloud deployments on AWS and Azure.',
  location: 'Bengaluru, India',
  email: 'suprisupriya1354@gmail.com',
  phone: '+91 6360811525',
  linkedin: 'https://www.linkedin.com/in/rsupriya1354/',
  linkedinDisplay: 'linkedin.com/in/rsupriya1354',
  github: 'https://github.com/rsupriya1354',
  githubDisplay: 'github.com/rsupriya1354',
};

export const KEY_METRICS = [
  {
    value: '10,000+',
    label: 'Daily Security Events',
    context: 'Processed across hybrid Windows/Linux Wazuh SIEM lab',
  },
  {
    value: '40%',
    label: 'Faster Alert Triage',
    context: 'Mean Time to Triage (MTTT) reduction via Python scoring',
  },
  {
    value: '30%',
    label: 'Asset Tracking Gain',
    context: 'Efficiency boost from Azure full-stack portal deployment',
  },
  {
    value: '8.56 / 10',
    label: 'MCA Cybersecurity CGPA',
    context: 'Chanakya University · Building on 8.67/10 BCA honors',
  },
];

export const EXPERIENCE = [
  {
    id: 'wildjasmine',
    role: 'Intern – Asset Management Portal Using AI/ML',
    company: 'WildJasmine Technologies Pvt. Ltd.',
    period: 'Jan 2025 – Feb 2025',
    location: 'Bengaluru, India · Azure Cloud',
    highlights: [
      'Built and deployed a responsive Asset Management Portal used by internal teams, improving asset tracking efficiency by 30%.',
      'Developed full-stack workflows with React.js, Node.js, Python, Snowflake, and PostgreSQL using secure REST APIs.',
      'Configured secure database storage, optimized queries, and implemented role-based authentication (RBAC) on Azure Cloud.',
    ],
    stack: ['React.js', 'Node.js', 'Python', 'Snowflake', 'PostgreSQL', 'Azure Cloud', 'RBAC', 'REST APIs'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'soc-siem-platform',
    title: 'AI-Assisted SOC & SIEM Threat Detection Platform',
    category: 'SOC & Threat Detection',
    metricBadge: '40% Faster Triage (MTTT) | 10,000+ Daily Events',
    techStack: ['Wazuh', 'Sysmon', 'Python', 'MITRE ATT&CK'],
    summary:
      'Automated threat detection platform processing 10,000+ daily security events across hybrid Windows/Linux endpoints with custom correlation rules and MITRE ATT&CK mapping.',
    details:
      'Engineered an automated threat detection platform processing 10,000+ security events daily across a hybrid Windows/Linux lab. Configured 15+ custom detection and correlation rules for brute-force attacks, suspicious PowerShell execution, privilege escalation, and data exfiltration. Built a Python threat-scoring engine that maps incidents to MITRE ATT&CK techniques and generates AI-driven analyst summaries.',
    architectureHighlights: [
      'Ingested Windows Sysmon telemetry and Linux auditd logs into a centralized Wazuh SIEM manager.',
      'Authored 15+ custom XML correlation rules targeting credential brute-forcing, encoded PowerShell payloads, privilege escalation, and anomalous outbound exfiltration.',
      'Engineered a Python enrichment pipeline that scores alert severity, maps indicators to MITRE ATT&CK TTPs, and produces concise incident summaries for Level-1 triage.',
    ],
    securityOutcomes: [
      'Reduced Mean Time to Triage (MTTT) by 40% during simulated intrusion drills.',
      'Normalized and correlated 10,000+ daily telemetry events with deterministic false-positive filtering.',
    ],
    image: '/src/assets/images/project_soc_siem_1796131141979.jpg',
    imageAlt: 'Isometric diagram of SIEM log ingestion and threat correlation pipeline',
  },
  {
    id: 'poisonguard',
    title: 'PoisonGuard: Automated Data Poisoning & Backdoor Prevention Framework',
    category: 'ML Security',
    metricBadge: 'ML Security | Team Project (R Supriya & J Ankitha)',
    techStack: ['Python', 'TensorFlow', 'PyTorch', 'FastAPI', 'React', 'SHAP/LIME'],
    summary:
      'Automated security pipeline safeguarding ML training workflows against label-flipping, trigger-based backdoors, and adversarial sample injection prior to ingestion.',
    details:
      'Developing an automated security framework to detect and prevent data poisoning and backdoor attacks on machine learning training pipelines. Implemented validation checks, anomaly detection, and model scanning to identify corrupted training samples before model ingestion.',
    architectureHighlights: [
      'Built FastAPI pre-ingestion scanning endpoints inspecting TensorFlow and PyTorch datasets for statistical outliers and poisoned feature clusters.',
      'Integrated SHAP and LIME explainability attributions to surface hidden trigger patterns and abnormal decision boundaries inside candidate models.',
      'Designed an interactive React audit interface enabling ML engineers to inspect quarantined samples and review trust verdicts before retraining.',
    ],
    securityOutcomes: [
      'Proactively quarantines corrupted samples prior to training execution, mitigating silent backdoor persistence.',
      'Provides interpretable attribution evidence for every flagged training record.',
    ],
    image: '/src/assets/images/project_poisonguard_1796131142614.jpg',
    imageAlt: 'Isometric ML pipeline security gate filtering corrupted tensor data',
  },
  {
    id: 'kerberos-lab',
    title: 'Kerberos Authentication & Security Lab',
    category: 'Cryptography',
    metricBadge: 'Cryptographic Protocol Simulation',
    techStack: ['Kerberos', 'KDC', 'AES-128/256', 'Linux', 'Web Frontend'],
    summary:
      'End-to-end Kerberos realm deployment and visual protocol simulator demonstrating AS-REQ/TGT exchange, service ticket validation, and AES-128/256 security analysis.',
    details:
      'Deployed a local Kerberos infrastructure with a custom realm, Key Distribution Centre (KDC), administrative server, and user principals. Demonstrated the full authentication lifecycle (TGT generation, ticket validation, session termination) with strict password policies, evaluated AES-128/256 encryption, analyzed ticket vulnerabilities via controlled simulations, and built a web frontend visualizing real-time ticket exchanges.',
    architectureHighlights: [
      'Provisioned a custom Kerberos realm on Linux featuring an isolated Key Distribution Centre (KDC), kadmin server, and service/user principals.',
      'Enforced strict password complexity policies and evaluated cipher suite strength across AES-128 and AES-256 keytabs.',
      'Developed an interactive web frontend illustrating real-time AS-REQ, AS-REP (TGT), TGS-REQ, and AP-REQ ticket handshakes alongside controlled vulnerability simulations.',
    ],
    securityOutcomes: [
      'Validated replay protection, clock-skew enforcement, and encrypted ticket integrity under controlled attack scenarios.',
      'Translated complex multi-step cryptographic ticket exchanges into an inspectable interactive timeline.',
    ],
    image: '/src/assets/images/project_kerberos_1796131143270.jpg',
    imageAlt: 'Cryptographic architectural diagram of Kerberos KDC and encrypted ticket handshakes',
  },
  {
    id: 'college-enquiry-portal',
    title: 'College Enquiry Portal',
    category: 'Full-Stack Web',
    metricBadge: 'MCA Project | Admissions & Student Query Platform',
    techStack: ['React.js', 'Node.js', 'PostgreSQL', 'REST APIs', 'RBAC'],
    summary:
      'Full-stack university enquiry and admissions management portal built during MCA to streamline prospective student inquiries, course lookups, and counselor ticket routing.',
    details:
      'Built during MCA to centralize prospective student enquiries across academic programs, fee structures, and admission timelines. Implemented structured enquiry submission workflows, department-level routing, status tracking, and role-based access control (RBAC) backed by a relational SQL database and validated REST APIs.',
    architectureHighlights: [
      'Designed structured student intake forms with client- and server-side validation for academic program, eligibility, and contact queries.',
      'Built REST API endpoints and normalized SQL tables to persist enquiry tickets, assignment statuses, and counselor response logs.',
      'Implemented role-based access views separating prospective student tracking from administrative enquiry management.',
    ],
    securityOutcomes: [
      'Applied parameterized SQL queries and input sanitization to protect student enquiry records against injection attacks.',
      'Enforced role-based authorization boundaries on administrative triage and response endpoints.',
    ],
    image: '/src/assets/images/project_college_portal_1796131887081.jpg',
    imageAlt: 'Isometric diagram of College Enquiry Portal intake and database verification architecture',
  },
  {
    id: 'newsgrid',
    title: 'NewsGrid — Multi-Category News Portal',
    category: 'Full-Stack Web',
    metricBadge: 'BCA Project | Responsive CSS Grid Editorial Layout',
    techStack: ['HTML5', 'CSS3 Grid', 'Flexbox', 'JavaScript', 'Responsive UI'],
    summary:
      'Responsive multi-category news publishing platform developed during BCA using CSS Grid and semantic HTML architecture for editorial article feeds and category navigation.',
    details:
      'Designed and built during BCA as a multi-page responsive news publishing platform featuring structured CSS Grid layouts, featured headline showcases, category-scoped article cards (Technology, Sports, Entertainment, World), and clean cross-device typography.',
    architectureHighlights: [
      'Structured asymmetric multi-column magazine layouts using native CSS Grid and Flexbox without heavy external layout frameworks.',
      'Created dedicated views for Home, About, and full-length Article detail pages with consistent navigation and editorial hierarchy.',
      'Optimized responsive breakpoints across desktop, tablet, and mobile screens for fast scanning and readable article measure.',
    ],
    securityOutcomes: [
      'Built with semantic, standards-compliant HTML5 markup and clean separation of presentation and structure.',
      'Verified cross-browser responsiveness and accessible keyboard navigation across all category views.',
    ],
    image: '/src/assets/images/project_newsgrid_1796131886854.jpg',
    imageAlt: 'Isometric layout of NewsGrid multi-column editorial web interface',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cybersecurity-soc',
    title: 'Cybersecurity & SOC',
    subtitle: 'Primary focus in threat detection, defensive operations, and security assessments',
    skills: [
      'Threat Detection & Analysis',
      'SIEM Monitoring',
      'Security Operations (SOC)',
      'Incident Response',
      'Vulnerability Assessment & Penetration Testing (VAPT)',
      'Log Analysis',
      'Threat Intelligence',
      'Risk Management',
      'Network Security',
    ],
  },
  {
    id: 'security-tools',
    title: 'Security Tools & Frameworks',
    subtitle: 'Telemetry collectors, packet analyzers, offensive verification, and threat frameworks',
    skills: [
      'Wazuh',
      'Sysmon',
      'Nmap',
      'Burp Suite',
      'Wireshark',
      'tcpdump',
      'Netcat',
      'Telnet',
      'OpenSSL',
      'MITRE ATT&CK',
      'Kerberos',
    ],
  },
  {
    id: 'fullstack-cloud',
    title: 'Full-Stack & Cloud',
    subtitle: 'Secure application engineering, cloud storage/IAM, and analytical data layers',
    skills: [
      'React.js',
      'Node.js',
      'Spring Boot',
      'REST APIs',
      'Tailwind CSS',
      'Snowflake',
      'PostgreSQL',
      'AWS (S3, IAM)',
      'Azure',
    ],
  },
  {
    id: 'programming-core',
    title: 'Programming & Core Concepts',
    subtitle: 'Automation scripting, automated QA, applied cryptography, and algorithmic foundations',
    skills: [
      'Python',
      'SQL',
      'Java',
      'C',
      'HTML/CSS',
      'Software Testing (Python Selenium)',
      'Encryption (AES-128/256)',
      'Access Control',
      'Data Structures & Algorithms',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA) in Cybersecurity',
    institution: 'Chanakya University',
    period: '2025 – 2027',
    score: 'CGPA: 8.56/10',
    focus: 'SOC Operations, Threat Analysis, Cryptography, Network Defense & Secure Systems',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Sree Bhagawan Mahaveer Jain First Grade College',
    period: '2022 – 2025',
    score: 'CGPA: 8.67/10',
    focus: 'Software Engineering, Database Systems, Data Structures & Full-Stack Web Development',
  },
];

export const LEADERSHIP = {
  role: 'Board of Directors, Rotaract Club',
  tenure: '3 Years',
  award: 'Awarded Best Event Management',
  summary:
    'Directed and coordinated large-scale student initiatives and community outreach programs across a three-year board tenure, recognized with Best Event Management honors.',
};

export const LANGUAGES = [
  { name: 'English', level: 'Professional' },
  { name: 'Kannada', level: 'Native' },
  { name: 'Telugu', level: 'Fluent' },
  { name: 'Hindi', level: 'Fluent' },
  { name: 'Tamil', level: 'Fluent' },
];
