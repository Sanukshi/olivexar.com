import { Icon } from './ui';

// Sample preview data only — not real metrics.
const kpis = [
  { label: 'Active agents', value: '24', icon: 'Bot' },
  { label: 'Deployments this month', value: '11', icon: 'Rocket' },
  { label: 'Executions recorded', value: '3,482', icon: 'Activity' },
  { label: 'Open incidents', value: '2', icon: 'TriangleAlert' },
];
const bars = [
  ['Mon', 82, 6], ['Tue', 90, 4], ['Wed', 74, 9], ['Thu', 96, 3], ['Fri', 88, 5], ['Sat', 52, 2], ['Sun', 47, 1],
];
const deployments = [
  ['support-triage', 'v2.4.0', 'Production'],
  ['research-digest', 'v1.2.1', 'Staging'],
  ['code-reviewer', 'v0.9.0', 'Testing'],
  ['invoice-extractor', 'v3.0.2', 'Maintenance'],
];
const incidents = [
  ['Timeout spike on support-triage', 'Investigating', '12 min ago'],
  ['Tool reference outdated in data-sync', 'Resolved', 'Yesterday'],
];

export const stageStyle = {
  Development: 'bg-sky-400/15 text-sky-300',
  Testing: 'bg-violet-400/15 text-violet-300',
  Staging: 'bg-amber-400/15 text-amber-300',
  Production: 'bg-ok/15 text-green-300',
  Maintenance: 'bg-accent/20 text-orange-300',
  Retirement: 'bg-white/10 text-white/70',
};

export default function DashboardPreview() {
  const max = 100;
  return (
    <figure className="overflow-hidden rounded-card bg-ink p-4 text-white shadow-2xl shadow-black/20 md:p-6" aria-label="Sample AgentOps dashboard preview">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-display font-bold">Workspace overview</span>
        </div>
        <span className="chip bg-white/10 text-white/80"><Icon name="FlaskConical" className="h-3.5 w-3.5" /> Sample preview data</span>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <Icon name={k.icon} className="h-5 w-5 text-accent" />
            <p className="mt-3 font-display text-2xl font-extrabold">{k.value}</p>
            <p className="text-xs text-white/65">{k.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Executions — last 7 days</p>
            <div className="flex gap-3 text-xs text-white/65">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-accent" />Succeeded</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-white/40" />Failed</span>
            </div>
          </div>
          <svg viewBox="0 0 280 140" className="mt-4 w-full" role="img" aria-label="Bar chart of sample succeeded and failed executions per day">
            {[0, 35, 70, 105].map((y) => <line key={y} x1="0" x2="280" y1={y + 5} y2={y + 5} stroke="#fff" strokeOpacity=".07" />)}
            {bars.map(([d, ok, fail], i) => {
              const x = 10 + i * 39;
              const hOk = (ok / max) * 105;
              const hF = (fail / max) * 105 * 3;
              return (
                <g key={d}>
                  <rect x={x} y={110 - hOk} width="14" height={hOk} rx="3" fill="#FF6A13" />
                  <rect x={x + 16} y={110 - hF} width="8" height={hF} rx="2" fill="#fff" fillOpacity=".4" />
                  <text x={x + 12} y="132" textAnchor="middle" fontSize="9" fill="#fff" fillOpacity=".6">{d}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm font-semibold">Recent incidents</p>
          <ul className="mt-3 space-y-2">
            {incidents.map(([t, s, w]) => (
              <li key={t} className="flex items-start justify-between gap-3 rounded-xl bg-white/[0.04] p-3">
                <div>
                  <p className="text-sm">{t}</p>
                  <p className="text-xs text-white/60">{w}</p>
                </div>
                <span className={`chip shrink-0 ${s === 'Resolved' ? 'bg-ok/15 text-green-300' : 'bg-accent/20 text-orange-300'}`}>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.04] p-4">
        <p className="text-sm font-semibold">Recent deployments</p>
        <table className="mt-3 w-full min-w-[420px] text-left text-sm">
          <thead className="text-xs text-white/60">
            <tr><th className="pb-2 font-medium">Agent</th><th className="pb-2 font-medium">Release</th><th className="pb-2 font-medium">Stage</th></tr>
          </thead>
          <tbody>
            {deployments.map(([a, v, s]) => (
              <tr key={a} className="border-t border-white/10">
                <td className="py-2.5 font-mono text-xs">{a}</td>
                <td className="py-2.5 text-white/75">{v}</td>
                <td className="py-2.5"><span className={`chip ${stageStyle[s]}`}>{s}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
