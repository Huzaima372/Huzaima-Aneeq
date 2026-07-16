import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TbMenu2, TbX, TbSun, TbMoon } from 'react-icons/tb';
import Logo from './Logo';
import profile from '../data/profile.json';
import { useTheme } from '../context/ThemeContext';

// Home, About, Skills and Certifications all live as sections on the
// landing page ("/"), so they link to in-page anchors. Everything else
// is its own route.
const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/#about', label: 'About' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#certifications', label: 'Certifications' },
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'var(--bg-secondary)' : 'transparent',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
      }}
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 py-3">
        <NavLink to="/" className="flex items-center gap-2.5 group">
          <Logo size={36} />
          <span className="font-display font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
            {profile.name.split(' ')[0]}<span style={{ color: 'var(--accent-primary)' }}>.</span>
          </span>
        </NavLink>

        <div className="hidden lg:flex items-center gap-1">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `font-mono text-[13px] px-3 py-2 rounded-md transition-colors ${isActive ? '' : 'hover:opacity-80'}`
              }
              style={({ isActive }) => ({
                color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                background: isActive ? 'var(--surface)' : 'transparent',
              })}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="w-9 h-9 grid place-items-center rounded-full transition-transform hover:scale-105"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
          >
            {theme === 'dark' ? <TbSun size={17} /> : <TbMoon size={17} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 grid place-items-center rounded-full"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
          >
            {open ? <TbX size={18} /> : <TbMenu2 size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden"
            style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}
          >
            <div className="flex flex-col px-5 py-3">
              {LINKS.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.end}
                  onClick={() => setOpen(false)}
                  className="font-mono text-sm py-2.5 border-b"
                  style={({ isActive }) => ({
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    borderColor: 'var(--divider)',
                  })}
                >
                  {l.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
