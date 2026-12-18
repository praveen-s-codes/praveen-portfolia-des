export const NAV_ITEMS = [
  { id: 'top',           label: 'Home',          href: '#top' },
  { id: 'about',         label: 'About',         href: '#about' },
  { id: 'skills',        label: 'Skills',        href: '#skills' },
  { id: 'projects',      label: 'Projects',      href: '#projects' },
  { id: 'experience',    label: 'Experience',    href: '#experience' },
  { id: 'certifications',label: 'Certifications',href: '#certifications' },
  { id: 'contact',       label: 'Contact',       href: '#contact' },
];

export const HERO_DATA = {
  greeting: "Hello, I'm",
  name: 'S PRAVEEN',
  splitLabel: 'Creative',
  roleLine1: 'UI/UX Designer &',
  roleLine2: 'Frontend Developer',
  headline: 'UI/UX designer and React frontend developer.',
  intro:
    'B.Tech IT student in Chennai designing interfaces in Figma and building fast, accessible React web applications.',
  profileImage: `${import.meta.env.BASE_URL}images/WhatsApp%20Image%202026-11-27%20at%209.52.46%20PM.jpeg`,
  profileAlt: 'S Praveen — UI/UX Designer and Frontend Developer',
  resumeHref: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const ABOUT_DATA = {
  titleHighlight: 'Creativity',
  titleRest: 'With Engineering Rigor',
  description:
    'I am S Praveen, a B.Tech Information Technology student bridging UI/UX design with frontend web development. My workflow moves from user flows, wireframes, and interactive prototypes in Figma to clean, accessible code built with HTML, CSS, JavaScript, React, and Firebase.',
  approachNote:
    'Every interface is structured for high readability, clear typographic hierarchy, and reliable responsiveness across mobile, tablet, and desktop screens.',
  image: `${import.meta.env.BASE_URL}images/hero-workspace.jpg`,
  imageAlt: 'UI/UX design system and React frontend workspace by S Praveen',
};

export const PROJECTS = [
  {
    id: 'sparktech',
    number: '01',
    category: 'UI/UX & Web',
    title: 'SparkTech',
    summary:
      'Website redesign for SparkTech Digital Marketing Agency that clarifies service offerings, unifies page hierarchy, and sharpens mobile and desktop responsiveness.',
    technologies: ['UI/UX Design', 'Figma', 'Responsive Web'],
    image: `${import.meta.env.BASE_URL}images/sparktech-web.jpg`,
    imageAlt: 'SparkTech Digital Marketing Agency redesigned website layout preview',
    liveUrl: 'https://www.sparktechdm.com/',
    caseStudy: {
      problem:
        'Visitors needed a clearer overview of agency services and stronger visual hierarchy across desktop and mobile viewports.',
      solution:
        'Restructured page sections around scannable service pillars, high-contrast typography, and consistent responsive grids.',
      designApproach:
        'Defined reusable spacing tokens, accessible color contrast, and modular section wireframes in Figma.',
      implementation:
        'Verified responsive typography, touch targets, and layout stability across desktop, tablet, and mobile screens.',
    },
  },
];

export const TIMELINE_DATA = {
  education: [
    {
      title: 'B.Tech in Information Technology',
      subtitle: 'Undergraduate Engineering · Chennai',
      year: 'Pursuing',
      description:
        'Studying software engineering, web architecture, human-computer interaction, and responsive frontend development.',
    },
  ],
  journey: [
    {
      title: 'UI/UX Design & Prototyping',
      subtitle: 'Figma · Wireframing · User Flows',
      year: 'Core Focus',
      description:
        'Designing structured interfaces, component systems, wireframes, and clickable prototypes centered on user clarity and task completion.',
    },
    {
      title: 'Frontend Web Development',
      subtitle: 'HTML · CSS · JavaScript · React · Firebase',
      year: 'Core Focus',
      description:
        'Building semantic, WCAG-readable React interfaces and responsive web layouts backed by clean state and Firebase integration.',
    },
    {
      title: 'Graphic Design & Content Creation',
      subtitle: 'Adobe Photoshop · Premiere Pro · Visual Media',
      year: 'Creative',
      description:
        'Producing web visuals, brand assets, and edited video content with Adobe Photoshop and Adobe Premiere Pro.',
    },
  ],
};

export const SKILLS_DATA = {
  developmentSkills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Frontend Development',
    'UI/UX Design',
  ],
  tools: [
    'Figma',
    'Wireframing',
    'Prototyping',
    'Firebase',
    'Git & GitHub',
    'VS Code',
    'Adobe Photoshop',
    'Adobe Premiere Pro',
    'Antigravity',
  ],
};

