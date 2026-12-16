import { testimonialItems } from './testimonials';

export const hero = {
  eyebrow: 'AgentOps workspace for AI teams',
  title: 'Build, deploy and govern your AI *agents*',
  sub: 'One AgentOps workspace for agent projects, configurations, deployments and execution records.',
  filters: [
    { name: 'usecase', label: 'Use case', options: ['Customer support agents', 'Research agents', 'Coding agents', 'Data agents', 'Internal ops agents'] },
  ],
  cta: 'Get started',
  chips: ['Role-based access', 'Version history', 'Audit logs'],
};

export const platformCards = {
  label: 'Platform',
  heading: 'Everything your agent lifecycle needs, in one *workspace*',
  sub: 'Replace scattered spreadsheets, docs and chat threads with one structured record of every agent.',
  items: [
    {
      title: 'Agent Projects & Profiles', image: 'projects', to: '/platform#projects',
      text: 'Organise agents by project, objective and owner.',
      bullets: ['Objectives, categories and status', 'Agent profiles with intended tasks', 'Capability and config references'],
    },
    {
      title: 'Configuration & Capabilities', image: 'configuration', to: '/platform#configuration',
      text: 'Keep every instruction and setting versioned.',
      bullets: ['Instructions and task definitions', 'Model, tool and permission references', 'Version history of authorised changes'],
    },
    {
      title: 'Deployment & Lifecycle', image: 'deployment', to: '/platform#deployment',
      text: 'Know what is released where — and when.',
      bullets: ['Environment and release records', 'Deployment dates and statuses', 'Six lifecycle stages tracked'],
    },
    {
      title: 'Execution Monitoring & Reporting', image: 'monitoring', to: '/platform#monitoring',
      text: 'Turn execution history into clear reports.',
      bullets: ['Execution records with errors', 'Performance summaries and incidents', 'Reports on deployments and changes'],
    },
  ],
};

export const included = {
  heading: 'Included in *every* plan',
  text: 'The core records every agent team needs, from day one.',
  items: [
    { label: 'Agent profiles', icon: 'Bot' },
    { label: 'Config version history', icon: 'GitBranch' },
    { label: 'Environment records', icon: 'Server' },
    { label: 'Execution logs', icon: 'ScrollText' },
    { label: 'Role-based access', icon: 'ShieldCheck' },
    { label: 'Activity audit trail', icon: 'History' },
  ],
};

export const howItWorks = {
  label: 'How it works',
  heading: 'From first draft to *production* — tracked at every stage',
  sub: 'Every agent moves through a clear lifecycle, with its records attached at each step.',
};

export const dashboard = {
  label: 'AgentOps dashboard',
  heading: 'See what your agents *did*',
  sub: 'Deployments, executions and incidents in one view — documented, searchable and reportable.',
};

export const audiences = {
  label: "Who it's for",
  heading: 'Made for the people who *ship* agents',
  items: [
    { title: 'AI & ML engineers', icon: '/icons/ai-ml-engineers.svg', text: 'Agent application developers and ML engineers who need one source of truth for profiles, instructions and config versions.' },
    { title: 'DevOps & platform engineers', icon: '/icons/devops-engineers.svg', text: 'Platform and AI infrastructure specialists who track environments, releases and operational incidents.' },
    { title: 'Technical leads & AI product managers', icon: '/icons/tech-leads-pms.svg', text: 'Leads, PMs and enterprise admins who need visibility, reports and accountable access control.' },
  ],
};

export const testimonials = {
  label: 'Testimonials',
  heading: 'Teams that keep their agents *in check*',
  sub: 'How AgentOps teams describe the problems Olivexar solves. Example quotes until customer testimonials are approved.',
  items: testimonialItems,
};

export const faq = {
  label: 'FAQ',
  heading: 'Questions, *answered*',
  items: [
    { q: 'What does Olivexar manage?', a: 'Olivexar centralizes AI agent projects, profiles, configurations, deployment records, execution histories and operational reporting.' },
    { q: 'Does Olivexar run or host my agents?', a: 'No. Olivexar manages agent information and operational records but does not execute agents or host AI models.' },
    { q: 'What user roles does Olivexar support?', a: 'Olivexar supports four roles: Administrator, Developer, Operator and Reviewer, each with defined access permissions.' },
    { q: 'How does version history work?', a: 'Authorized configuration changes are recorded with timestamps, authors and change summaries, allowing teams to track modifications.' },
    { q: 'Is my data secure?', a: 'Olivexar supports authentication, role-based access controls and activity logging to help protect information.' },
    { q: 'How does pricing scale?', a: 'Subscription plans are based on managed agents, projects, environments and team members, with additional enterprise options.' },
  ],
};

export const cta = {
  heading: 'Bring order to your *agent* operations',
  text: 'See how Olivexar gives your team one governed record of every agent.',
};
