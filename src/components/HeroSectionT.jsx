import { useRef, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { ScrollProgressLine } from "./AnimationWrappers";

// ── Orb component — ambient floating glow ──────────────────────────────────
function AmbientOrb({ style, className }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      style={style}
      animate={{
        scale: [1, 1.15, 1],
        opacity: [0.6, 1, 0.6],
      }}
      transition={{
        duration: style?.duration ?? 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay: style?.delay ?? 0,
      }}
    />
  );
}

// ── Animated gradient scan line ────────────────────────────────────────────
function ScanLine() {
  return (
    <motion.div
      className="absolute inset-0 pointer-events-none z-10"
      style={{
        background:
          "linear-gradient(180deg, transparent 0%, rgba(168,85,247,0.04) 50%, transparent 100%)",
        backgroundSize: "100% 200px",
      }}
      animate={{ backgroundPosition: ["0% 0%", "0% 100%"] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
    />
  );
}

// ── Floating particle dot ──────────────────────────────────────────────────
function Particle({ x, y, delay, size = 2 }) {
  return (
    <motion.div
      className="absolute rounded-full bg-purple-300/30 pointer-events-none"
      style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
      animate={{
        y: [0, -24, 0],
        opacity: [0.3, 0.8, 0.3],
      }}
      transition={{
        duration: 4 + Math.random() * 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  delay: Math.random() * 4,
  size: Math.random() > 0.6 ? 3 : 2,
}));

export default function HeroSection({ bgImage }) {
  const containerRef = useRef(null);

  // ── Scroll-driven parallax ────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  // ── Mouse reactive parallax ───────────────────────────────────────────
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springMouseX = useSpring(mouseX, { stiffness: 40, damping: 18 });
  const springMouseY = useSpring(mouseY, { stiffness: 40, damping: 18 });

  const orbX = useTransform(springMouseX, [-0.5, 0.5], ["-18px", "18px"]);
  const orbY = useTransform(springMouseY, [-0.5, 0.5], ["-12px", "12px"]);

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseX, mouseY]);

  // ── Text stagger variants ─────────────────────────────────────────────
  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 16 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.3 },
    },
  };

  const nameVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.55 } },
  };

  const charVariants = {
    hidden: { y: "110%", opacity: 0, rotateX: -60 },
    visible: {
      y: "0%",
      opacity: 1,
      rotateX: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1 },
    },
  };

  const btnContainerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 1.3 } },
  };

  const btnVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const nameLetters = "Gabrielle".split("");
  const lastName = "Mueller".split("");

  return (
    <>
      <ScrollProgressLine />
      <section
        ref={containerRef}
        id="hero"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* ── Background with scroll parallax ── */}
        <motion.div
          className="absolute inset-0"
          style={{ y: bgY, scale: bgScale, willChange: "transform" }}
        >
          <img src={bgImage} alt="" className="w-full h-full object-cover" />
        </motion.div>

        {/* ── Gradient overlay ── */}
        <motion.div
          className="absolute inset-0"
          style={{ opacity: overlayOpacity }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#110025]/92 via-[#1e0640]/88 to-[#060010]/97" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(139,92,246,0.18),transparent)]" />
        </motion.div>

        {/* ── Scan line effect ── */}
        <ScanLine />

        {/* ── Ambient orbs (mouse-reactive) ── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{ x: orbX, y: orbY }}
        >
          <AmbientOrb
            className="top-[12%] left-[8%] w-72 h-72 bg-purple-600/18"
            style={{ duration: 7, delay: 0 }}
          />
          <AmbientOrb
            className="bottom-[15%] right-[6%] w-96 h-96 bg-violet-500/12"
            style={{ duration: 9, delay: 2 }}
          />
          <AmbientOrb
            className="top-[45%] left-[55%] w-48 h-48 bg-pink-500/10"
            style={{ duration: 5.5, delay: 1 }}
          />
        </motion.div>

        {/* ── Floating particles ── */}
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((p) => (
            <Particle key={p.id} {...p} />
          ))}
        </div>

        {/* ── Main content ── */}
        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          {/* Badge */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={badgeVariants}
            className="inline-flex items-center gap-2 bg-white/8 backdrop-blur-md border border-white/12 rounded-full px-5 py-2.5 mb-10"
          >
            <motion.div
              animate={{ rotate: [0, 20, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            </motion.div>
            <span className="text-purple-200/90 text-xs font-medium tracking-[0.15em] uppercase">
              Social Media & Marketing Digital
            </span>
          </motion.div>

          {/* Name — letter-by-letter reveal */}
          <div className="mb-6 font-playfair text-5xl sm:text-6xl md:text-8xl font-bold text-white leading-none">
            <motion.div
              className="flex justify-center gap-0 mb-2 overflow-hidden"
              variants={nameVariants}
              initial="hidden"
              animate="visible"
              style={{ perspective: "800px" }}
            >
              {nameLetters.map((char, i) => (
                <motion.span
                  key={i}
                  variants={charVariants}
                  className="inline-block"
                  style={{ marginRight: char === " " ? "0.25em" : "0.01em" }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>

            <motion.div
              className="flex justify-center gap-0 overflow-hidden"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.05, delayChildren: 0.75 },
                },
              }}
              initial="hidden"
              animate="visible"
              style={{ perspective: "800px" }}
            >
              {lastName.map((char, i) => (
                <motion.span
                  key={i}
                  variants={charVariants}
                  className="inline-block bg-gradient-to-r from-purple-300 via-violet-300 to-purple-200 bg-clip-text text-transparent"
                  style={{ marginRight: "0.01em" }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.p
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
            className="text-purple-100/70 text-lg md:text-xl max-w-md mx-auto mb-3 leading-relaxed"
          >
            Transformo perfis em máquinas de clientes com estratégias que
            realmente funcionam.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="text-purple-400/50 text-sm tracking-widest mb-12"
          >
            @gabii_mueller
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={btnContainerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              variants={btnVariants}
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contato")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="relative group bg-white text-[#1e0640] px-9 py-4 rounded-full text-sm font-bold tracking-wide overflow-hidden"
            >
              <span className="relative z-10">Fale Comigo</span>
              {/* shimmer on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-100/60 to-transparent -translate-x-full"
                whileHover={{ x: "200%" }}
                transition={{ duration: 0.6 }}
              />
            </motion.a>

            <motion.a
              variants={btnVariants}
              href="#servicos"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#servicos")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="text-white/75 border border-white/18 backdrop-blur-sm px-9 py-4 rounded-full text-sm font-medium hover:bg-white/8 hover:border-white/30 transition-all duration-400 tracking-wide"
            >
              Ver Serviços
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ── Scroll indicator ── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-white/25 text-[10px] tracking-[0.2em] uppercase">
              Scroll
            </span>
            <div className="w-px h-8 bg-gradient-to-b from-white/25 to-transparent" />
            <ArrowDown className="w-3.5 h-3.5 text-white/30" />
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
