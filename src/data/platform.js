export const platformPage = {
  label: 'Platform',
  heading: 'One workspace, total *control*',
  sub: 'Five connected modules that give every agent a clear, governed record — from first draft to retirement.',
  sections: [
    {
      id: 'projects', label: 'Agent Projects & Profiles', mock: 'profile',
      heading: 'Every agent has a *home*',
      text: 'Group agents into projects with objectives, categories, owners and status. Each agent profile records its intended tasks, capabilities and configuration references.',
      features: ['Projects with objectives, category, owner and status', 'Agent profiles with intended tasks', 'Capability lists and configuration references', 'Search and filter across all agents'],
    },
    {
      id: 'configuration', label: 'Configuration & Capabilities', mock: 'diff',
      heading: 'Configurations with a *memory*',
      text: 'Document instructions, task definitions, model references, operational settings, tool and external service references, and permissions — with a full history of authorised changes.',
      features: ['Instructions and task definitions', 'Model, tool and external service references', 'Operational settings and permissions', 'Version history with authorised changes'],
    },
    {
      id: 'deployment', label: 'Deployment & Lifecycle', mock: 'envs',
      heading: 'Know what is live, *everywhere*',
      text: 'Record deployment environments, release versions, deployment dates and statuses, and move each agent through clear lifecycle stages.',
      features: ['Environment and release version records', 'Deployment dates and statuses', 'Development → Testing → Staging → Production', 'Maintenance and retirement tracking'],
    },
    {
      id: 'monitoring', label: 'Execution Monitoring & Reporting', mock: 'log',
      heading: 'A clear record of every *run*',
      text: 'Log execution records with task, timestamps, completion status and errors. Summarise performance, document incidents and produce reports on deployments, config changes and executions.',
      features: ['Execution records with timestamps and errors', 'Performance summaries', 'Operational incident records', 'Deployment, change and execution reports'],
    },
    {
      id: 'governance', label: 'Access & Governance', mock: 'roles',
      heading: 'Access with *accountability*',
      text: 'Role-based access for Administrators, Developers, Operators and Reviewers, with activity logs for config changes, deployments, permission changes and admin actions.',
      features: ['Four built-in roles', 'Granular permissions per role', 'Activity logs for every change', 'Audit-ready history'],
    },
  ],
};

export const architecture = {
  label: 'Architecture',
  heading: 'Built on a clear, *governed* architecture',
  sub: 'A conventional, well-understood stack designed for traceability and access control.',
  layers: [
    { title: 'Users by role', icon: '/icons/users-by-role.svg', items: ['Administrator', 'Developer', 'Operator', 'Reviewer'] },
    { title: 'Responsive web app', icon: '/icons/responsive-web-app.svg', caption: 'Presentation layer', items: ['Dashboards', 'Forms & records', 'Reports'] },
    { title: 'PHP / Laravel application', icon: '/icons/laravel-app.svg', caption: 'Application layer', items: ['Authentication', 'Validation', 'Workflows', 'Reporting'] },
  ],
  stores: [
    { title: 'SQL database', icon: '/icons/sql-database.svg', items: ['Projects', 'Agents', 'Configs', 'Environments', 'Deployments', 'Executions', 'Incidents', 'Activity logs'] },
    { title: 'File storage', icon: '/icons/file-storage.svg', items: ['Config exports', 'Technical docs'] },
  ],
  governance: {
    label: 'Governance',
    heading: 'Governance & enterprise *readiness*',
    items: [
      { title: 'Configuration governance', icon: '/icons/configuration-governance.svg', text: 'Every configuration change is versioned, attributed and limited to authorised roles.' },
      { title: 'Deployment & execution traceability', icon: '/icons/deployment-traceability.svg', text: 'Link releases, environments and execution records so you can trace what ran where.' },
      { title: 'Access & operational accountability', icon: '/icons/access-accountability.svg', text: 'Role-based permissions and activity logs make every admin action accountable.' },
    ],
  },
};
