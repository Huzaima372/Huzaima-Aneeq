import { Link } from 'react-router-dom';

export default function Button({ to, href, onClick, children, variant = 'primary', icon: Icon, type = 'button', className = '' }) {
  const base = 'inline-flex items-center gap-2 font-mono text-sm font-medium px-5 py-2.5 rounded-lg transition-all duration-200 hover:-translate-y-0.5';
  const styles = {
    primary: { background: 'var(--btn-primary)', color: '#F3F6F3' },
    secondary: { background: 'transparent', color: 'var(--accent-primary)', border: '1px solid var(--btn-secondary)' },
    ghost: { background: 'var(--surface)', color: 'var(--text-primary)', border: '1px solid var(--border)' },
  };

  const content = (
    <>
      {children}
      {Icon && <Icon size={15} />}
    </>
  );

  const style = styles[variant];
  const cls = `${base} ${className}`;

  if (to) return <Link to={to} className={cls} style={style}>{content}</Link>;
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={cls} style={style}>{content}</a>;
  return (
    <button type={type} onClick={onClick} className={cls} style={style}>
      {content}
    </button>
  );
}
