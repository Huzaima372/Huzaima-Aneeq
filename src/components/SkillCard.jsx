import { motion } from 'framer-motion';
import { iconMap } from '../utils/iconMap';
import { TbCode } from 'react-icons/tb';

export default function SkillCard({ skill, index = 0 }) {
  const Icon = iconMap[skill.icon] || TbCode;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
      whileHover={{ y: -4, borderColor: 'var(--accent-primary)' }}
      className="card-surface rounded-xl p-4 flex flex-col gap-3"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg grid place-items-center shrink-0" style={{ background: 'var(--surface)' }}>
          <Icon size={20} color="var(--accent-primary)" />
        </div>
        <span className="font-medium text-sm leading-tight" style={{ color: 'var(--text-primary)' }}>{skill.name}</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, var(--accent-secondary), var(--accent-primary))' }}
        />
      </div>
      <span className="font-mono text-[11px] self-end" style={{ color: 'var(--text-muted)' }}>{skill.level}%</span>
    </motion.div>
  );
}
