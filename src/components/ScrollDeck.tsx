import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import type { MotionValue } from 'framer-motion';

export type DeckCard = {
  title: string;
  subtitle: string;
  tags: string[];
  image: string;
  date?: string;
  accentColor: string;
};

type ScrollDeckProps = {
  items: DeckCard[];
  sectionTitle: string;
  sectionSubtitle: string;
};

/* ─── Individual Card in the Deck ─── */
function CardInDeck({
  item,
  index,
  totalItems,
  scrollProgress,
}: {
  item: DeckCard;
  index: number;
  totalItems: number;
  scrollProgress: MotionValue<number>;
}) {
  /* Relative position: 0 = front/active, 1+ = behind, negative = dismissed */
  const relativePos = useTransform(scrollProgress, (progress: number) => {
    const clamped = Math.max(0, Math.min(1, progress));
    const activeIndex = clamped * (totalItems - 1);
    return index - activeIndex;
  });

  /* ─ Horizontal offset: behind cards fan to the right ─ */
  const x = useTransform(relativePos, (pos: number) => {
    if (pos < -0.5) return -350;
    if (pos < 0) return pos * 600;
    return Math.min(pos * 28, 84);
  });

  /* ─ Vertical offset: behind cards shift up ─ */
  const y = useTransform(relativePos, (pos: number) => {
    if (pos < -0.5) return -100;
    if (pos < 0) return pos * 150;
    return -Math.min(pos * 16, 48);
  });

  /* ─ Scale: behind cards shrink slightly ─ */
  const scale = useTransform(relativePos, (pos: number) => {
    if (pos < -0.5) return 0.9;
    if (pos < 0) return 1 + pos * 0.1;
    return Math.max(1 - pos * 0.04, 0.84);
  });

  /* ─ Opacity: dismissed cards fade, far-back cards hidden ─ */
  const opacity = useTransform(relativePos, (pos: number) => {
    if (pos < -0.3) return 0;
    if (pos < 0) return 1 + pos * 2.5;
    if (pos < 4) return 1;
    return 0;
  });

  /* ─ Content overlay: behind cards fade their content so only edges show ─ */
  const overlayOpacity = useTransform(relativePos, (pos: number) => {
    if (pos <= 0.15) return 0;       // Front card: fully visible
    if (pos < 0.6) return (pos - 0.15) * 1.8; // Transitioning: content fading
    return Math.min(0.8 + (pos - 0.6) * 0.2, 0.92); // Behind: mostly hidden
  });

  /* ─ Rotation: subtle fan effect ─ */
  const rotateZ = useTransform(relativePos, (pos: number) => {
    if (pos < -0.5) return -6;
    if (pos < 0) return pos * 10;
    return Math.min(pos * 1.5, 4);
  });

  /* ─ Z-index: front card on top ─ */
  const zIndex = useTransform(relativePos, (pos: number) => {
    return Math.round(Math.max(0, 20 - pos * 5));
  });

  /* ─ Shadow: deeper for front card, paper-like ─ */
  const boxShadow = useTransform(relativePos, (pos: number) => {
    if (pos <= 0)
      return '0 1px 1px rgba(0,0,0,0.06), 0 4px 8px rgba(0,0,0,0.04), 0 16px 40px rgba(0,0,0,0.08), 0 30px 60px -10px rgba(0,0,0,0.1)';
    if (pos < 1.5)
      return '0 1px 2px rgba(0,0,0,0.05), 0 8px 24px rgba(0,0,0,0.06), 0 20px 40px -10px rgba(0,0,0,0.06)';
    return '0 4px 16px rgba(0,0,0,0.04), 0 10px 30px -8px rgba(0,0,0,0.04)';
  });

  // Create a solid pastel background color matching the manila folder theme, slightly tinted by the accent color
  const cardBgColor = `color-mix(in srgb, ${item.accentColor} 5%, #f9f7f1)`;

  return (
    <motion.div
      style={{
        x,
        y,
        scale,
        opacity,
        rotateZ,
        zIndex,
        boxShadow,
        position: 'absolute' as const,
        inset: 0,
        backgroundColor: cardBgColor,
      }}
      className="rounded-md border border-black/10 overflow-hidden shadow-xl"
    >
      {/* Washi tape decoration */}
      <div
        className="washi-tape z-10"
        style={{
          top: '-12px',
          left: '50%',
          transform: 'translateX(-50%) rotate(-1deg)',
          opacity: 0.9,
          backgroundColor: '#e3d5c8', // Neutral tape color matching manila vibe
          width: '130px',
          height: '32px',
          position: 'absolute'
        }}
      />

      {/* Card content */}
      <div className="relative z-[2] p-6 md:p-10 flex flex-col md:flex-row w-full h-full gap-6 md:gap-10">
        {/* Left Side: Text and Tags */}
        <div className="w-full md:w-[35%] flex flex-col justify-center">
          <div className="mb-4">
            {item.date && (
              <span className="font-handwriting text-primary text-sm md:text-base font-bold tracking-wider block mb-2 opacity-80">
                {item.date}
              </span>
            )}
            <h3 className="text-2xl md:text-4xl font-bold text-[#1a1a1a] tracking-tight font-sans leading-tight">
              {item.title}
            </h3>
            <p className="text-[#4a4a4a] text-sm md:text-lg mt-3 md:mt-4 font-sans leading-relaxed">
              {item.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mt-2 md:mt-6">
            {item.tags.map((tag, tagIndex) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-[11px] md:text-[12px] font-bold uppercase tracking-wider text-[#555] border border-black/10 shadow-sm rounded-sm bg-white/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right Side: Certificate Image (Object contain, no extra background block) */}
        <div className="w-full md:w-[65%] h-[240px] md:h-full flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-contain drop-shadow-md rounded-sm"
            loading="lazy"
          />
        </div>
      </div>

      {/* ── Content fade overlay for behind cards ── */}
      <motion.div
        style={{ opacity: overlayOpacity, backgroundColor: cardBgColor }}
        className="absolute inset-0 pointer-events-none z-[3] rounded-[2px]"
      />
    </motion.div>
  );
}

/* ─── Progress Dots ─── */
function ProgressDots({
  total,
  scrollProgress,
}: {
  total: number;
  scrollProgress: MotionValue<number>;
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  useMotionValueEvent(scrollProgress, 'change', (latest: number) => {
    const clamped = Math.max(0, Math.min(1, latest));
    const idx = Math.round(clamped * (total - 1));
    if (idx !== activeIdx) setActiveIdx(idx);
  });

  return (
    <div className="flex items-center gap-2 mt-4 md:mt-6">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`rounded-full transition-all duration-300 ease-out ${
            i === activeIdx
              ? 'w-7 h-2.5 bg-primary'
              : 'w-2.5 h-2.5 bg-black/15 hover:bg-black/25'
          }`}
        />
      ))}
    </div>
  );
}

/* ─── Main ScrollDeck Component ─── */
export default function ScrollDeck({ items, sectionTitle, sectionSubtitle }: ScrollDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  /* Clamp and add a small initial dead-zone (pause) so the section "settles" before animating */
  const clampedProgress = useTransform(scrollYProgress, (v: number) => {
    const pauseAmount = 0.08; // 8% of the scroll height acts as a "pause"
    if (v <= pauseAmount) return 0;
    
    // Map the remaining [pauseAmount, 1] range back to [0, 1]
    const adjusted = (v - pauseAmount) / (1 - pauseAmount);
    return Math.max(0, Math.min(1, adjusted));
  });

  /* Slight spring smoothing for a premium feel */
  const smoothProgress = useSpring(clampedProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001,
  });

  /* Each card gets ~60vh of scroll space, plus 1 viewport for the final card */
  const scrollHeight = items.length <= 1 ? '100vh' : `${(items.length - 1) * 60 + 120}vh`;

  return (
    <section
      id="certificates"
      ref={containerRef}
      className="relative w-full max-w-7xl mx-auto"
      style={{ height: scrollHeight, minHeight: '200vh' }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 sm:px-6 md:px-12 overflow-hidden">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-4 md:mb-6"
        >
          <h2 className="text-3xl md:text-5xl font-sans font-black uppercase tracking-tighter text-primary">
            {sectionTitle}
          </h2>
          <p className="text-[#6b6b6b] text-base md:text-lg font-medium mt-2">
            {sectionSubtitle}
          </p>
        </motion.div>

        {/* Card Stack Container */}
        <div className="relative w-[92vw] max-w-[1100px] h-[65vh] min-h-[450px] max-h-[750px] mt-4 md:mt-8">
          {items.map((item, i) => (
            <CardInDeck
              key={i}
              item={item}
              index={i}
              totalItems={items.length}
              scrollProgress={smoothProgress}
            />
          ))}
        </div>

        {/* Progress Dots */}
        <ProgressDots total={items.length} scrollProgress={smoothProgress} />

        {/* Scroll hint (subtle pulsing) */}
        <motion.p
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 0.25, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
          className="text-xs text-black/30 mt-2 md:mt-3 font-sans tracking-wide uppercase select-none"
        >
          Scroll to explore ↓
        </motion.p>
      </div>
    </section>
  );
}
