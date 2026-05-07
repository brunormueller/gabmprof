import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import { TrendingUp, Users, Target } from "lucide-react";
import {
  TextReveal,
  FadeSlide,
  MaskReveal,
  ScaleDepth,
  ParallaxLayer,
} from "./AnimationWrappers";
import img from "../public/gabrielle.png";

const stats = [
  { icon: TrendingUp, value: "100+", label: "Perfis otimizados" },
  { icon: Users, value: "50+", label: "Clientes atendidos" },
  { icon: Target, value: "3x", label: "Mais conversões" },
];

// Animated stat card
function StatCard({ icon: Icon, value, label, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group relative text-center"
    >
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/10 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        layoutId={`stat-bg-${label}`}
      />
      <div className="relative z-10 py-4 px-3">
        <motion.div
          animate={isInView ? { rotate: [0, -8, 8, 0] } : {}}
          transition={{ duration: 0.6, delay: delay + 0.3 }}
          className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors duration-300"
        >
          <Icon className="w-4 h-4 text-primary" />
        </motion.div>
        <div className="font-playfair text-3xl font-bold text-foreground tracking-tight">
          {value}
        </div>
        <div className="text-xs text-muted-foreground mt-1 tracking-wide">
          {label}
        </div>
      </div>
    </motion.div>
  );
}

// Floating decorative element
function FloatingAccent({ className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -12, 0], rotate: [0, 3, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    />
  );
}

export default function AboutSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax for decorative bg blob
  const blobY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const springBlobY = useSpring(blobY, { stiffness: 60, damping: 20 });

  // Image subtle tilt on scroll
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2]);
  const springImageRotate = useSpring(imageRotate, {
    stiffness: 80,
    damping: 30,
  });

  return (
    <section
      ref={sectionRef}
      id="sobre"
      className="py-28 md:py-36 px-6 bg-background relative overflow-hidden"
    >
      {/* ── Animated bg accent ── */}
      <motion.div
        className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[100px] -translate-y-1/3 translate-x-1/3 pointer-events-none"
        style={{ y: springBlobY }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-violet-500/5 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none"
        style={{
          y: useSpring(useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]), {
            stiffness: 60,
            damping: 20,
          }),
        }}
      />

      <div className="max-w-6xl mx-auto">
        {/* ── Section header ── */}
        <div className="mb-16">
          <FadeSlide direction="up" delay={0}>
            <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-primary/60" />
              Sobre mim
            </p>
          </FadeSlide>

          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-foreground leading-tight">
            <TextReveal delay={0.1}>Estratégia que gera</TextReveal>
            <br />
            <span className="text-primary">
              <TextReveal delay={0.35}>resultados reais</TextReveal>
            </span>
          </h2>
        </div>

        {/* ── Content grid ── */}
        <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-center">
          {/* Image column */}
          <FadeSlide direction="left" delay={0.15}>
            <div className="relative">
              {/* Outer glow ring */}
              <motion.div
                className="absolute inset-0 rounded-3xl bg-gradient-to-br from-purple-500/20 to-violet-500/10 blur-xl scale-105 pointer-events-none"
                animate={{ opacity: [0.5, 0.9, 0.5] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Image frame */}
              <motion.div
                className="relative w-full max-w-sm mx-auto aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-primary/20"
                style={{ rotate: springImageRotate, willChange: "transform" }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <ParallaxLayer
                  speed={0.08}
                  className="absolute inset-0 scale-110"
                >
                  <img
                    src={img}
                    alt="Gabrielle Mueller"
                    className="w-full h-full object-cover"
                  />
                </ParallaxLayer>

                {/* Subtle gradient overlay on image */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0533]/30 via-transparent to-transparent" />
              </motion.div>

              {/* Floating decorative accents */}
              <FloatingAccent
                delay={0}
                className="absolute -bottom-5 -right-5 w-20 h-20 bg-primary/12 rounded-2xl border border-primary/15 backdrop-blur-sm"
              />
              <FloatingAccent
                delay={1.5}
                className="absolute -top-5 -left-5 w-14 h-14 bg-accent/12 rounded-xl border border-accent/15 backdrop-blur-sm"
              />

              {/* Inline badge */}
            </div>
          </FadeSlide>

          {/* Text column */}
          <FadeSlide direction="right" delay={0.25}>
            <div className="space-y-7">
              <MaskReveal delay={0.1}>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Trabalho com marketing digital focado em{" "}
                  <strong className="text-foreground font-semibold">
                    crescimento de perfis
                  </strong>
                  , geração de leads e conversão de clientes.
                </p>
              </MaskReveal>

              <MaskReveal delay={0.25}>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Tenho experiência com clínicas e negócios locais, criando
                  estratégias que{" "}
                  <strong className="text-foreground font-semibold">
                    realmente dão resultado
                  </strong>
                  .
                </p>
              </MaskReveal>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: 0.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="h-px bg-gradient-to-r from-primary/40 via-primary/20 to-transparent"
              />

              {/* Stats */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {stats.map((stat, i) => (
                  <StatCard key={i} {...stat} delay={0.5 + i * 0.12} />
                ))}
              </div>

              {/* CTA inline */}
              <motion.a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .querySelector("#contato")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.8,
                  duration: 0.7,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ x: 6 }}
                className="inline-flex items-center gap-2 text-primary text-sm font-semibold tracking-wide group"
              >
                Falar com Gabrielle
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-lg"
                >
                  →
                </motion.span>
              </motion.a>
            </div>
          </FadeSlide>
        </div>
      </div>
    </section>
  );
}
