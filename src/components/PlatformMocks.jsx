import { Icon } from './ui';
import { stageStyle } from './DashboardPreview';

function Frame({ title, children }) {
  return (
    <div className="overflow-hidden rounded-card bg-ink p-5 text-white shadow-xl shadow-black/10" aria-label={`${title} — sample UI`} role="img">
      <div className="mb-4 flex items-center justify-between">
        <span className="font-display text-sm font-bold">{title}</span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-accent" />
        </span>
      </div>
      {children}
    </div>
  );
}

function ProfileMock() {
  return (
    <Frame title="Agent profile">
      <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] p-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent"><Icon name="Bot" /></span>
        <div className="flex-1">
          <p className="font-semibold">support-triage</p>
          <p className="text-xs text-white/60">Project · Customer Care · Owner: J. Perera</p>
        </div>
        <span className={`chip ${stageStyle.Production}`}>Production</span>
      </div>
      <p className="mt-4 text-xs uppercase tracking-wide text-white/60">Intended tasks</p>
      <ul className="mt-2 space-y-2 text-sm">
        {['Classify inbound tickets', 'Draft first-response replies', 'Escalate priority issues'].map((t) => (
          <li key={t} className="flex gap-2"><Icon name="Check" className="h-4 w-4 text-accent" />{t}</li>
        ))}
      </ul>
      <p className="mt-4 text-xs uppercase tracking-wide text-white/60">Capabilities</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {['ticket-search', 'kb-lookup', 'email-draft'].map((c) => <span key={c} className="chip bg-white/10 font-mono">{c}</span>)}
      </div>
    </Frame>
  );
}

function DiffMock() {
  return (
    <Frame title="config.yaml">
      <div className="mb-3 flex gap-2 text-xs">
        <span className="chip bg-white/10">v12</span><Icon name="ArrowRight" className="h-4 w-4 text-white/50" /><span className="chip bg-accent text-white">v13 · approved</span>
      </div>
      <pre className="overflow-x-auto rounded-xl bg-black/40 p-4 font-mono text-xs leading-6">
        <span className="text-white/60">  model_ref: </span>reasoning-model-a{'\n'}
        <span className="block bg-red-500/15 text-red-300">- temperature: 0.7</span>
        <span className="block bg-green-500/15 text-green-300">+ temperature: 0.3</span>
        <span className="text-white/60">  tools:</span>{'\n'}
        <span className="text-white/60">    - </span>kb-lookup{'\n'}
        <span className="block bg-green-500/15 text-green-300">+   - ticket-search</span>
      </pre>
      <p className="mt-3 text-xs text-white/60">Changed by Developer · Approved by Reviewer · 2 Nov, 14:32</p>
    </Frame>
  );
}

function EnvMock() {
  const rows = [['Development', 'v2.5.0-dev', 'Updated today'], ['Testing', 'v2.5.0-rc1', '3 runs logged'], ['Staging', 'v2.4.1', 'Deployed 28 Oct'], ['Production', 'v2.4.0', 'Deployed 21 Oct']];
  return (
    <Frame title="Environments">
      <ul className="space-y-2">
        {rows.map(([e, v, d]) => (
          <li key={e} className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.05] p-3">
            <span className="flex items-center gap-2"><Icon name="Server" className="h-4 w-4 text-white/60" /><span className="text-sm">{e}</span></span>
            <span className="font-mono text-xs text-white/70">{v}</span>
            <span className={`chip hidden sm:inline-flex ${stageStyle[e]}`}>{d}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function LogMock() {
  const rows = [['#4821', 'Summarise report', '00:04.2', 'Completed'], ['#4820', 'Classify ticket', '00:01.1', 'Completed'], ['#4819', 'Fetch KB article', '00:30.0', 'Error'], ['#4818', 'Draft reply', '00:02.7', 'Completed']];
  return (
    <Frame title="Execution records">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] text-left text-sm">
          <thead className="text-xs text-white/60"><tr><th className="pb-2 font-medium">ID</th><th className="pb-2 font-medium">Task</th><th className="pb-2 font-medium">Duration</th><th className="pb-2 font-medium">Status</th></tr></thead>
          <tbody>
            {rows.map(([id, t, d, s]) => (
              <tr key={id} className="border-t border-white/10">
                <td className="py-2.5 font-mono text-xs text-white/70">{id}</td><td className="py-2.5">{t}</td><td className="py-2.5 font-mono text-xs">{d}</td>
                <td className="py-2.5"><span className={`chip ${s === 'Error' ? 'bg-red-500/15 text-red-300' : 'bg-ok/15 text-green-300'}`}>{s}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

function RolesMock() {
  const perms = ['View records', 'Edit configs', 'Record deployments', 'Approve changes', 'Manage users'];
  const roles = ['Admin', 'Dev', 'Ops', 'Review'];
  const grid = [[1, 1, 1, 1], [1, 1, 0, 0], [1, 0, 1, 0], [1, 0, 0, 1], [1, 0, 0, 0]];
  return (
    <Frame title="Role matrix">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[340px] text-sm">
          <thead className="text-xs text-white/60"><tr><th className="pb-2 text-left font-medium">Permission</th>{roles.map((r) => <th key={r} className="pb-2 font-medium">{r}</th>)}</tr></thead>
          <tbody>
            {perms.map((p, i) => (
              <tr key={p} className="border-t border-white/10">
                <td className="py-2.5">{p}</td>
                {grid[i].map((v, j) => (
                  <td key={j} className="py-2.5 text-center">
                    {v ? <Icon name="CircleCheck" className="mx-auto h-4 w-4 text-accent" /> : <span className="text-white/25">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

const mocks = { profile: ProfileMock, diff: DiffMock, envs: EnvMock, log: LogMock, roles: RolesMock };

export default function PlatformMock({ type }) {
  const Cmp = mocks[type];
  return Cmp ? <Cmp /> : null;
}
