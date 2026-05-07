import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

// ─────────────────────────────────────────────
// CINEMATIC TEXT REVEAL — word-by-word mask reveal
// ─────────────────────────────────────────────
export function TextReveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.04,
}) {
  const words = String(children).split(" ");
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const wordVariants = {
    hidden: { y: "110%", opacity: 0, rotateX: -40 },
    visible: {
      y: "0%",
      opacity: 1,
      rotateX: 0,
      transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
    },
  };
  return (
    <motion.span
      className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10% 0px" }}
      style={{ perspective: "800px" }}
    >
      {words.map((word, i) => (
        <span
          key={i}
          className="overflow-hidden inline-block"
          style={{ paddingBottom: "0.12em" }}
        >
          <motion.span className="inline-block" variants={wordVariants}>
            {word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

// ─────────────────────────────────────────────
// FADE SLIDE — directional, spring-based entry
// ─────────────────────────────────────────────
export function FadeSlide({
  children,
  className = "",
  direction = "up",
  delay = 0,
  distance = 48,
  once = true,
}) {
  const dirMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };
  const { x, y } = dirMap[direction] || dirMap.up;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-8% 0px" }}
      transition={{
        duration: 0.9,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// SCALE DEPTH — 3D card entrance
// ─────────────────────────────────────────────
export function ScaleDepth({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.85, y: 40, rotateX: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformPerspective: 1200, willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// MASK REVEAL — horizontal wipe reveal
// ─────────────────────────────────────────────
export function MaskReveal({ children, className = "", delay = 0 }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.1, delay, ease: [0.77, 0, 0.175, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ─────────────────────────────────────────────
// PARALLAX LAYER — scroll-driven y translation
// ─────────────────────────────────────────────
export function ParallaxLayer({ children, className = "", speed = 0.15 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(
    scrollYProgress,
    [0, 1],
    [`${-speed * 100}%`, `${speed * 100}%`],
  );
  const y = useSpring(rawY, { stiffness: 80, damping: 25 });
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ y, willChange: "transform" }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// STAGGER CONTAINER — orchestrated children reveal
// ─────────────────────────────────────────────
export function StaggerContainer({
  children,
  className = "",
  stagger = 0.12,
  delay = 0,
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-8% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 32, filter: "blur(6px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// SCROLL PROGRESS LINE — top of page indicator
// ─────────────────────────────────────────────
export function ScrollProgressLine() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 40 });
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #a855f7, #7c3aed, #ec4899)",
      }}
    />
  );
}
