import { Link } from 'react-router-dom';
import { TbArrowUp } from 'react-icons/tb';
import { iconMap } from '../utils/iconMap';
import Logo from './Logo';
import profile from '../data/profile.json';
import socials from '../data/socials.json';


const QUICK_LINKS = [
  { to: '/#about', label: 'About' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#certifications', label: 'Certifications' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--bg-secondary)', borderTop: '1px solid var(--border)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 grid md:grid-cols-3 gap-10 text-center md:text-left">
        <div>
          <div className="flex items-center justify-center md:justify-start gap-2.5 mb-3">
            <Logo size={32} />
            <span className="font-display font-semibold text-lg" style={{ color: 'var(--text-primary)' }}>
              {profile.name}
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0" style={{ color: 'var(--text-muted)' }}>
            {profile.tagline}
          </p>
        </div>

        <div>
          <p className="eyebrow mb-3">Quick Links</p>
          <ul className="space-y-2">
            {QUICK_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm hover:opacity-80 transition-opacity" style={{ color: 'var(--text-secondary)' }}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-3">Connect</p>
          <div className="flex justify-center md:justify-start gap-3 mb-4">
            {socials.map((s) => {
              const Icon = iconMap[s.icon];
              return (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="w-10 h-10 grid place-items-center rounded-full transition-transform hover:scale-110"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
                >
                  {Icon ? <Icon size={16} /> : s.name[0]}
                </a>
              );
            })}
          </div>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{profile.location}</p>
        </div>
      </div>

      <div
        className="max-w-7xl mx-auto px-6 md:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono"
        style={{ borderTop: '1px solid var(--divider)', color: 'var(--text-muted)' }}
      >
        <span>&copy; {year} {profile.name}. All rights reserved.</span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
          style={{ color: 'var(--accent-secondary)' }}
        >
          Back to top <TbArrowUp size={13} />
        </button>
      </div>
    </footer>
  );
}
