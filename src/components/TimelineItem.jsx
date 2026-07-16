import { motion } from 'framer-motion';

export default function TimelineItem({ item, index, isLast }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-10 pb-12"
    >
      {!isLast && (
        <span className="absolute left-[7px] top-4 bottom-0 w-px" style={{ background: 'var(--divider)' }} />
      )}
      <span
        className="absolute left-0 top-1.5 w-4 h-4 rounded-full grid place-items-center"
        style={{ background: 'var(--bg-primary)', border: '2px solid var(--accent-primary)' }}
      >
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent-primary)' }} />
      </span>

      <div className="card-surface rounded-xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 className="font-display text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{item.role}</h3>
          <span className="font-mono text-xs px-2.5 py-1 rounded-full" style={{ background: 'var(--surface)', color: 'var(--accent-secondary)' }}>
            {item.period}
          </span>
        </div>
        <p className="font-medium mb-3" style={{ color: 'var(--accent-primary)' }}>{item.company} &middot; {item.location}</p>
        <ul className="space-y-2 mb-4">
          {item.points.map((p, i) => (
            <li key={i} className="text-sm flex gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span style={{ color: 'var(--accent-secondary)' }}>▸</span>
              <span>{p}</span>
            </li>
          ))}
        </ul>
        {item.projects?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.projects.map((p) => (
              <span key={p} className="font-mono text-[11px] px-2 py-1 rounded-md" style={{ background: 'var(--surface)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                {p}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