export const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Clarity First',
    description:
      'Every screen prioritizes readable typography and plain hierarchy so visitors find answers quickly without visual clutter.',
  },
  {
    number: '02',
    title: 'Responsive Precision',
    description:
      'Layouts, spacing, and tap targets stay balanced from 320px mobile screens through full desktop monitors.',
  },
  {
    number: '03',
    title: 'Design-to-Code Continuity',
    description:
      'Working fluency in both Figma and React keeps typography, spacing tokens, and accessibility consistent into production.',
  },
];

export const CONTACT_DATA = {
  headline: "Let's Build Your Next Web Project",
  subtext:
    'Available for UI/UX design roles, React frontend development, internships, and collaborative builds.',
  email: 'senthilpraveen200718@gmail.com',
  linkedin: 'https://www.linkedin.com/in/praveen-s-089a62327',
  github: 'https://github.com/praveen-s-codes',
  resumeHref: `${import.meta.env.BASE_URL}resume.pdf`,
};

/**
 * Add verified certifications here.
 * Place certificate PDF files in: public/assets/certificates/
 * Optional thumbnail images can go in: public/assets/certificates/
 *
 * Item shape:
 * {
 *   id: 'unique-id',
 *   title: 'Certificate Title',
 *   issuer: 'Issuing Organization',
 *   issueDate: 'Month Year',
 *   pdfUrl: `${import.meta.env.BASE_URL}assets/certificates/certificate-file.pdf`,
 *   downloadName: 'Certificate-Title.pdf', // optional custom download filename
 *   previewImage: `${import.meta.env.BASE_URL}assets/certificates/certificate-thumb.jpg`, // optional thumbnail
 *   credentialUrl: 'https://...', // optional external verification URL
 * }
 */
export const CERTIFICATIONS_DATA = [
  {
    id: 'icciet-2026-presentation',
    title: 'Certificate of Presentation — Real Time AI/ML Based Phishing Detection and Prevention',
    issuer: 'Vidyaa Vikas College of Engineering and Technology (ICCIET 2026)',
    issueDate: '28–29 March 2026',
    previewImage: `${import.meta.env.BASE_URL}assets/certificates/icciet-2026-presentation-certificate.jpg`,
    imageAlt: 'Certificate of Presentation at International Conference on Cognitive Informatics Engineering and Technology 2026',
    downloadName: 'ICCIET-2026-Presentation-Certificate-Praveen-S.jpg',
  },
  {
    id: 'sparktech-uiux-internship-2026',
    title: 'Internship Certificate — UI/UX Designer',
    issuer: 'SparkTech Digital Marketing Agency',
    issueDate: '08 July 2026',
    previewImage: `${import.meta.env.BASE_URL}assets/certificates/sparktech-uiux-internship-certificate.jpg`,
    imageAlt: 'Certificate of Internship as UI/UX Designer at SparkTech Digital Marketing Agency',
    downloadName: 'SparkTech-UIUX-Internship-Certificate-Praveen-S.jpg',
  },
];

export const CONTACT_PURPOSES = [
  'Freelance Project',
  'UI/UX Design',
  'Frontend Development',
  'Internship Opportunity',
  'Collaboration',
  'General Inquiry',
];

export const FAQ_DATA = [
  {
    id: 'faq-services',
    question: 'What UI/UX design and frontend developer roles are you open to?',
    answer:
      'I am available for UI/UX design internships, React frontend developer roles, freelance web design projects, and collaborative web builds.',
  },
  {
    id: 'faq-stack',
    question: 'Which frontend frameworks and UI/UX design tools do you use?',
    answer:
      'For frontend engineering I work with HTML, CSS, JavaScript, React, Firebase, Git & GitHub, and VS Code. For UI/UX design and visual media I use Figma, Wireframing, Prototyping, Adobe Photoshop, and Adobe Premiere Pro.',
  },
  {
    id: 'faq-education',
    question: 'What is your current educational background?',
    answer:
      'I am pursuing a B.Tech in Information Technology in Chennai, focusing on web technologies, software engineering fundamentals, and human-centered UI/UX design.',
  },
  {
    id: 'faq-approach',
    question: 'How do you design and build a responsive website from Figma to React?',
    answer:
      'I map user flows and wireframes in Figma, verify typographic readability and contrast in both dark and light modes, and implement clean responsive React components tested across mobile and desktop viewports.',
  },
  {
    id: 'faq-contact',
    question: 'How can I download your resume or contact you for work?',
    answer:
      'You can download my resume PDF from the Hero or Contact sections, message me via LinkedIn or GitHub, or click "Let’s Work Together" below to send your project inquiry.',
  },
];
