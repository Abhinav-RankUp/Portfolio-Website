import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { navigation } from '../data/portfolio.js';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/85">
      <nav className="page-container flex h-[76px] items-center justify-between" aria-label="Main navigation">
        <a href="#home" onClick={closeMenu} className="flex items-center gap-3" aria-label="Abhinav Chaudhary home">
          <span className="grid size-10 place-items-center rounded-xl bg-slate-950 text-sm font-bold tracking-tight text-white dark:bg-white dark:text-slate-950">AC.</span>
          <span className="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">Abhinav Chaudhary</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">{item.label}</a>
          ))}
          <a href="#contact" className="button button-dark !min-h-10 !px-4 !text-xs">Let’s talk <ArrowUpRight size={15} /></a>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-xl border border-slate-200 text-slate-800 dark:border-slate-700 dark:text-white md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="page-container flex flex-col gap-1">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900">{item.label}</a>
            ))}
            <a href="#contact" onClick={closeMenu} className="button button-dark mt-3">Let’s talk <ArrowUpRight size={16} /></a>
          </div>
        </div>
      )}
    </header>
  );
}
