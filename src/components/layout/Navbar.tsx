import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { algorithmCards } from '../../data/algorithms';

const navItems = [
  { label: 'Home', path: '/' },
  ...algorithmCards.map((card) => ({ label: card.title, path: card.path })),
];

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/30 bg-white/8 shadow-glow">
            <span className="text-lg font-bold text-cyan-200">Q</span>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/70">Quantum</p>
            <p className="text-lg font-semibold text-white">Algorithm Explorer</p>
          </div>
        </NavLink>

        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                [
                  'rounded-full px-4 py-2 text-sm transition duration-300',
                  isActive ? 'bg-white/12 text-white' : 'text-slate-300 hover:bg-white/6 hover:text-white',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
