import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TbChevronLeft, TbChevronRight, TbEye } from 'react-icons/tb';

const AUTOPLAY_MS = 4200;

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
};

/**
 * Single-frame slideshow for "Course Completions" — one large image visible
 * at a time, sliding left/right on autoplay or via the arrow buttons.
 */
export default function CourseCarousel({ items, onOpen, height = 420 }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const count = items.length;
  const timerRef = useRef(null);

  const go = useCallback(
    (dir) => {
      setDirection(dir);
      setIndex((i) => (i + dir + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (paused || count <= 1) return undefined;
    timerRef.current = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(timerRef.current);
  }, [paused, count, go]);

  if (count === 0) return null;
  const item = items[index];

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl select-none"
      style={{ height }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={item.image}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ x: { type: 'spring', stiffness: 300, damping: 32 }, opacity: { duration: 0.25 } }}
          className="absolute inset-0 group cursor-pointer"
          onClick={() => onOpen(item)}
        >
          <img
            src={item.image}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(0deg, rgba(15,8,10,.88) 0%, rgba(15,8,10,.15) 45%, rgba(15,8,10,.05) 100%)' }}
          />
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 grid place-items-center"
            style={{ background: 'rgba(15,8,10,.25)' }}
          >
            <span className="w-11 h-11 rounded-full grid place-items-center" style={{ background: 'rgba(255,255,255,.16)', backdropFilter: 'blur(3px)' }}>
              <TbEye size={19} color="#fff" />
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
            <p className="text-white font-display font-semibold text-base md:text-lg leading-snug">
              {item.title}
            </p>
            {item.issuer && (
              <p className="text-white/75 text-xs md:text-sm mt-1">
                {item.issuer} &middot; {item.year}
              </p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {count > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous certificate"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full grid place-items-center transition-transform hover:scale-110"
            style={{ background: 'rgba(15,8,10,.45)', backdropFilter: 'blur(4px)', color: '#fff', border: '1px solid rgba(255,255,255,.25)' }}
          >
            <TbChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Next certificate"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-11 md:h-11 rounded-full grid place-items-center transition-transform hover:scale-110"
            style={{ background: 'rgba(15,8,10,.45)', backdropFilter: 'blur(4px)', color: '#fff', border: '1px solid rgba(255,255,255,.25)' }}
          >
            <TbChevronRight size={20} />
          </button>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1.5">
            {items.map((it, i) => (
              <button
                key={it.image}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={(e) => { e.stopPropagation(); setDirection(i > index ? 1 : -1); setIndex(i); }}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === index ? 22 : 7,
                  background: i === index ? '#fff' : 'rgba(255,255,255,.45)',
                }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
