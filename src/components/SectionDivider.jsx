import { motion } from 'framer-motion';

/**
 * A slim decorative partition dropped between landing-page sections —
 * a gradient hairline with a small rotated accent mark in the center,
 * used to visually separate content blocks on the page.
 */
export default function SectionDivider() {
  return (
    <div className="relative max-w-5xl mx-auto px-6 md:px-8">
      <motion.div
        initial={{ opacity: 0, scaleX: 0.6 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="section-partition"
      >
        <span className="section-partition-mark" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
