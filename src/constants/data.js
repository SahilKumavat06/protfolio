// Centralized content for the portfolio.
// Keeping copy and data here means components stay presentational
// and content can be updated in one place.

export const PERSONAL_INFO = {
  name: 'Sahil Kumavat',
  role: 'Full Stack Developer',
  email: 'sahilkumavat286@gmail.com',
  phone: '+91 97243 07765',
  github: 'https://github.com/', // update with real GitHub profile URL
  linkedin: 'https://linkedin.com/', // update with real LinkedIn profile URL
  resumeUrl: '/Resume.pdf',
  intro:
    'Full Stack Developer passionate about building responsive, user-friendly web applications using React.js, JavaScript, Python, Django, MongoDB and MySQL. I enjoy solving real-world problems through clean code and modern web technologies.',
  about:
    'I am a passionate Full Stack Developer with practical internship experience in React.js and modern web development. I recently completed my BSc in Information Technology (Software Development) and enjoy building scalable web applications, solving technical challenges, and continuously learning new technologies.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const SKILL_GROUPS = [
  {
    category: 'Programming Languages',
    skills: [
      { name: 'Java', level: 75 },
      { name: 'JavaScript', level: 90 },
      { name: 'Python', level: 80 },
      { name: 'C', level: 70 },
    ],
  },
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 },
      { name: 'React.js', level: 90 },
      { name: 'jQuery', level: 70 },
    ],
  },
  {
    category: 'Backend',
    skills: [{ name: 'Django', level: 78 }],
  },
  {
    category: 'Database',
    skills: [
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 78 },
    ],
  },
  {
    category: 'Tools',
    skills: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 85 },
      { name: 'VS Code', level: 92 },
      { name: 'Cursor AI', level: 80 },
    ],
  },
];

export const EXPERIENCE = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer Intern',
    company: 'Grass IT Solutions',
    duration: 'Feb 2026 — Mar 2026',
    points: [
      'Completed a 120-hour Full Stack Development Internship.',
      'Developed React.js mini projects.',
      'Built responsive UI components.',
      'Worked on JavaScript development tasks.',
      'Collaborated with development team.',
      'Delivered projects within deadlines.',
    ],
  },
  {
    id: 'exp-2',
    role: 'Research & Analysis Intern',
    company: 'Drivesync Infotech Pvt. Ltd.',
    duration: 'Jan 2026 — Feb 2026',
    points: ['Conducted IT research.', 'Data evaluation.', 'Team collaboration.', 'Technical documentation.'],
  },
  {
    id: 'exp-3',
    role: 'Frontend Contributor',
    company: 'College Website — Gujarat University',
    duration: 'Jan 2024 — Feb 2024',
    points: ['Developed Faculty Page.', 'Built responsive layouts.', 'Improved UI/UX.'],
  },
];

export const PROJECTS = [
  {
    id: 'proj-1',
    name: 'PDF to Word Converter',
    category: 'Full Stack Application',
    description: 'Convert PDF files into editable Word documents with a responsive interface.',
    tech: ['React', 'Python', 'Django'],
    github: '#',
    demo: '#',
  },
  {
  id: 'proj-2',
  name: 'Smart Expense Tracker',
  category: 'Finance Management Web Application',
  description: 'Track income, expenses, budgets, and savings through a modern finance dashboard.',
  tech: ['HTML5','CSS3','JavaScript (ES6)','Chart.js','Local Storage','Git','GitHub','Vercel'],
  demo: 'https://smart-finance-expense-tracker.vercel.app/login.html'
},
  {
    id: 'proj-3',
    name: 'E-Commerce Website',
    category: 'Full Stack Application',
    description: 'Online store with product listing, cart, wishlist and authentication in a fully responsive UI.',
    tech: ['React', 'JavaScript', 'MongoDB'],
    github: '#',
    demo: '#',
  },
  {
    id: 'proj-4',
    name: 'Task Management System',
    category: 'Web Application',
    description: 'Create, edit and track tasks by status from a clean project dashboard.',
    tech: ['React', 'MongoDB'],
    github: '#',
    demo: '#',
  },
  {
    id: 'proj-5',
    name: 'Personal Finance Tracker',
    category: 'Web Application',
    description: 'Track income and expenses with monthly analytics, reports and pie charts.',
    tech: ['React', 'Chart.js', 'MongoDB'],
    github: '#',
    demo: '#',
  },
  {
    id: 'proj-6',
    name: 'College Faculty Website',
    category: 'Frontend Project',
    description: 'Responsive faculty management website built for Gujarat University.',
    tech: ['React.js'],
    github: '#',
    demo: '#',
  },
];

export const PROJECT_FILTERS = ['All', 'React', 'Python', 'Django', 'MongoDB', 'JavaScript', 'Chart.js', 'React.js'];

export const EDUCATION = [
  {
    id: 'edu-1',
    degree: 'BSc Information Technology (Software Development)',
    meta: 'CGPA 7.16',
    duration: '2023 — 2026',
  },
  {
    id: 'edu-2',
    degree: 'Higher Secondary (Commerce)',
    meta: '55.15%',
    duration: '2021 — 2023',
  },
];

export const CERTIFICATIONS = [
  { id: 'cert-1', title: 'College Website Contribution', issuer: 'Gujarat University' },
  { id: 'cert-2', title: 'C Language with Sigma', issuer: 'Sigma' },
  { id: 'cert-3', title: 'Data Analytics with Deloitte', issuer: 'Deloitte' },
];

export const EMAILJS_CONFIG = {
  serviceId: 'service_m0nnx2l',
  templateId: 'template_mlw4l4m',
  publicKey: '41bWTB6Kgd9s_Vnb6',
};
