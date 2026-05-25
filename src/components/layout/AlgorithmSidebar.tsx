import { NavLink } from 'react-router-dom';
import { algorithmCards } from '../../data/algorithms';

export function AlgorithmSidebar() {
  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <div className="rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-xl shadow-glass">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-200/70">Navigation</p>
        <h3 className="mt-3 text-lg font-semibold text-white">Algorithm Selector</h3>
        <p className="mt-2 text-sm leading-6 text-slate-300">
          Jump between the three quantum experiences and compare their visual behavior side by side.
        </p>
      </div>

      <div className="space-y-3">
        {algorithmCards.map((card) => (
          <NavLink
            key={card.key}
            to={card.path}
            className={({ isActive }) =>
              [
                'block rounded-2xl border p-4 transition duration-300',
                isActive
                  ? 'border-cyan-300/30 bg-cyan-400/10 shadow-glow'
                  : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8',
              ].join(' ')
            }
          >
            <p className="text-sm font-semibold text-white">{card.title}</p>
            <p className="mt-1 text-xs leading-5 text-slate-300">{card.summary}</p>
          </NavLink>
        ))}
      </div>
    </aside>
  );
}
