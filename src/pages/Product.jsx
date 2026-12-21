import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Reveal, SectionHeader } from '../components/ui';
import usePageMeta from '../hooks/usePageMeta';

const modules = [
  { title: 'Agent Projects & Profiles', text: 'Group agents by project, objective, category, owner, and status. Profiles store intended tasks, capabilities, and configuration references.', icon: 'FolderArchive' },
  { title: 'Configuration & Capabilities', text: 'Versioned records for instructions, task definitions, model/tool references, permissions, and authorized change history.', icon: 'GitBranch' },
  { title: 'Deployment & Lifecycle', text: 'Environment registration, release versions, deployment dates, statuses, and tracking across all six lifecycle stages.', icon: 'Rocket' },
  { title: 'Execution Monitoring & Reporting', text: 'Stored execution records with timestamps, completion statuses, error details, performance summaries, incident notes, and operational reports.', icon: 'Activity' },
  { title: 'Access & Governance', text: 'Secure authentication, role-based access for Administrators, Developers, Operators, and Reviewers, plus activity logs for governed changes.', icon: 'ShieldCheck' },
];

const lifecycle = [
  ['01', 'Development', 'Draft profiles, instructions, and task definitions.', 'Code2'],
  ['02', 'Testing', 'Record test runs, results, and open issues.', 'FlaskConical'],
  ['03', 'Staging', 'Log the release version and staging settings.', 'Layers'],
  ['04', 'Production', 'Track deployment date, status, and owners.', 'Rocket'],
  ['05', 'Maintenance', 'Capture incidents, fixes, and config changes.', 'Wrench'],
  ['06', 'Retirement', 'Archive the agent with its full history intact.', 'Archive'],
];

const previewTabs = [
  { id: 'profile', label: 'Agent profile' },
  { id: 'deployments', label: 'Deployments' },
  { id: 'incidents', label: 'Incidents' },
];

const showcase = [
  ['NeMo Agent Toolkit', 'Workflow', 'Open-source toolkit for developing, profiling, evaluating, and optimizing AI agent systems and agent workflows.'],
  ['Nemotron', 'BrainCircuit', "NVIDIA's family of models designed for language, reasoning, and agent-oriented AI applications."],
  ['NIM & Triton', 'Boxes', 'NVIDIA NIM provides packaged AI inference microservices; Triton Inference Server supports deploying and serving AI models across diverse compute environments.'],
  ['CUDA', 'Cpu', "NVIDIA's parallel computing platform and programming model for GPU-accelerated computing applications."],
];

const roadmap = [
  ['01', 'Core AgentOps Workspace Foundation', 'Stabilize project, agent profile, configuration versioning, and RBAC workflows on PHP/Laravel and SQL.'],
  ['02', 'Lifecycle & Environment Governance', 'Expand environment records, release audit trails, and approval gates across all six lifecycle stages.'],
  ['03', 'Execution Records & Incident Reporting', 'Enhance structured execution history ingestion views, error categorization, and exportable incident reports.'],
  ['04', 'Configuration Export & Documentation Hub', 'Standardize versioned config exports, technical document storage, and change-diff previews.'],
  ['05', 'Inference Ecosystem Feasibility Review', 'Evaluate optional future alignment with NVIDIA NeMo Agent Toolkit, Nemotron, and NIM/Triton workflows.'],
  ['06', 'Enterprise Workspace Readiness', 'Assess multi-team workspace isolation, expanded permission scopes, and custom AgentOps reporting workflows.'],
];

