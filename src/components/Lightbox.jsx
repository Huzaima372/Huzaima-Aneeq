import { motion, AnimatePresence } from 'framer-motion';
import { TbX, TbDownload } from 'react-icons/tb';

export default function Lightbox({ item, onClose }) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          style={{ background: 'rgba(15,8,10,0.9)' }}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full card-surface rounded-2xl overflow-hidden"
          >
            <img src={item.image} alt={item.title} className="w-full max-h-[70vh] object-contain bg-black/20" />
            <div className="p-5 flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-semibold" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                {item.issuer && <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{item.issuer} &middot; {item.year}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {item.pdf && (
                  <a
                    href={item.pdf}
                    download
                    className="w-10 h-10 grid place-items-center rounded-full"
                    style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--accent-primary)' }}
                    aria-label="Download certificate"
                  >
                    <TbDownload size={17} />
                  </a>
                )}
                <button
                  onClick={onClose}
                  className="w-10 h-10 grid place-items-center rounded-full"
                  style={{ background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
                  aria-label="Close"
                >
                  <TbX size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
