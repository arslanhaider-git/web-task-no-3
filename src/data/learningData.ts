export type CourseCategory = 'All' | 'Engineering' | 'Design' | 'Data';

export interface Course {
  id: string;
  title: string;
  category: Exclude<CourseCategory, 'All'>;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessons: number;
  instructor: string;
  instructorRole: string;
  rating: string;
  enrolled: string;
  summary: string;
  outcomes: string[];
  syllabus: string[];
}

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  context: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  courseTaken: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  initials: string;
}

export const HERO_STATS: StatItem[] = [
  {
    value: '18,400+',
    label: 'Active learners',
    context: 'Across 42 countries',
  },
  {
    value: '94%',
    label: 'Completion rate',
    context: 'Cohort-supported pacing',
  },
  {
    value: '42',
    label: 'Applied tracks',
    context: 'Updated every quarter',
  },
  {
    value: '4.9 / 5',
    label: 'Student rating',
    context: 'From 3,120 course reviews',
  },
];

export const FEATURED_COURSES: Course[] = [
  {
    id: 'fullstack-typescript',
    title: 'Full-Stack TypeScript & React Architecture',
    category: 'Engineering',
    level: 'Intermediate',
    duration: '8 weeks',
    lessons: 36,
    instructor: 'Nadia Al-Mansoor',
    instructorRole: 'Principal Frontend Architect',
    rating: '4.9',
    enrolled: '4,280 students',
    summary:
      'Build resilient web applications with strict TypeScript, component composition, accessible forms, and production API integration.',
    outcomes: [
      'Architect scalable React 19 + TypeScript codebases without prop-drilling',
      'Design accessible forms with client validation and error recovery',
      'Ship responsive interfaces with Tailwind CSS and clean state boundaries',
    ],
    syllabus: [
      '01. Type-safe domain modeling and React hooks',
      '02. Accessible routing, navigation, and form validation',
      '03. Async data flows, caching, and error boundaries',
      '04. Capstone: End-to-end student workspace deployment',
    ],
  },
  {
    id: 'product-interface-design',
    title: 'Systematic UI & Product Interface Design',
    category: 'Design',
    level: 'Beginner',
    duration: '6 weeks',
    lessons: 28,
    instructor: 'Claire Bennett',
    instructorRole: 'Staff Product Designer',
    rating: '4.9',
    enrolled: '3,640 students',
    summary:
      'Master typographic hierarchy, spacing rhythm, color restraint, and accessible design systems for real software products.',
    outcomes: [
      'Establish clear 60-30-10 color contrast systems meeting WCAG AA',
      'Build reusable component libraries from typography and grid tokens',
      'Critique and refine dense workflows for desktop and mobile clarity',
    ],
    syllabus: [
      '01. Visual hierarchy, scale, and layout proportions',
      '02. Component anatomy and interactive state design',
      '03. Accessible contrast, focus rings, and form ergonomics',
      '04. Capstone: Multi-page SaaS interface specification',
    ],
  },
  {
    id: 'applied-data-analytics',
    title: 'Applied SQL, Python & Decision Analytics',
    category: 'Data',
    level: 'Beginner',
    duration: '7 weeks',
    lessons: 32,
    instructor: 'Tariq Mahmood',
    instructorRole: 'Lead Data Scientist',
    rating: '4.8',
    enrolled: '3,910 students',
    summary:
      'Turn raw operational tables into clear metrics, cohort analyses, and reproducible visual reports that stakeholders trust.',
    outcomes: [
      'Write clean window functions, joins, and aggregation queries in SQL',
      'Clean messy datasets and run exploratory notebooks in Python',
      'Present findings with clear quantitative baselines and caveats',
    ],
    syllabus: [
      '01. Relational modeling and analytical SQL patterns',
      '02. Data cleaning and exploratory Python workflows',
      '03. Cohort retention, funnels, and experiment metrics',
      '04. Capstone: Executive product health briefing',
    ],
  },
  {
    id: 'api-backend-systems',
    title: 'Node.js APIs, Auth & Cloud Deployment',
    category: 'Engineering',
    level: 'Advanced',
    duration: '8 weeks',
    lessons: 34,
    instructor: 'David Okafor',
    instructorRole: 'Staff Backend Engineer',
    rating: '4.9',
    enrolled: '2,890 students',
    summary:
      'Design structured REST services, session security, rate limiting, and observable deployments ready for real traffic.',
    outcomes: [
      'Structure modular Express and TypeScript service layers',
      'Implement input validation, secure password hashing, and auth flows',
      'Containerize and monitor services with predictable error handling',
    ],
    syllabus: [
      '01. Request validation, middleware, and service boundaries',
      '02. Authentication flows, tokens, and session hygiene',
      '03. Database indexing, pagination, and query tuning',
      '04. Capstone: Production-hardened API service',
    ],
  },
  {
    id: 'design-engineering-motion',
    title: 'Design Engineering & Accessible Interactions',
    category: 'Design',
    level: 'Intermediate',
    duration: '5 weeks',
    lessons: 24,
    instructor: 'Hannah Lindqvist',
    instructorRole: 'Design Technologist',
    rating: '4.9',
    enrolled: '2,150 students',
    summary:
      'Bridge Figma intent and browser execution with keyboard-first navigation, crisp micro-interactions, and responsive CSS grids.',
    outcomes: [
      'Build keyboard-accessible dialogs, tabs, and accordions from scratch',
      'Use GPU-composited transitions with prefers-reduced-motion support',
      'Audit layout reflow, responsive breakpoints, and touch targets',
    ],
    syllabus: [
      '01. Semantic HTML landmarks and focus management',
      '02. CSS Grid, Flexbox, and fluid typography scales',
      '03. Compositor-friendly motion and state transitions',
      '04. Capstone: Interactive course catalog interface',
    ],
  },
  {
    id: 'machine-learning-foundations',
    title: 'Practical Machine Learning for Analysts',
    category: 'Data',
    level: 'Intermediate',
    duration: '9 weeks',
    lessons: 40,
    instructor: 'Priya Subramanian',
    instructorRole: 'Applied ML Engineer',
    rating: '4.8',
    enrolled: '2,570 students',
    summary:
      'Understand supervised modeling, cross-validation, feature engineering, and model evaluation without black-box guesswork.',
    outcomes: [
      'Select appropriate regression, tree, and classification baselines',
      'Prevent data leakage with disciplined train-validation splits',
      'Interpret error metrics and communicate model trade-offs clearly',
    ],
    syllabus: [
      '01. Baselines, loss functions, and feature scaling',
      '02. Cross-validation, regularization, and overfitting checks',
      '03. Gradient-boosted trees and tabular workflows',
      '04. Capstone: Churn prediction evaluation report',
    ],
  },
];

