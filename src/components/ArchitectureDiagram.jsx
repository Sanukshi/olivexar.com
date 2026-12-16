import { architecture } from '../data/platform';
import { ecosystem } from '../data/site';
import { EcosystemNote, Icon } from './ui';

function Node({ title, caption, icon, items, accent, step = 0, layer }) {
  const card = (
    <div style={{ animationDelay: `${step * 140}ms` }} className={`arch-node arch-step group relative rounded-card border bg-white p-5 ${accent ? 'arch-accent border-transparent bg-gradient-to-br from-white to-[#FFF1E8]' : 'border-line'}`}>
      {layer && <span className="arch-layer absolute -top-2.5 right-5 rounded-full bg-ink px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">{layer}</span>}
      <div className="flex items-center gap-3">
        <span className={`arch-icon flex h-10 w-10 items-center justify-center rounded-xl ${accent ? 'bg-accent text-white' : 'bg-surface text-text'}`}><Icon name={icon} /></span>
        <div>
          <h3 className="font-display font-bold">{title}</h3>
          {caption && <p className="text-xs text-muted">{caption}</p>}
        </div>
      </div>
      <ul className="mt-4 flex flex-wrap gap-1.5">
        {items.map((it, i) => <li key={it} style={{ transitionDelay: `${i * 40}ms` }} className="chip arch-chip bg-surface text-text">{it}</li>)}
      </ul>
    </div>
  );
  return accent ? <div className="arch-core rounded-card p-[2px]">{card}</div> : card;
}

function Connector({ step = 0 }) {
  return (
    <div className="arch-step flex justify-center py-2" style={{ animationDelay: `${step * 140}ms` }} aria-hidden="true">
      <svg width="20" height="36" viewBox="0 0 20 36" className="overflow-visible">
        <line x1="10" y1="0" x2="10" y2="28" stroke="#FF6A13" strokeWidth="2" className="arch-line" />
        <path d="M4 26 L10 34 L16 26" fill="none" stroke="#FF6A13" strokeWidth="2" />
        <circle cx="10" cy="2" r="3.5" fill="#FF6A13" className="arch-packet" style={{ animationDelay: `${step * 300}ms` }} />
        <circle cx="10" cy="2" r="2.5" fill="#FFB27A" className="arch-packet" style={{ animationDelay: `${step * 300 + 700}ms` }} />
      </svg>
    </div>
  );
}

export default function ArchitectureDiagram({ showEcosystem = true }) {
  const [users, web, app] = architecture.layers;
  return (
    <figure aria-label="Olivexar architecture diagram" className={`grid gap-8 lg:items-start ${showEcosystem ? 'lg:grid-cols-[1.6fr_1fr]' : 'mx-auto max-w-3xl'}`}>
      <div>
        <p className="arch-step mb-5 flex justify-center"><span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white/80 px-3 py-1 text-xs font-semibold text-accent-deep backdrop-blur"><span className="arch-live h-2 w-2 rounded-full bg-ok" />Live request flow</span></p>
        <Node {...users} step={0} layer="Access" />
        <Connector step={1} />
        <Node {...web} step={2} layer="Presentation" />
        <Connector step={3} />
        <Node {...app} accent step={4} layer="Application" />
        <Connector step={5} />
        <div className="grid gap-4 sm:grid-cols-2">
          {architecture.stores.map((s, i) => <Node key={s.title} {...s} step={6 + i} layer={i === 0 ? 'Data' : 'Storage'} />)}
        </div>
        <figcaption className="sr-only">
          Users by role access a responsive web app, which talks to a PHP/Laravel application that stores records in a SQL database and files in file storage.
        </figcaption>
      </div>

      {/* Deliberately not connected to the app — showcase only. */}
      {showEcosystem && <aside aria-labelledby="eco-box" className="rounded-card border-2 border-dashed border-muted/40 p-6">
        <h3 id="eco-box" className="font-display font-bold">Technology ecosystem <span className="font-normal text-muted">(showcase only)</span></h3>
        <ul className="mt-5 space-y-3">
          {ecosystem.items.map((e) => (
            <li key={e.name} className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-ink text-accent"><Icon name={e.icon} className="h-4 w-4" /></span>
              <div><p className="text-sm font-semibold">{e.name}</p><p className="text-xs text-muted">{e.text}</p></div>
            </li>
          ))}
        </ul>
        <EcosystemNote text={ecosystem.note} />
      </aside>}
    </figure>
  );
}
