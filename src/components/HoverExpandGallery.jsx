import { motion } from 'framer-motion';
import { TbEye } from 'react-icons/tb';

/**
 * A row of panels that are equal-width by default and grow on hover —
 * a pure-CSS "expanding image gallery" effect (flex-grow driven by
 * :hover, no JS needed) rather than a static grid.
 */
export default function HoverExpandGallery({ items, onOpen, height = 340 }) {
  return (
    <div
      className="flex gap-2 md:gap-3 w-full overflow-hidden rounded-2xl"
      style={{ height }}
    >
      {items.map((item, i) => (
        <motion.div
          key={item.image}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          onClick={() => onOpen(item)}
          className="group relative flex-1 hover:flex-[2.4] transition-[flex-grow] duration-500 ease-out cursor-pointer overflow-hidden"
          style={{ minWidth: 56 }}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 transition-opacity duration-500"
            style={{ background: 'linear-gradient(0deg, rgba(15,8,10,.88) 0%, rgba(15,8,10,.15) 45%, rgba(15,8,10,.05) 100%)' }}
          />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center"
            style={{ background: 'rgba(15,8,10,.25)' }}
          >
            <span className="w-10 h-10 rounded-full grid place-items-center" style={{ background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(3px)' }}>
              <TbEye size={18} color="#fff" />
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
            <p className="text-white font-medium text-[11px] md:text-sm leading-snug line-clamp-2 whitespace-nowrap md:whitespace-normal overflow-hidden text-ellipsis">
              {item.title}
            </p>
            {item.issuer && (
              <p className="text-white/70 text-[10px] md:text-xs mt-0.5 whitespace-nowrap overflow-hidden text-ellipsis">
                {item.issuer}
              </p>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
