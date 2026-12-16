// [N] limits are placeholders — replace with approved values.
export const pricing = {
  label: 'Pricing',
  heading: 'Flexible pricing for agent teams of *all sizes*',
  sub: 'Priced by agents, projects, environments and team members. Annual billing includes 2 months free.',
  plans: [
    {
      id: 'starter', name: 'Starter', shape: 'circle', monthly: 70, cta: 'Get started',
      note: 'Best for small agent teams',
      features: ['Up to [N] agents', '[N] projects', '1 environment', 'Configuration records', 'Execution logs'],
    },
    {
      id: 'team', name: 'Team', shape: 'triangle', monthly: 150, cta: 'Get started', popular: true,
      note: 'Most popular plan',
      features: ['All Starter features', '3 environments', 'Deployment & lifecycle tracking', 'Performance summaries', 'Incident records'],
    },
    {
      id: 'enterprise', name: 'Enterprise', shape: 'hexagon', monthly: null, cta: 'Contact sales', to: '/contact#demo',
      note: 'Built for organisations',
      features: ['All Team features', 'Organisational workspaces', 'Advanced permissions', 'Full audit history', 'Custom AgentOps workflows'],
    },
  ],
  compare: {
    columns: ['Starter', 'Team', 'Enterprise'],
    rows: [
      ['Price', '$70 / mo', '$150 / mo', 'Custom'],
      ['Agents', '[N]', '[N]', 'Custom'],
      ['Projects', '[N]', '[N]', 'Custom'],
      ['Environments', '1', '3', 'Unlimited'],
      ['Team members', '[N]', '[N]', 'Custom'],
      ['Configuration version history', true, true, true],
      ['Execution logs', true, true, true],
      ['Deployment & lifecycle tracking', false, true, true],
      ['Performance summaries', false, true, true],
      ['Incident records', false, true, true],
      ['Operational reports', false, false, true],
      ['Advanced roles & permissions', false, false, true],
      ['Full audit history', false, false, true],
      ['Organisational workspaces', false, false, true],
    ],
  },
  faq: [
    { q: 'Can I change plans later?', a: 'Yes. You can move between plans as your number of agents, projects, environments or team members changes.' },
    { q: 'What counts as an agent?', a: 'Each agent profile recorded in your workspace counts as one agent, regardless of how many versions of its configuration you keep.' },
    { q: 'How does annual billing work?', a: 'Annual billing is charged once per year and includes 2 months free — you pay for 10 months instead of 12.' },
    { q: 'Does any plan run or host agents?', a: 'No. All plans manage and document agent information and operational records; Olivexar does not execute agents or host models.' },
  ],
  // Maps Home pill-bar team size to a suggested plan.
  suggest: { '1–5': 'starter', '6–20': 'team', '21–100': 'team', '100+': 'enterprise' },
};
