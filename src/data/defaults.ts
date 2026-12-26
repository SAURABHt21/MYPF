import type {
  BudgetOption,
  InquiryStatus,
  ProjectItem,
  ServiceDropdownValue,
  ServiceItem,
  SiteSettings,
} from '../types/portfolio';

export const HERO_IMAGE = '/src/assets/images/hero_developer_workspace_1798278330945.jpg';
export const ABOUT_PORTRAIT = '/assets/aistudio/mypic_197c8910.jpg';
export const EMS_IMAGE = '/src/assets/images/project_ems_dashboard_1798278332952.jpg';
export const QUIZ_IMAGE = '/src/assets/images/project_quiz_app_1798278333025.jpg';
export const LANDING_IMAGE = '/src/assets/images/project_landing_page_1798278333942.jpg';
export const UTILITY_IMAGE = '/src/assets/images/project_utility_suite_1798278332822.jpg';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  availabilityStatus: 'Available for Freelance Projects',
  availabilityNote: 'Accepting selected web development, Java backend, and custom business software engagements.',
  resumeUrl: '',
  email: 'tiwarisaurabhk909@gmail.com',
  phone: '+91 7408642909',
  linkedinUrl: 'https://www.linkedin.com/in/saurabh-tiwari-9464a7298/',
  githubUrl: 'https://github.com/SAURABHt21',
  whatsappNumber: '917408642909',
};

export const SERVICE_DROPDOWN_OPTIONS: ServiceDropdownValue[] = [
  'Full Stack Web Development',
  'Java Backend Development',
  'React Frontend Development',
  'Business Management System',
  'Database Development',
  'Bug Fixing',
  'Website Maintenance',
  'Custom Software Development',
  'Other',
];

export const BUDGET_OPTIONS: BudgetOption[] = [
  'Below ₹5,000',
  '₹5,000–₹15,000',
  '₹15,000–₹30,000',
  '₹30,000–₹50,000',
  'Above ₹50,000',
  "Let's Discuss",
];