export const PLATFORM_BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Project-first curriculum',
    description:
      'Every module culminates in a real deliverable—an accessible web interface, a documented API, or an analytical notebook you can showcase.',
  },
  {
    number: '02',
    title: 'Mentor code and design reviews',
    description:
      'Receive line-by-line feedback from practicing engineers and designers within 48 hours of submitting weekly milestones.',
  },
  {
    number: '03',
    title: 'Structured weekly pacing',
    description:
      'Clear study plans designed around 6–8 focused hours per week so university students and working professionals stay consistent.',
  },
  {
    number: '04',
    title: 'Peer study cohorts',
    description:
      'Collaborate in small topic groups for live Q&A office hours, portfolio critiques, and mock technical interviews.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before NovaLearn, I had watched dozens of disconnected tutorials without finishing a single project. The weekly TypeScript reviews helped me ship three portfolio apps and land a junior frontend role within four months.',
    name: 'Samira Hassan',
    role: 'Junior Frontend Developer',
    organization: 'Northbridge Digital',
    courseTaken: 'Full-Stack TypeScript & React Architecture',
  },
  {
    id: 't2',
    quote:
      'The UI design track stripped away guesswork around spacing, contrast, and typography. Having a staff designer critique my real layout specs changed how I collaborate with engineers every day.',
    name: 'Liam O’Connor',
    role: 'Associate Product Designer',
    organization: 'Kestrel Health',
    courseTaken: 'Systematic UI & Product Interface Design',
  },
  {
    id: 't3',
    quote:
      'Instead of toy CSVs, the SQL and Python modules walked through messy operational tables and retention cohorts. I used the exact capstone framework to automate our weekly product reporting.',
    name: 'Mei-Ling Zhou',
    role: 'Operations Analyst',
    organization: 'Harborline Logistics',
    courseTaken: 'Applied SQL, Python & Decision Analytics',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Do I need prior coding or design experience before enrolling?',
    answer:
      'Beginner tracks assume zero prior industry experience and start with core fundamentals in week one. Intermediate and advanced tracks list their recommended prerequisites inside each course syllabus.',
  },
  {
    id: 'faq-2',
    question: 'How much time per week does a typical NovaLearn course require?',
    answer:
      'Most learners spend 6 to 8 hours per week combining short recorded lessons, guided exercises, and one weekly project submission. All recordings remain available if you need to pause for exams or work deadlines.',
  },
  {
    id: 'faq-3',
    question: 'How do instructor feedback and student support work?',
    answer:
      'Every project checkpoint is reviewed by a practicing practitioner with written comments and actionable next steps. You can also join twice-weekly live office hours or message the student support desk directly.',
  },
  {
    id: 'faq-4',
    question: 'Do courses include completion certificates for resumes and LinkedIn?',
    answer:
      'Yes. Learners who complete all weekly project milestones receive a verified NovaLearn completion record linked directly to their capstone deliverables.',
  },
];

export const ABOUT_GOALS: BenefitItem[] = [
  {
    number: '01',
    title: 'Bridge theory and practice',
    description:
      'Replace passive video binges with guided workshops, real codebases, and authentic design critiques.',
  },
  {
    number: '02',
    title: 'Keep cohorts small and human',
    description:
      'Ensure every student receives thoughtful written feedback from practitioners who ship software daily.',
  },
  {
    number: '03',
    title: 'Respect learner schedules',
    description:
      'Combine self-paced core lessons with optional live review sessions across multiple time zones.',
  },
  {
    number: '04',
    title: 'Measure real outcomes',
    description:
      'Focus on completed projects, clear technical communication, and long-term career readiness.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Dr. Elena Vance',
    role: 'Co-Founder & Academic Director',
    specialty: 'Curriculum Architecture',
    bio: 'Former university computer science lecturer focused on mastery-based technical education and peer review.',
    initials: 'EV',
  },
  {
    name: 'Nadia Al-Mansoor',
    role: 'Head of Engineering Tracks',
    specialty: 'Frontend & TypeScript Systems',
    bio: 'Twelve years building web platforms and mentoring early-career engineers into full-stack product teams.',
    initials: 'NA',
  },
  {
    name: 'Claire Bennett',
    role: 'Head of Design & Research',
    specialty: 'Interface Systems & Accessibility',
    bio: 'Led design systems across enterprise SaaS tools with an emphasis on WCAG accessibility and editorial clarity.',
    initials: 'CB',
  },
  {
    name: 'Tariq Mahmood',
    role: 'Lead Data Instructor',
    specialty: 'Analytics & Applied ML',
    bio: 'Specializes in teaching practical SQL, experiment evaluation, and clear quantitative storytelling.',
    initials: 'TM',
  },
];
