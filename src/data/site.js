// Global site content: navigation, contact details, footer.
// Headings use *word* to mark the italic orange accent word.

export const brand = {
  name: 'Olivexar',
  tagline: 'AgentOps workspace for AI agent projects, deployments and governance',
  email: 'hello@olivexar.com',
  phone: '+94 52 073 0207',
  founded: 'Founded 2023 by Sharan Yogarajah',
};

export const navLinks = [
  // `sections`: landing-page section ids this link represents (scroll-spy on Home).
  { label: 'Home', to: '/', sections: ['top'] },
  { label: 'Platform', to: '/platform', sections: ['platform', 'modules', 'how', 'dashboard'] },
  { label: 'Architecture', to: '/architecture', sections: ['architecture', 'who'] },
  { label: 'Testimonials', to: '/testimonials', sections: ['testimonials'] },
  { label: 'Pricing', to: '/pricing', sections: ['pricing', 'faq'] },
  { label: 'Contact', to: '/contact', sections: ['contact'] },
];

export const offices = [
  {
    country: 'Sri Lanka',
    entity: 'Olivexar Innovations (Pvt) Ltd',
    address: ['No. 21, Temple Road', 'Nuwara Eliya, Sri Lanka, 22200'],
    phone: '+94 52 073 0207',
  },
  {
    country: 'USA',
    entity: 'Olivexar Innovations LLC',
    address: ['550 California Street', 'San Francisco, CA 94104, USA'],
    phone: '+1 415 076 0207',
  },
];

export const footerColumns = [
  {
    title: 'Platform',
    links: [
      { label: 'Agent projects', to: '/platform#projects' },
      { label: 'Configuration', to: '/platform#configuration' },
      { label: 'Deployment', to: '/platform#deployment' },
      { label: 'Monitoring', to: '/platform#monitoring' },
      { label: 'Governance', to: '/platform#governance' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'Pricing', to: '/pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Architecture', to: '/architecture' },
      { label: 'FAQ', to: '/faq' },
      { label: 'Docs (coming soon)', to: '#' },
    ],
  },
];

export const socials = [
  { label: 'LinkedIn', icon: 'Linkedin', href: '#' },
  { label: 'X', icon: 'Twitter', href: '#' },
  { label: 'GitHub', icon: 'Github', href: '#' },
  { label: 'YouTube', icon: 'Youtube', href: '#' },
];

export const images = {
  heroVisual: { src: '/images/hero-visual-art.svg', fallback: '/images/hero-visual.svg', alt: 'Olivexar workspace overview showing active agents, executions chart, agent map and recent deployments' },
  hero: { src: '/images/hero-ai-ops.jpg', fallback: '/images/hero-ai-ops.svg', alt: 'Engineers in a dark tech office at night reviewing agent dashboards on large monitors' },
  // Platform cards: a .jpg photo is used if you add one; otherwise the built-in .svg illustration shows.
  projects: { src: '/images/card-agent-projects-art.svg', fallback: '/images/card-agent-projects.svg', alt: 'Agent workflow diagram with input, classify and retrieve steps feeding an agent' },
  configuration: { src: '/images/card-configuration-art.svg', fallback: '/images/card-configuration.svg', alt: 'Configuration file diff moving from version 12 to approved version 13' },
  deployment: { src: '/images/card-deployment-art.svg', fallback: '/images/card-deployment.svg', alt: 'Server racks labelled Dev, Test, Staging and Prod' },
  monitoring: { src: '/images/card-monitoring-art.svg', fallback: '/images/card-monitoring.svg', alt: 'Team viewing a dashboard of active agents, executions and incidents' },
  cta: { src: '/images/cta-bg.svg', alt: '' },
};

export const ecosystem = {
  label: 'Technology ecosystem',
  heading: 'The *ecosystem* we design around',
  sub: 'Industry technologies that inform how we think about agent development and serving.',
  note: 'Shown for technical positioning only. These technologies are not implemented or integrated in the Olivexar application.',
  items: [
    { name: 'NeMo Agent Toolkit', icon: 'Workflow', text: 'Develop, profile, evaluate and optimize agent workflows.' },
    { name: 'Nemotron', icon: 'BrainCircuit', text: 'Models for language, reasoning and agentic AI.' },
    { name: 'NIM & Triton', icon: 'Boxes', text: 'Packaged inference microservices and model serving across environments.' },
    { name: 'CUDA', icon: 'Cpu', text: 'GPU-accelerated computing.' },
  ],
};

export const lifecycle = [
  { name: 'Development', icon: '/icons/development.svg', text: 'Draft profiles, instructions and task definitions.' },
  { name: 'Testing', icon: '/icons/testing.svg', text: 'Record test runs, results and open issues.' },
  { name: 'Staging', icon: '/icons/staging.svg', text: 'Log the release version and staging settings.' },
  { name: 'Production', icon: '/icons/production.svg', text: 'Track deployment date, status and owners.' },
  { name: 'Maintenance', icon: '/icons/maintenance.svg', text: 'Capture incidents, fixes and config changes.' },
  { name: 'Retirement', icon: '/icons/retirement.svg', text: 'Archive the agent with its full history intact.' },
];
