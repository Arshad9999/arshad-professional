/**
 * Shared Portfolio Projects Data Module
 * Mirrors ./projects.json as a zero-dependency ES module for static HTML/JS consumption.
 * Keep synced with /Users/Home/.gemini/antigravity/scratch/arshad-professional/data/projects.js.
 * Excludes non-engineering client salon sites and deprecated external portfolio links.
 */

export const portfolioMeta = {
  schemaVersion: '1.0.0',
  updatedAt: '2026-12-26',
  owner: {
    name: 'Mohammad Arshad Siddiqui',
    github: 'https://github.com/Arshad9999',
    linkedin: 'https://www.linkedin.com/in/md-arshad-siddiqui/',
    email: 'arshadid135@gmail.com',
    education: [
      'M.Tech CSE, Centre for Advanced Studies (CAS), AKTU, Lucknow (expected June 2027)',
      'B.Tech CS & AI, Amity University, Lucknow (2024, 8.53 CGPA)'
    ]
  }
};

export const projects = [
  {
    id: 'study-gate-exam',
    order: 1,
    title: 'Study GATE Exam with Arshad',
    category: 'EdTech / Static Web Platform',
    summary:
      'Independent GATE 2027 Computer Science (CS) and Data Science & AI (DA) preparation directory with 16 normalized subject pages, syllabus guides, practice questions, previous-year references, and a study planner.',
    impact:
      'Structured 16 GATE 2027 subjects across common, CS, and DA sections with offline PWA support and automated schema validation.',
    year: '2026',
    status: 'live',
    featured: true,
    portfolios: ['my-portfolio-site', 'arshad-professional'],
    techStack: ['HTML', 'CSS', 'JavaScript', 'JSON Schema', 'Service Worker', 'GitHub Pages'],
    links: {
      live: 'https://arshad9999.github.io/Study-Gate-Exam-with-Arshad/',
      repo: 'https://github.com/Arshad9999/Study-Gate-Exam-with-Arshad',
      reference: null,
      primaryLabel: 'Launch live platform',
      primaryUrl: 'https://arshad9999.github.io/Study-Gate-Exam-with-Arshad/'
    },
    tags: ['gate-2027', 'cs', 'da', 'edtech', 'pwa', 'json-schema'],
    artAsset: null
  },
  {
    id: 'mtech-cse-cas-course',
    order: 2,
    title: 'M.Tech CSE CAS Learning Portal',
    category: 'Academic / Postgraduate Portal',
    summary:
      'Organises the Centre for Advanced Studies (AKTU) M.Tech CSE syllabus across four semesters with dedicated subject pages, structured notes, and course companion guides.',
    impact: 'Centralised postgraduate coursework companion for M.Tech CSE students at CAS-AKTU.',
    year: '2025-2026',
    status: 'live',
    featured: false,
    portfolios: ['my-portfolio-site', 'arshad-professional'],
    techStack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    links: {
      live: 'https://arshad9999.github.io/MTech-Cse-CAS-Course/',
      repo: 'https://github.com/Arshad9999/MTech-Cse-CAS-Course',
      reference: null,
      primaryLabel: 'Open course companion',
      primaryUrl: 'https://arshad9999.github.io/MTech-Cse-CAS-Course/'
    },
    tags: ['mtech', 'cas-aktu', 'syllabus', 'course-companion'],
    artAsset: 'assets/course-companion.webp'
  },
  {
    id: 'jaalnetra',
    order: 3,
    title: 'JaalNetra',
    category: 'Cybersecurity / Network Defense',
    summary:
      'Kavach 2023 national finalist team project focused on detecting mesh-network applications. Public documentation site and screenshots restored and maintained on GitHub.',
    impact: 'National finalist at Kavach Cybersecurity Hackathon 2023.',
    year: '2023',
    status: 'maintained',
    featured: false,
    portfolios: ['my-portfolio-site', 'arshad-professional'],
    techStack: ['Networking', 'Cybersecurity', 'Documentation', 'Web'],
    links: {
      live: null,
      repo: 'https://github.com/Arshad9999/JaalNetra',
      reference: null,
      primaryLabel: 'View repository',
      primaryUrl: 'https://github.com/Arshad9999/JaalNetra'
    },
    tags: ['cybersecurity', 'mesh-network', 'kavach-2023', 'finalist'],
    artAsset: 'assets/jaalnetra.webp'
  },
  {
    id: 'pattern-recognition',
    order: 4,
    title: 'Pattern Recognition Study Guide',
    category: 'AI / Educational Platform',
    summary:
      'React and TypeScript educational application covering statistical pattern recognition, linear and non-linear classifiers, unsupervised clustering, and dimensionality reduction.',
    impact: 'Interactive visual companion for postgraduate pattern recognition coursework.',
    year: '2025-2026',
    status: 'maintained',
    featured: false,
    portfolios: ['my-portfolio-site'],
    techStack: ['React', 'TypeScript', 'Machine Learning'],
    links: {
      live: null,
      repo: 'https://github.com/Arshad9999/pattern_recognition',
      reference: null,
      primaryLabel: 'View repository',
      primaryUrl: 'https://github.com/Arshad9999/pattern_recognition'
    },
    tags: ['react', 'typescript', 'pattern-recognition', 'ml'],
    artAsset: null
  },
  {
    id: 'era-university-siemens-itt',
    order: 5,
    title: 'Era University & Siemens Healthineers ITT 2024',
    category: 'Healthcare Innovation / Data Analysis',
    summary:
      'Hospital operations improvement proposal developed during the Innovation Think Tank Fellowship (Siemens Healthineers & Era University, Lucknow) alongside full-time Data Analyst work.',
    impact: 'Winner, 2024 Innovation Think Tank Capacity Building Program.',
    year: '2024-2025',
    status: 'completed',
    featured: false,
    portfolios: ['my-portfolio-site', 'arshad-professional'],
    techStack: ['Data Analysis', 'SQL', 'Python', 'Healthcare Operations'],
    links: {
      live: null,
      repo: null,
      reference: 'https://www.linkedin.com/in/md-arshad-siddiqui/details/experience/',
      primaryLabel: 'View fellowship details',
      primaryUrl: 'https://www.linkedin.com/in/md-arshad-siddiqui/details/experience/'
    },
    tags: ['healthcare', 'siemens-healthineers', 'era-university', 'data-analysis'],
    artAsset: null
  },
  {
    id: 'healthcare-ml-classification',
    order: 6,
    title: 'Healthcare Classification Projects',
    category: 'Machine Learning / Healthcare',
    summary:
      "Classification models for Parkinson's disease and heart disease prediction built to explore applied clinical ML workflows in Lucknow.",
    impact: 'Documented predictive classification experiments published for public healthcare innovation discussion.',
    year: '2024-2025',
    status: 'completed',
    featured: false,
    portfolios: ['my-portfolio-site', 'arshad-professional'],
    techStack: ['Python', 'scikit-learn', 'Data Analysis'],
    links: {
      live: null,
      repo: null,
      reference: 'https://www.linkedin.com/feed/update/urn:li:activity:7444291752909303808/',
      primaryLabel: 'Read project note',
      primaryUrl: 'https://www.linkedin.com/feed/update/urn:li:activity:7444291752909303808/'
    },
    tags: ['ml', 'healthcare', 'classification', 'python'],
    artAsset: null
  },
  {
    id: 'machine-learning-labs',
    order: 7,
    title: 'Machine Learning Labs',
    category: 'Python / Data Analysis',
    summary:
      'Hands-on Python exercises covering regression, classification, clustering, data plotting scripts, and tracing a neural network forward pass.',
    impact: 'Open public repository of reproducible ML fundamentals and lab implementations.',
    year: '2024-2026',
    status: 'maintained',
    featured: false,
    portfolios: ['my-portfolio-site'],
    techStack: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'scikit-learn'],
    links: {
      live: null,
      repo: 'https://github.com/Arshad9999/Machine-Learning',
      reference: null,
      primaryLabel: 'Explore Python labs',
      primaryUrl: 'https://github.com/Arshad9999/Machine-Learning'
    },
    tags: ['python', 'machine-learning', 'labs', 'data-science'],
    artAsset: null
  },
  {
    id: 'movie-browser',
    order: 8,
    title: 'Movie Browser (React & Redux)',
    category: 'Frontend / React & Redux',
    summary:
      'Maintained fork of a movie-browsing frontend with updated application configuration and automated tests covering catalogue and sign-in setup.',
    impact: 'Demonstrates frontend state management, config hardening, and test coverage.',
    year: '2024-2025',
    status: 'maintained',
    featured: false,
    portfolios: ['arshad-professional'],
    techStack: ['React', 'Redux', 'JavaScript', 'Testing'],
    links: {
      live: null,
      repo: 'https://github.com/Arshad9999/netflix2.0',
      reference: null,
      primaryLabel: 'View fork on GitHub',
      primaryUrl: 'https://github.com/Arshad9999/netflix2.0'
    },
    tags: ['react', 'redux', 'frontend', 'testing'],
    artAsset: 'assets/movie-browser.webp'
  }
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectsByPortfolio(portfolioKey) {
  return projects.filter((p) => p.portfolios.includes(portfolioKey));
}

export function getProjectById(id) {
  return projects.find((p) => p.id === id) || null;
}