export const INQUIRY_STATUS_OPTIONS: InquiryStatus[] = [
  'New',
  'Reviewed',
  'In Discussion',
  'Accepted',
  'Archived',
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'full-stack-web-development',
    slug: 'full-stack-web-development',
    title: 'Full Stack Web Development',
    summary: 'End-to-end websites and web applications pairing clean React.js interfaces with reliable Java Spring Boot backends and MySQL databases.',
    inquiryValue: 'Full Stack Web Development',
    iconKey: 'layers',
    deliverables: [
      'Complete frontend and backend development',
      'Custom business websites',
      'Dynamic web applications',
      'Database integration',
      'REST API development',
      'Authentication and authorization',
      'Responsive layouts',
    ],
    displayOrder: 1,
    active: true,
  },
  {
    id: 'java-backend-development',
    slug: 'java-backend-development',
    title: 'Java Backend Development',
    summary: 'Structured, secure server-side systems built with Java, Spring Boot, Spring Security, JWT authentication, and clean RESTful architecture.',
    inquiryValue: 'Java Backend Development',
    iconKey: 'server',
    deliverables: [
      'Java application development',
      'Spring Boot backend development',
      'REST API creation and integration',
      'Spring Security implementation',
      'JWT-based authentication',
      'MySQL database integration',
    ],
    displayOrder: 2,
    active: true,
  },
  {
    id: 'frontend-development',
    slug: 'frontend-development',
    title: 'Frontend Development',
    summary: 'Fast, responsive interfaces built with React.js and modern CSS that adapt cleanly across desktops, tablets, and smartphones.',
    inquiryValue: 'React Frontend Development',
    iconKey: 'layout',
    deliverables: [
      'React.js website development',
      'Responsive website interfaces',
      'Modern landing pages',
      'Interactive dashboards',
      'UI implementation',
      'Performance optimization',
    ],
    displayOrder: 3,
    active: true,
  },
  {
    id: 'business-management-systems',
    slug: 'business-management-systems',
    title: 'Business Management Systems',
    summary: 'Role-based internal software to centralize employee records, departments, attendance workflows, and administrative oversight.',
    inquiryValue: 'Business Management System',
    iconKey: 'building',
    deliverables: [
      'Employee Management Systems',
      'HR Management Systems',
      'Admin dashboards',
      'Employee record management',
      'Department and attendance modules',
      'Role-based access management',
    ],
    displayOrder: 4,
    active: true,
  },
  {
    id: 'database-development',
    slug: 'database-development',
    title: 'Database Development',
    summary: 'Well-normalized MySQL schemas, clean relational constraints, and efficient Spring Data JPA / Hibernate mappings.',
    inquiryValue: 'Database Development',
    iconKey: 'database',
    deliverables: [
      'MySQL database design',
      'SQL query development',
      'Database integration',
      'Database optimization',
      'Data relationships and normalization',
    ],
    displayOrder: 5,
    active: true,
  },
  {
    id: 'website-maintenance-bug-fixing',
    slug: 'website-maintenance-bug-fixing',
    title: 'Website Maintenance and Bug Fixing',
    summary: 'Methodical debugging, responsive layout corrections, API troubleshooting, and targeted feature updates for existing web projects.',
    inquiryValue: 'Website Maintenance',
    iconKey: 'wrench',
    deliverables: [
      'Frontend bug fixing',
      'Backend troubleshooting',
      'API debugging',
      'Responsive design fixes',
      'Performance improvements',
      'Existing website modifications',
    ],
    displayOrder: 6,
    active: true,
  },
  {
    id: 'custom-software-solutions',
    slug: 'custom-software-solutions',
    title: 'Custom Software Solutions',
    summary: 'Tailored internal tools, administrative dashboards, and workflow-oriented web applications designed around your business requirements.',
    inquiryValue: 'Custom Software Development',
    iconKey: 'cpu',
    deliverables: [
      'Customized business applications',
      'Administrative tools',
      'Management dashboards',
      'Automation-oriented web applications',
    ],
    displayOrder: 7,
    active: true,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'employee-management-system',
    slug: 'employee-management-system',
    title: 'Employee Management System',
    shortDescription: 'A full-stack, role-based web application streamlining employee records, departments, designations, and attendance operations.',
    fullDescription:
      'A comprehensive web-based Employee Management System designed to streamline organizational employee management and administrative operations. Built with a decoupled React.js frontend and a Java Spring Boot REST API backend secured via Spring Security and JWT authentication, persisting normalized relational data in MySQL through Spring Data JPA and Hibernate. This flagship project is actively under development.',
    status: 'Developing',
    category: 'Full Stack Application',
    featured: true,
    imageUrl: EMS_IMAGE,
    previewType: 'ems',
    techStack: [
      'React.js',
      'Java',
      'Spring Boot',
      'Spring Security',
      'JWT Authentication',
      'MySQL',
      'Spring Data JPA',
      'Hibernate',
      'REST APIs',
      'Maven',
    ],
    features: [
      'Super Admin, HR, Manager, and Employee roles',
      'Secure authentication and authorization',
      'JWT-based login',
      'Employee registration and management',
      'Employee profile management',
      'Department management',
      'Designation management',
      'Attendance management',
      'Employee search and filtering',
      'Role-based dashboards',
      'MySQL database integration',
      'REST API architecture',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 1,
  },
  {
    id: 'quiz-test-website',
    slug: 'quiz-test-website',
    title: 'Quiz Test Website',
    shortDescription: 'An interactive multiple-choice quiz application with smooth question navigation, score calculation, and responsive layout.',
    fullDescription:
      'An interactive quiz application that allows users to attempt multiple-choice questions, move cleanly across prompts, receive real-time score evaluation, and review their performance on desktop or mobile devices.',
    status: 'Completed',
    category: 'Frontend Application',
    featured: true,
    imageUrl: QUIZ_IMAGE,
    previewType: 'quiz',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Interactive MCQ interface',
      'Question navigation',
      'Score calculation',
      'Responsive design',
      'User-friendly interface',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 2,
  },
  {
    id: 'responsive-landing-page',
    slug: 'responsive-landing-page',
    title: 'Responsive Landing Page',
    shortDescription: 'A modern responsive landing page built with structured visual hierarchy, clean grids, and mobile-first layouts.',
    fullDescription:
      'A modern responsive landing page designed with clean layouts, structured content sections, clear calls to action, and smooth behavior across desktop, tablet, and smartphone viewports.',
    status: 'Completed',
    category: 'Frontend Design',
    featured: true,
    imageUrl: LANDING_IMAGE,
    previewType: 'landing',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Mobile-first responsive grid layout',
      'Clean typography and visual hierarchy',
      'Structured content sections',
      'Smooth interactive navigation',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 3,
  },
  {
    id: 'responsive-calculator',
    slug: 'responsive-calculator',
    title: 'Responsive Calculator',
    shortDescription: 'An interactive web calculator handling core arithmetic operations with keyboard-friendly precision and clean layout.',
    fullDescription:
      'An interactive calculator that performs mathematical operations with a clean, crisp, and responsive interface suited for everyday use across devices.',
    status: 'Completed',
    category: 'Utility Web App',
    featured: false,
    imageUrl: UTILITY_IMAGE,
    previewType: 'calculator',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Core arithmetic operations (+, −, ×, ÷)',
      'Clear and backspace controls',
      'Responsive touch-friendly button grid',
      'Decimal precision handling',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 4,
  },
  {
    id: 'todo-application',
    slug: 'todo-application',
    title: 'To-Do Application',
    shortDescription: 'A clean productivity tool for capturing daily tasks, marking completions, and staying organized.',
    fullDescription:
      'A productivity application for organizing daily tasks and tracking task completion with a distraction-free, responsive interface.',
    status: 'Completed',
    category: 'Productivity Tool',
    featured: false,
    imageUrl: UTILITY_IMAGE,
    previewType: 'todo',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Add and remove daily tasks',
      'Toggle task completion state',
      'Filter pending and completed items',
      'Responsive interface',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 5,
  },
  {
    id: 'temperature-converter',
    slug: 'temperature-converter',
    title: 'Temperature Converter',
    shortDescription: 'A fast conversion tool for switching accurately between Celsius, Fahrenheit, and Kelvin scales.',
    fullDescription:
      'A simple, accurate temperature conversion tool supporting common temperature units (Celsius, Fahrenheit, and Kelvin) with instant feedback and clean responsiveness.',
    status: 'Completed',
    category: 'Utility Web App',
    featured: false,
    imageUrl: UTILITY_IMAGE,
    previewType: 'temperature',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Convert between Celsius, Fahrenheit, and Kelvin',
      'Instant accurate calculation',
      'Input validation for numeric values',
      'Clean responsive layout',
    ],
    githubUrl: '',
    liveDemoUrl: '',
    displayOrder: 6,
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  items: { name: string; focus: string }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    summary: 'Building structured, accessible, mobile-responsive interfaces with clean component architecture.',
    items: [
      { name: 'HTML5', focus: 'Semantic markup & SEO structure' },
      { name: 'CSS3', focus: 'Flexbox, Grid & responsive layouts' },
      { name: 'JavaScript', focus: 'DOM, ES6+ & async API integration' },
      { name: 'React.js', focus: 'Component UI, routing & state' },
      { name: 'Responsive Web Design', focus: 'Desktop, tablet & mobile parity' },
      { name: 'Modern UI/UX Implementation', focus: 'Clean hierarchy & usability' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    summary: 'Designing maintainable Java backend layers, RESTful contracts, and role-based security.',
    items: [
      { name: 'Java', focus: 'Core language & clean syntax' },
      { name: 'Object-Oriented Programming', focus: 'Encapsulation, abstraction & modularity' },
      { name: 'Java Collections Framework', focus: 'Data structures & efficient lookups' },
      { name: 'Spring Boot', focus: 'Auto-configured web applications' },
      { name: 'Spring MVC', focus: 'Controllers, routing & validation' },
      { name: 'Spring Security', focus: 'Endpoint & role-based access control' },
      { name: 'RESTful APIs', focus: 'JSON contracts & HTTP semantics' },
      { name: 'JWT Authentication', focus: 'Stateless token-based login' },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    summary: 'Structuring normalized relational schemas and reliable ORM persistence layers.',
    items: [
      { name: 'MySQL', focus: 'Relational database engine' },
      { name: 'SQL', focus: 'Joins, constraints & CRUD queries' },
      { name: 'Database Design', focus: 'Entity relationships & keys' },
      { name: 'Database Normalization', focus: 'Reducing redundancy & anomalies' },
      { name: 'Spring Data JPA', focus: 'Repository abstraction layer' },
      { name: 'Hibernate ORM', focus: 'Entity mapping & persistence' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Development',
    summary: 'Everyday engineering workflow for version control, API verification, and database administration.',
    items: [
      { name: 'Git', focus: 'Branching & version history' },
      { name: 'GitHub', focus: 'Code hosting & collaboration' },
      { name: 'Maven', focus: 'Dependency & build management' },
      { name: 'VS Code', focus: 'Frontend editing & debugging' },
      { name: 'IntelliJ IDEA', focus: 'Java & Spring Boot IDE' },
      { name: 'Postman', focus: 'REST API testing & inspection' },
      { name: 'MySQL Workbench', focus: 'Schema modeling & SQL tools' },
    ],
  },
  {
    id: 'additional',
    title: 'Additional Knowledge',
    summary: 'Complementary foundations in scripting, data libraries, and cloud security principles.',
    items: [
      { name: 'Python', focus: 'Scripting & problem solving' },
      { name: 'Python Libraries for Data Science', focus: 'Foundational data handling' },
      { name: 'Google Cloud Cybersecurity Fundamentals', focus: 'Security awareness & core practices' },
    ],
  },
];

export const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Understanding Requirements',
    description: 'Understand your business, goals, current challenges, target users, and expected deliverables before writing a line of code.',
  },
  {
    step: '02',
    title: 'Planning and Strategy',
    description: 'Select appropriate technologies, outline the database and API architecture, and establish clear milestones.',
  },
  {
    step: '03',
    title: 'UI/UX Design',
    description: 'Structure clean, modern, responsive, and user-friendly interfaces that guide visitors toward action.',
  },
  {
    step: '04',
    title: 'Development',
    description: 'Implement the frontend, Java backend, REST APIs, database schema, and core business logic modularly.',
  },
  {
    step: '05',
    title: 'Testing and Quality Assurance',
    description: 'Verify core functionality, responsive behavior across screens, access control, and overall responsiveness.',
  },
  {
    step: '06',
    title: 'Deployment and Delivery',
    description: 'Deploy the application to the agreed hosting environment, provide deliverables, and support handover.',
  },
  {
    step: '07',
    title: 'Maintenance and Support',
    description: 'Provide ongoing bug fixes, updates, and technical assistance according to the agreed project scope.',
  },
];

export const WHY_WORK_WITH_ME = [
  {
    title: 'Clean and maintainable code',
    description: 'Modular components and readable backend layers that stay easy to extend as requirements evolve.',
  },
  {
    title: 'Responsive and modern interfaces',
    description: 'Thoughtful typography, spacing, and mobile parity across desktop, laptop, tablet, and phone screens.',
  },
  {
    title: 'Practical business-oriented solutions',
    description: 'Software built around real operational workflows rather than unnecessary visual noise.',
  },
  {
    title: 'Structured development workflow',
    description: 'Clear milestones from requirement gathering through testing, handover, and support.',
  },
  {
    title: 'Secure backend implementation',
    description: 'Careful input validation, role-based access control, and environment-isolated credentials.',
  },
  {
    title: 'Database-driven applications',
    description: 'Normalized relational modeling with consistent keys, constraints, and predictable CRUD flows.',
  },
  {
    title: 'Transparent communication',
    description: 'Direct, honest progress updates and realistic scoping on features, effort, and tradeoffs.',
  },
  {
    title: 'Focus on project requirements',
    description: 'Every decision is aligned with what your business actually asked to solve.',
  },
  {
    title: 'Commitment to agreed deadlines',
    description: 'Disciplined planning and steady execution toward milestones defined together upfront.',
  },
  {
    title: 'Continuous improvement',
    description: 'Consistent dedication to sharpening engineering fundamentals across Java, React, and SQL.',
  },
];
