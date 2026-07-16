import { motion } from 'framer-motion';

export default function SectionHeading({ label, title, subtitle, align = 'center' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className={`mb-10 ${align === 'center' ? 'text-center mx-auto' : ''}`}
    >
      {label && <p className="eyebrow mb-2">{label}</p>}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.08]" style={{ color: 'var(--text-primary)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base max-w-2xl ${align === 'center' ? 'mx-auto' : ''}`} style={{ color: 'var(--text-muted)' }}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
