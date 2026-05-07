import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
} from "framer-motion";
import {
  Smartphone,
  BarChart3,
  PenTool,
  TrendingUp,
  MessageCircle,
  Megaphone,
} from "lucide-react";
import {
  TextReveal,
  FadeSlide,
  StaggerContainer,
  StaggerItem,
} from "./AnimationWrappers";

const services = [
  {
    icon: Smartphone,
    title: "Social Media",
    desc: "Gestão completa do seu perfil com conteúdo estratégico e visual profissional.",
    accent: "from-purple-500/15 to-violet-500/8",
    iconBg: "from-purple-500/20 to-purple-500/10",
  },
  {
    icon: BarChart3,
    title: "Estratégia de Conteúdo",
    desc: "Planejamento editorial pensado para atrair, engajar e converter seu público.",
    accent: "from-violet-500/15 to-indigo-500/8",
    iconBg: "from-violet-500/20 to-violet-500/10",
  },
  {
    icon: PenTool,
    title: "Copywriting",
    desc: "Textos persuasivos que geram conexão com sua audiência e vendem sem parecer vendedor.",
    accent: "from-pink-500/15 to-rose-500/8",
    iconBg: "from-pink-500/20 to-pink-500/10",
  },
  {
    icon: TrendingUp,
    title: "Crescimento de Perfil",
    desc: "Estratégias orgânicas e pagas para aumentar seu alcance e autoridade.",
    accent: "from-emerald-500/10 to-teal-500/6",
    iconBg: "from-emerald-500/20 to-emerald-500/10",
  },
  {
    icon: MessageCircle,
    title: "Geração de Leads",
    desc: "Funis de conteúdo e direct que transformam seguidores em clientes reais.",
    accent: "from-orange-500/12 to-amber-500/6",
    iconBg: "from-orange-500/20 to-orange-500/10",
  },
  {
    icon: Megaphone,
    title: "Consultoria",
    desc: "Análise completa do seu perfil com plano de ação personalizado para resultados rápidos.",
    accent: "from-purple-500/15 to-pink-500/8",
    iconBg: "from-purple-400/20 to-pink-500/10",
  },
];

// 3D card with hover tilt + depth entrance
function ServiceCard({ service, index }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    cardRef.current.style.setProperty("--tilt-x", `${y * -12}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${x * 12}deg`);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <StaggerItem>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ y: -8, z: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="group bg-white/60 backdrop-blur-sm border border-white/80 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 h-full"
        style={{
          transformStyle: "preserve-3d",
          transform:
            "perspective(800px) rotateX(var(--tilt-x,0deg)) rotateY(var(--tilt-y,0deg))",
          transition: "transform 0.25s ease, box-shadow 0.35s ease",
          willChange: "transform",
        }}
      >
        {/* Card bg */}
        <div className="absolute inset-0 bg-white/60 dark:bg-white/5 backdrop-blur-sm border border-white/70 dark:border-white/10 rounded-2xl" />

        {/* Hover gradient reveal */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${service.accent} opacity-0 group-hover:opacity-100 rounded-2xl`}
          transition={{ duration: 0.4 }}
        />

        {/* Shimmer line on hover */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content */}
        <div className="relative z-10 p-7 h-full flex flex-col">
          <motion.div
            whileHover={{ scale: 1.1, rotate: -5 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className={`w-11 h-11 rounded-xl bg-gradient-to-br ${service.iconBg} border border-white/20 flex items-center justify-center mb-5 shadow-sm`}
          >
            <service.icon className="w-5 h-5 text-primary" />
          </motion.div>

          <h3 className="font-semibold text-base text-foreground mb-2.5 group-hover:text-primary transition-colors duration-300">
            {service.title}
          </h3>

          <p className="text-muted-foreground text-sm leading-relaxed flex-1">
            {service.desc}
          </p>
        </div>
      </motion.div>
    </StaggerItem>
  );
}

// ── Velocity-skew marquee ticker ──────────────────────────────────────────
function ServicesTicker() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skewX = useSpring(
    useTransform(scrollVelocity, [-2000, 0, 2000], [-4, 0, 4]),
    { stiffness: 300, damping: 60 },
  );

  const words = [
    "Social Media",
    "Copywriting",
    "Estratégia",
    "Leads",
    "Conversão",
    "Growth",
  ];

  return (
    <div className="overflow-hidden py-8 border-y border-border/30 my-16">
      <motion.div
        className="flex gap-12 items-center whitespace-nowrap"
        style={{ skewX }}
        animate={{ x: [0, "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {[...words, ...words, ...words, ...words].map((word, i) => (
          <span
            key={i}
            className="font-playfair text-2xl font-bold text-foreground/15 flex-shrink-0"
          >
            {word}
            <span className="text-primary/30 mx-6">·</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const blobY = useSpring(
    useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]),
    { stiffness: 60, damping: 20 },
  );

  return (
    <section
      ref={sectionRef}
      id="servicos"
      className="py-28 md:py-36 px-6 bg-secondary/40 relative overflow-hidden"
    >
      {/* Decorative blobs */}
      <motion.div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none"
        style={{ y: blobY }}
      />
      <motion.div
        className="absolute top-0 right-0 w-[300px] h-[300px] bg-violet-500/6 rounded-full blur-[80px] -translate-y-1/3 translate-x-1/3 pointer-events-none"
        style={{
          y: useSpring(useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]), {
            stiffness: 60,
            damping: 20,
          }),
        }}
      />

      <div className="max-w-6xl mx-auto relative">
        {/* Section header */}
        <div className="text-center mb-4">
          <FadeSlide direction="up" delay={0}>
            <p className="text-primary font-semibold text-xs tracking-[0.2em] uppercase mb-4 flex items-center justify-center gap-3">
              <span className="w-8 h-px bg-primary/60" />
              O que eu faço
              <span className="w-8 h-px bg-primary/60" />
            </p>
          </FadeSlide>

          <h2 className="font-playfair text-4xl md:text-6xl font-bold text-foreground">
            <TextReveal delay={0.1}>Serviços que</TextReveal>{" "}
            <span className="text-primary">
              <TextReveal delay={0.35}>transformam</TextReveal>
            </span>
          </h2>
        </div>

        {/* Velocity ticker */}
        <ServicesTicker />

        {/* Cards grid with stagger */}
        <StaggerContainer
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          stagger={0.09}
          delay={0.1}
        >
          {services.map((service, i) => (
            <ServiceCard key={i} service={service} index={i} />
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <FadeSlide direction="up" delay={0.3}>
          <div className="text-center mt-16">
            <motion.a
              href="#contato"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector("#contato")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm font-semibold tracking-wide shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow duration-500"
            >
              Quero transformar meu perfil
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                →
              </motion.span>
            </motion.a>
          </div>
        </FadeSlide>
      </div>
    </section>
  );
}
