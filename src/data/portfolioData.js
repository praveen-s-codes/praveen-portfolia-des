export const NAV_ITEMS = [
  { id: 'top',           label: 'Home',          href: '#top' },
  { id: 'about',         label: 'About',         href: '#about' },
  { id: 'skills',        label: 'Skills',        href: '#skills' },
  { id: 'projects',      label: 'Projects',      href: '#projects' },
  { id: 'experience',    label: 'Experience',    href: '#experience' },
  { id: 'certifications',label: 'Certifications',href: '#certifications' },
  { id: 'publications',  label: 'Publications',  href: '#publications' },
  { id: 'contact',       label: 'Contact',       href: '#contact' },
];

export const HERO_DATA = {
  greeting: "Hello, I'm",
  name: 'S PRAVEEN',
  splitLabel: 'Creative',
  roleLine1: 'UI/UX Designer &',
  roleLine2: 'Frontend Developer',
  headline: 'Designing ideas. Building digital experiences.',
  intro:
    'B.Tech IT student passionate about crafting intuitive user interfaces and responsive, accessible web applications.',
  profileImage: `${import.meta.env.BASE_URL}images/WhatsApp%20Image%202026-11-27%20at%209.52.46%20PM.jpeg`,
  profileAlt: 'S Praveen — UI/UX Designer and Frontend Developer',
  resumeHref: `${import.meta.env.BASE_URL}resume.pdf`,
};

export const ABOUT_DATA = {
  titleHighlight: 'Creativity',
  titleRest: 'Is My Passion',
  description:
    'I am S Praveen, a B.Tech Information Technology student focused on bridging UI/UX design with clean frontend engineering. My learning journey spans wireframing and prototyping in Figma to building responsive interfaces with HTML, CSS, JavaScript, React, and Firebase.',
  approachNote:
    'I believe digital products should feel calm, clear, and effortless — pairing structured visual hierarchy with maintainable code.',
  image: `${import.meta.env.BASE_URL}images/hero-workspace.jpg`,
  imageAlt: 'UI/UX Design and Frontend Development workspace',
};

export const PROJECTS = [
  {
    id: 'sparktech',
    number: '01',
    category: 'UI/UX & Web',
    title: 'SparkTech',
    summary:
      'Digital marketing agency website redesign focused on clear service presentation, unified brand consistency, and responsive layouts across devices.',
    technologies: ['UI/UX Design', 'Figma', 'Responsive Web'],
    image: `${import.meta.env.BASE_URL}images/sparktech-web.jpg`,
    imageAlt: 'SparkTech Digital Marketing Website preview',
    liveUrl: 'https://www.sparktechdm.com/',
    caseStudy: {
      problem:
        'The agency web presence needed clearer service organization and a cohesive visual system.',
      solution:
        'Redesigned the layout around scannable service pillars, strong typography, and responsive grids.',
      designApproach:
        'Created consistent spacing, color tokens, and modular sections in Figma.',
      implementation:
        'Verified responsive behavior across desktop, tablet, and mobile viewports.',
    },
  },
];

export const TIMELINE_DATA = {
  education: [
    {
      title: 'B.Tech in Information Technology',
      subtitle: 'Undergraduate Engineering',
      year: 'Pursuing',
      description:
        'Building strong foundations in software engineering, web technologies, problem-solving, and human-centered interface design.',
    },
  ],
  journey: [
    {
      title: 'UI/UX Design & Prototyping',
      subtitle: 'Figma · Wireframing · User Flows',
      year: 'Core Focus',
      description:
        'Designing user-friendly interfaces, wireframes, and interactive prototypes with attention to usability and visual hierarchy.',
    },
    {
      title: 'Frontend Web Development',
      subtitle: 'HTML · CSS · JavaScript · React · Firebase',
      year: 'Core Focus',
      description:
        'Translating design systems into responsive, accessible web applications and real-time interfaces.',
    },
    {
      title: 'Graphic Design & Content Creation',
      subtitle: 'Adobe Photoshop · Video Editing · Visual Media',
      year: 'Creative',
      description:
        'Combining graphic design and video editing to communicate ideas clearly across digital platforms.',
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
      'Every screen should guide attention naturally and communicate what matters without visual noise.',
  },
  {
    number: '02',
    title: 'Responsive Precision',
    description:
      'Interfaces are crafted to feel balanced and intentional from 320px mobile screens to wide desktops.',
  },
  {
    number: '03',
    title: 'Design-to-Code Continuity',
    description:
      'Understanding both Figma and React ensures visual craft survives intact into production code.',
  },
];

export const CONTACT_DATA = {
  headline: "Let's Build Something Meaningful",
  subtext:
    'Open to UI/UX design, frontend development, and creative collaborations.',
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

/**
 * Add verified conference papers and research publications here.
 * Place paper PDF files in: public/assets/publications/
 *
 * Item shape:
 * {
 *   id: 'unique-id',
 *   title: 'Research Paper Title',
 *   conference: 'Conference or Journal Name',
 *   date: 'Month Year', // or '2026'
 *   authors: 'S Praveen, Co-Author Name',
 *   abstract: 'Short abstract or description of the research paper.',
 *   pdfUrl: `${import.meta.env.BASE_URL}assets/publications/paper-file.pdf`,
 *   downloadName: 'Research-Paper.pdf', // optional custom download filename
 *   previewImage: `${import.meta.env.BASE_URL}assets/publications/paper-thumb.jpg`, // optional thumbnail
 *   doiUrl: 'https://doi.org/...', // optional DOI or official publication URL
 *   doiLabel: 'DOI Link', // optional button label
 * }
 */
export const PUBLICATIONS_DATA = [];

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
    question: 'What roles and projects are you open to?',
    answer:
      'I am open to UI/UX design, frontend web development, freelance projects, internship opportunities, and creative collaborations.',
  },
  {
    id: 'faq-stack',
    question: 'Which technologies and design tools do you work with?',
    answer:
      'For development I work with HTML, CSS, JavaScript, React, Firebase, Git & GitHub, and VS Code. For design and media I use Figma (wireframing and prototyping), Adobe Photoshop, and Adobe Premiere Pro.',
  },
  {
    id: 'faq-education',
    question: 'What is your current educational background?',
    answer:
      'I am pursuing a B.Tech in Information Technology, building strong foundations in software engineering, web technologies, and human-centered interface design.',
  },
  {
    id: 'faq-approach',
    question: 'How do you approach designing and building a website?',
    answer:
      'I start with clarity and user flow in Figma, ensure responsive precision across mobile and desktop viewports, and translate the visual system into clean, maintainable React code.',
  },
  {
    id: 'faq-contact',
    question: 'How can I download your resume or reach out to you?',
    answer:
      'You can download my resume PDF from the Hero or Contact section, connect with me on LinkedIn or GitHub, or click "Let’s Work Together" below to send a message directly.',
  },
];
