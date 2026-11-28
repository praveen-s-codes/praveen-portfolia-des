export const NAV_ITEMS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_DATA = {
  eyebrow: 'UI/UX & Frontend Developer · Graphic Designer · Content Creator',
  headline: 'Designing ideas. Building digital experiences.',
  intro:
    'I am Praveen — a B.Tech IT graduate combining UI/UX development, frontend engineering, graphic design, video editing, and content creation to craft clear, engaging digital products.',
  primaryCta: { label: 'View My Work', href: '#work' },
  secondaryCta: { label: "Let's Connect", href: '#contact' },
  resumeCta: { label: 'Download Resume', href: `${import.meta.env.BASE_URL}resume.pdf` },
  meta: [
    { label: 'Core Roles', value: 'UI/UX & Frontend' },
    { label: 'Creative', value: 'Design, Video & Content' },
    { label: 'Education', value: 'B.Tech in IT' },
  ],
};

export const ABOUT_DATA = {
  index: '01',
  kicker: 'About',
  title: 'Where visual clarity meets structured engineering.',
  lead:
    'With a B.Tech in Information Technology, I approach every digital product from multiple angles: how it communicates visually, how it flows for the user, and how cleanly it is built in code.',
  paragraphs: [
    'My work spans UI/UX development, frontend engineering, graphic design, video editing, and content creation. Whether I am wireframing a product interface in Figma, editing visual stories, or building interactive web apps in React, I focus on clarity and intentional craft.',
    'On the engineering side, I translate design systems into accessible, responsive interfaces using HTML, CSS, JavaScript, React, and Firebase — paying close attention to typographic hierarchy, spacing rhythm, and predictable interactions.',
  ],
  pillars: [
    {
      number: '01',
      title: 'Clarity First',
      description:
        'Every screen or visual story should communicate what matters most without forcing the audience to decode clutter.',
    },
    {
      number: '02',
      title: 'Systems Over Decoration',
      description:
        'Consistent grids, typographic scale, and reusable components age better than fleeting visual trends.',
    },
    {
      number: '03',
      title: 'Design to Code Continuity',
      description:
        'Understanding both visual media and frontend engineering ensures design intent survives intact into the shipped product.',
    },
  ],
};

export const PROJECTS = [
  {
    id: 'sparktech-digital-marketing',
    number: '01',
    title: 'SparkTech Digital Marketing Website',
    category: 'Digital Marketing Website / UI/UX',
    technologies: ['UI/UX Design', 'Figma', 'Responsive Web'],
    image: `${import.meta.env.BASE_URL}images/sparktech-web.jpg`,
    imageAlt:
      'SparkTech Digital Marketing Website homepage showing hero typography, navigation, and digital marketing visual composition',
    liveUrl: 'https://www.sparktechdm.com/',
    summary:
      'A website redesign for SparkTech Digital Marketing focused on sharper service presentation, visual brand consistency, and a seamless responsive experience across devices.',
    highlights: [
      'Digital Marketing Website Redesign',
      'Structured Service Presentation',
      'Unified Brand Consistency',
      'Responsive Desktop & Mobile Interface',
    ],
    caseStudy: {
      problem:
        'The existing digital marketing web presence lacked a cohesive visual system and made it difficult for prospective clients to quickly evaluate core services.',
      solution:
        'Redesigned the website architecture around clear service pillars, scannable capability blocks, and an editorial grid that guides visitors naturally toward inquiry.',
      designApproach:
        'Established a unified typographic scale, restrained colour tokens, and modular section layouts in Figma so every page shared the same visual rhythm and brand voice.',
      implementation:
        'Prototyped interactive desktop and mobile breakpoints to verify responsive behaviour, navigation ergonomics, and readable line lengths across screen sizes.',
    },
  },
];

export const SKILLS_INTRO = {
  label: 'WHAT I DO',
  title: 'Skills & Expertise',
  description:
    'A combination of creative thinking, design principles, and development skills to build meaningful digital experiences.',
};

export const SKILLS_BENTO = [
  {
    id: 'ui-ux-design',
    number: '01',
    title: 'UI/UX Design',
    description:
      'Designing intuitive and user-friendly digital experiences with a focus on usability, clarity, and visual consistency.',
    skills: [
      'Figma',
      'Wireframing',
      'Prototyping',
      'User Research',
      'UI Design',
      'Responsive Design',
    ],
    image: `${import.meta.env.BASE_URL}images/work-uiux.jpg`,
    imageAlt: 'Engaging UI/UX Design showcase',
    variant: 'featured',
  },
  {
    id: 'frontend-development',
    number: '02',
    title: 'Frontend Development',
    description:
      'Transforming design concepts into responsive, functional, and accessible web interfaces.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'Responsive Web Design',
    ],
    image: `${import.meta.env.BASE_URL}images/work-frontend.jpg`,
    imageAlt: 'Frontend Development code editor workspace',
    variant: 'code',
  },
  {
    id: 'programming',
    number: '03',
    title: 'Programming',
    description:
      'Building programming fundamentals and strengthening logical problem-solving skills.',
    skills: ['Python', 'C', 'Java'],
    variant: 'standard',
  },
  {
    id: 'tools-workflow',
    number: '04',
    title: 'Tools & Workflow',
    description:
      'Tools I use for designing, developing, managing, and building digital projects.',
    skills: ['GitHub', 'VS Code', 'Adobe Photoshop', 'Antigravity'],
    variant: 'standard',
  },
  {
    id: 'currently-exploring',
    number: '05',
    title: 'Currently Exploring',
    description:
      'Continuously exploring emerging technologies and expanding my technical knowledge.',
    skills: ['Artificial Intelligence', 'Machine Learning'],
    variant: 'exploring',
  },
];

export const CONTACT_DATA = {
  index: '04',
  kicker: 'Contact',
  headline: "Let's build something thoughtful together.",
  subtext:
    'Open to UI/UX development, frontend engineering, graphic design, video editing, and content creation collaborations.',
  email: 'senthilpraveen200718@gmail.com',
  links: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/praveen-s-089a62327',
      detail: 'linkedin.com/in/praveen-s-089a62327',
      external: true,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/praveen-s-codes',
      detail: 'github.com/praveen-s-codes',
      external: true,
    },
    {
      label: 'Resume',
      href: `${import.meta.env.BASE_URL}resume.pdf`,
      detail: 'Download PDF resume',
      external: false,
      download: true,
    },
  ],
};