export default function Product() {
  usePageMeta('Product', 'One governed AgentOps workspace for AI agent projects, versioned configurations, deployment records, execution histories, and role-based governance.');
  const [previewTab, setPreviewTab] = useState('profile');
  const workspaceUrl = 'https://app.olivexar.com';

  const switchTab = (event, index) => {
    const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % previewTabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + previewTabs.length) % previewTabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = previewTabs.length - 1;
    setPreviewTab(previewTabs[next].id);
    document.getElementById(`product-tab-${previewTabs[next].id}`)?.focus();
  };

  return (
    <>
      <section id="top" aria-labelledby="product-title" className="relative isolate overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_20%,rgba(255,106,19,.18),transparent_28%),linear-gradient(135deg,#121212,#1b1b1b)]" aria-hidden="true" />
        <div className="wrap relative grid min-h-[720px] items-center gap-12 pb-24 pt-32 lg:grid-cols-[1.02fr_.98fr] lg:pt-36">
          <Reveal>
            <p className="chip border border-accent/40 bg-accent/10 text-orange-200"><span className="h-1.5 w-1.5 rounded-full bg-accent" />AGENTOPS WORKSPACE</p>
            <h1 id="product-title" className="mt-6 max-w-3xl font-display text-[40px] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl">One governed workspace for your AI agent lifecycle</h1>
            <p className="mt-6 max-w-xl text-base text-white/75 md:text-lg">Centralize agent projects, versioned configurations, deployment records, execution histories, and role-based governance—replacing fragmented docs, spreadsheets, and chat threads.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={workspaceUrl} className="btn-primary">Launch Workspace <Icon name="ArrowUpRight" className="h-4 w-4" /></a>
              <a href="#modules" className="btn-outline-light">Explore Capabilities</a>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-3 shadow-2xl shadow-black/50 backdrop-blur">
              <div className="rounded-[20px] bg-white p-5 md:p-7">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-muted">Agent record</p><p className="mt-1 font-display text-xl font-bold">support-triage <span className="text-muted">· v2.4.0</span></p></div>
                  <span className="chip bg-orange-50 text-accent-deep">Production</span>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-line p-4"><p className="text-xs text-muted">Configuration</p><p className="mt-2 font-semibold">Config v13</p><p className="mt-1 text-sm text-muted">Approved by Reviewer</p></div>
                  <div className="rounded-2xl border border-line p-4"><p className="text-xs text-muted">Accountability</p><p className="mt-2 flex items-center gap-2 font-semibold"><span className="h-2 w-2 rounded-full bg-ok" />Activity logged</p></div>
                </div>
                <p className="mt-5 rounded-xl bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-wider text-muted">Illustrative / Sample preview data</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="overflow-hidden rounded-t-shell bg-surface pb-20 md:pb-28">
        <section id="overview" aria-labelledby="overview-title" className="wrap pt-20 md:pt-28">
          <div className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-start">
            <Reveal><p className="text-[13px] font-medium text-muted"><span className="mr-2 inline-block h-2 w-2 rounded-full bg-text" />THE PRODUCT RECORD</p></Reveal>
            <Reveal delay={80}>
              <h2 id="overview-title" className="h2">A centralized system of record for agent operations</h2>
              <p className="mt-5 max-w-3xl text-muted">Fragmented agent instructions, configurations, deployment notes, and execution logs make operational accountability difficult. Olivexar connects these records in one governed workspace.</p>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="rounded-card border border-line bg-white p-7"><p className="text-sm font-bold text-accent-deep">WHAT OLIVEXAR MANAGES</p><p className="mt-3 text-sm text-muted">Profiles, versioned configurations, releases, execution records, incidents, and role-based governance.</p></div>
              <div className="rounded-card border border-ink/10 bg-ink p-7 text-white"><p className="text-sm font-bold text-orange-300">CORE SCOPE LIMITATION</p><p className="mt-3 text-sm text-white/70">Olivexar does not run agents, host AI models, provide autonomous orchestration, connect directly to external inference infrastructure, or run automated deployment pipelines.</p></div>
            </div>
          </Reveal>
        </section>

        <section id="modules" aria-labelledby="modules-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="CORE PRODUCT" id="modules-title" heading="Five connected *modules*" sub="A consistent operating record from agent profile through incident accountability." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((item, i) => (
              <Reveal key={item.title} delay={i * 60} className={`card p-7 ${i === 4 ? 'md:col-span-2 xl:col-span-1' : ''}`}>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-accent-deep"><Icon name={item.icon} className="h-6 w-6" /></span>
                <h3 className="mt-6 font-display text-xl font-bold">{item.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="lifecycle" aria-labelledby="lifecycle-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="HOW IT WORKS" id="lifecycle-title" heading="A governed six-stage *lifecycle*" sub="Each agent progresses through traceable operational stages." />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lifecycle.map(([number, title, text, icon]) => (
              <li key={number} className="hiw-card card p-6">
                <div className="flex items-center justify-between"><span className="hiw-num">{number}</span><span className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-accent-deep"><Icon name={icon} className="h-5 w-5" /></span></div>
                <h3 className="mt-5 font-display text-lg font-bold">{title}</h3><p className="mt-2 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="preview" aria-labelledby="preview-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="INTERACTIVE APPLICATION PREVIEW" id="preview-title" heading="Explore a *sample workspace*" sub="Frontend-only preview. No backend calls or live telemetry." />
          <div className="rounded-card border border-line bg-ink p-4 text-white md:p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[.16em] text-orange-300">Sample Preview Data</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[['24','Active agents'],['11','Deployments this month'],['3,482','Executions recorded'],['2','Open incidents']].map(([value,label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5"><p className="font-display text-3xl font-bold">{value}</p><p className="mt-1 text-sm text-white/60">{label}</p></div>
              ))}
            </div>
            <div className="mt-5 rounded-2xl bg-white p-4 text-text md:p-6">
              <div role="tablist" aria-label="Sample workspace views" className="flex flex-wrap gap-2 border-b border-line pb-4">
                {previewTabs.map((tab, index) => (
                  <button key={tab.id} type="button" role="tab" id={`product-tab-${tab.id}`} aria-selected={previewTab === tab.id} aria-controls={`product-panel-${tab.id}`} tabIndex={previewTab === tab.id ? 0 : -1} onClick={() => setPreviewTab(tab.id)} onKeyDown={(event) => switchTab(event, index)} className={`min-h-[44px] rounded-full px-4 text-sm font-semibold ${previewTab === tab.id ? 'bg-ink text-white' : 'bg-surface text-muted hover:text-text'}`}>{tab.label}</button>
                ))}
              </div>
              {previewTab === 'profile' && <div id="product-panel-profile" role="tabpanel" aria-labelledby="product-tab-profile" className="mt-5 grid gap-6 lg:grid-cols-2">
                <div><p className="text-xs uppercase tracking-wider text-muted">Agent Profile</p><h3 className="mt-2 font-display text-2xl font-bold">support-triage</h3><dl className="mt-5 grid grid-cols-2 gap-3 text-sm"><div className="rounded-xl bg-surface p-3"><dt className="text-muted">Owner</dt><dd className="mt-1 font-semibold">J. Perera</dd></div><div className="rounded-xl bg-surface p-3"><dt className="text-muted">Project</dt><dd className="mt-1 font-semibold">Customer Care</dd></div><div className="col-span-2 rounded-xl bg-surface p-3"><dt className="text-muted">Stage</dt><dd className="mt-1 font-semibold">Production</dd></div></dl></div>
                <div className="grid gap-4 sm:grid-cols-2"><div><p className="text-sm font-bold">Tasks</p><ul className="mt-3 space-y-2 text-sm text-muted">{['Classify inbound tickets','Draft first-response replies','Escalate priority issues'].map((x)=><li key={x} className="flex gap-2"><Icon name="CircleCheck" className="mt-0.5 h-4 w-4 text-accent" />{x}</li>)}</ul></div><div><p className="text-sm font-bold">Capabilities</p><ul className="mt-3 flex flex-wrap gap-2">{['ticket-search','kb-lookup','email-draft'].map((x)=><li key={x} className="chip bg-orange-50 text-accent-deep">{x}</li>)}</ul></div></div>
              </div>}
              {previewTab === 'deployments' && <div id="product-panel-deployments" role="tabpanel" aria-labelledby="product-tab-deployments" className="mt-5 overflow-x-auto">
                <table className="w-full min-w-[560px] text-left text-sm"><caption className="sr-only">Recent deployments sample data</caption><thead className="text-xs uppercase text-muted"><tr><th className="py-3">Agent</th><th className="py-3">Release</th><th className="py-3">Environment</th></tr></thead><tbody>{[['support-triage','v2.4.0','Production'],['research-digest','v1.2.1','Staging'],['code-reviewer','v0.9.0','Testing'],['invoice-extractor','v3.0.2','Maintenance']].map((r)=><tr key={r[0]} className="border-t border-line"><td className="py-4 font-semibold">{r[0]}</td><td className="py-4">{r[1]}</td><td className="py-4">{r[2]}</td></tr>)}</tbody></table>
              </div>}
              {previewTab === 'incidents' && <div id="product-panel-incidents" role="tabpanel" aria-labelledby="product-tab-incidents" className="mt-5 space-y-3">
                {[['Timeout spike','support-triage','Investigating'],['Tool reference outdated','data-sync','Resolved']].map(([title,agent,status])=><div key={title} className="flex flex-col gap-2 rounded-2xl border border-line p-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-semibold">{title} on <span className="text-accent-deep">{agent}</span></p><p className="mt-1 text-xs text-muted">Sample incident record</p></div><span className="chip w-fit bg-surface">{status}</span></div>)}
              </div>}
            </div>
          </div>
        </section>

        <section id="architecture" aria-labelledby="architecture-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="TECHNICAL ARCHITECTURE" id="architecture-title" heading="The implemented *application stack*" sub="A responsive, governed web application built on PHP/Laravel and SQL storage." />
          <div className="grid gap-4 lg:grid-cols-[.8fr_1fr_1fr_1.2fr]">
            {[
              ['Users by Role','Users','Administrator · Developer · Operator · Reviewer','User'],
              ['Presentation Layer','Web Application','Dashboards · Forms & records · Reports','MonitorSmartphone'],
              ['Application Layer','PHP / Laravel','Authentication · Validation · Workflows · Reporting','ServerCog'],
              ['Data & Storage','SQL + File Storage','Projects, agents, configs, environments, deployments, executions, incidents, logs + config exports and documentation','Database'],
            ].map(([title,sub,text,icon],i)=><Reveal key={title} delay={i*70} className="card p-6"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-accent-deep"><Icon name={icon} className="h-5 w-5"/></span><p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted">{title}</p><h3 className="mt-2 font-display text-lg font-bold">{sub}</h3><p className="mt-3 text-sm text-muted">{text}</p></Reveal>)}
          </div>
          <div className="mt-5 rounded-2xl border border-accent/20 bg-orange-50 px-5 py-4 text-sm text-accent-deep"><strong>Implemented Application Stack</strong> — the architecture above defines the core Olivexar implementation. The NVIDIA ecosystem below is separate and proposed only.</div>
        </section>

        <section id="showcase" aria-labelledby="showcase-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="TECHNOLOGY FOUNDATION" id="showcase-title" heading="NVIDIA technical *showcase*" sub="Presented for technical positioning and ecosystem awareness only. These technologies are not implemented, integrated, or deployed in Olivexar's core web application." />
          <div className="grid gap-5 md:grid-cols-2">
            {showcase.map(([title,icon,text],i)=><Reveal key={title} delay={i*70} className="card p-7"><div className="flex items-start justify-between gap-4"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-accent-deep"><Icon name={icon} className="h-6 w-6"/></span><span className="chip border border-accent/25 bg-accent/10 text-accent-deep">PROPOSED / SHOWCASE</span></div><h3 className="mt-6 font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{text}</p></Reveal>)}
          </div>
        </section>

        <section id="governance" aria-labelledby="governance-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="ENTERPRISE READINESS" id="governance-title" heading="Governance, without unverified *claims*" sub="Three controls grounded in the Olivexar core scope." />
          <div className="grid gap-5 md:grid-cols-3">
            {[['Configuration Governance','Every config change is versioned, attributed, and restricted to authorized roles.','GitBranch'],['Deployment & Execution Traceability','Preserved links between agent versions, environments, execution records, and operational incidents.','History'],['Access & Operational Accountability','Role-based permissions and activity logs across configuration changes, deployments, and administrative actions.','ShieldCheck']].map(([title,text,icon],i)=><Reveal key={title} delay={i*70} className="card p-7"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white"><Icon name={icon} className="h-5 w-5"/></span><h3 className="mt-6 font-display text-xl font-bold">{title}</h3><p className="mt-3 text-sm text-muted">{text}</p></Reveal>)}
          </div>
        </section>

        <section id="roadmap" aria-labelledby="roadmap-title" className="mx-5 mt-20 rounded-card bg-ink px-5 py-16 text-white md:mx-8 md:px-10 md:py-20 xl:mx-auto xl:max-w-site">
          <div className="mb-10"><p className="font-mono text-xs uppercase tracking-[.18em] text-orange-300">Q3–Q4 PRODUCT PLAN</p><h2 id="roadmap-title" className="mt-4 h2">Advanced Technology Roadmap — Q3–Q4 Plan</h2><p className="mt-3 text-lg text-white/70">Planned Milestones &amp; Development Stages.</p></div>
          <div className="grid gap-4 md:grid-cols-2">
            {roadmap.map(([number,title,text])=><article key={number} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"><div className="flex items-center justify-between"><span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 font-mono text-xs text-orange-300">{number}</span><span className="chip border border-white/15 text-xs text-white/75">PLANNED</span></div><h3 className="mt-5 font-display text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-white/65">{text}</p></article>)}
          </div>
        </section>

        <section id="use-cases" aria-labelledby="use-cases-title" className="wrap pt-20 md:pt-28">
          <SectionHeader label="INDUSTRY USE CASES" id="use-cases-title" heading="Built around real operational *teams*" sub="Practical records for agent programs across the business." />
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[['Customer Support Agents','Track triage configs, KB-lookup capabilities, and timeout incidents.','Users'],['Research & Data Agents','Version prompts, tool references, and scheduled execution logs.','BrainCircuit'],['Coding & Engineering Agents','Govern staging-to-production releases and reviewer approvals.','Code2'],['Internal Ops Agents','Maintain accountable records across finance, IT, and operations teams.','Layers']].map(([title,text,icon],i)=><Reveal key={title} delay={i*60} className="card p-6"><Icon name={icon} className="h-6 w-6 text-accent-deep"/><h3 className="mt-5 font-display text-lg font-bold">{title}</h3><p className="mt-3 text-sm text-muted">{text}</p></Reveal>)}
          </div>
        </section>

        <section id="final-cta" aria-labelledby="final-cta-title" className="wrap pt-20 md:pt-28">
          <Reveal className="rounded-card bg-ink px-6 py-12 text-center text-white md:px-12 md:py-16">
            <h2 id="final-cta-title" className="h2">Bring order to your agent operations</h2><p className="mx-auto mt-4 max-w-xl text-white/70">See how Olivexar gives your team one governed record of every agent.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/contact#demo" className="btn-primary">Request a Demo</Link><a href={workspaceUrl} className="btn-outline-light">Launch Workspace</a></div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
