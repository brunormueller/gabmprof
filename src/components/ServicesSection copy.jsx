import AnimatedSection from "./AnimatedSection";
import {
  Smartphone,
  BarChart3,
  PenTool,
  TrendingUp,
  MessageCircle,
  Megaphone,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Smartphone,
    title: "Social Media",
    desc: "Gestão completa do seu perfil com conteúdo estratégico e visual profissional.",
  },
  {
    icon: BarChart3,
    title: "Estratégia de Conteúdo",
    desc: "Planejamento editorial pensado para atrair, engajar e converter seu público.",
  },
  {
    icon: PenTool,
    title: "Copywriting",
    desc: "Textos persuasivos que geram conexão com sua audiência e vendem sem parecer vendedor.",
  },
  {
    icon: TrendingUp,
    title: "Crescimento de Perfil",
    desc: "Estratégias orgânicas e pagas para aumentar seu alcance e autoridade.",
  },
  {
    icon: MessageCircle,
    title: "Geração de Leads",
    desc: "Funis de conteúdo e direct que transformam seguidores em clientes reais.",
  },
  {
    icon: Megaphone,
    title: "Consultoria",
    desc: "Análise completa do seu perfil com plano de ação personalizado para resultados rápidos.",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="servicos"
      className="py-24 md:py-32 px-6 bg-secondary/50 relative overflow-hidden"
    >
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-6xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            O que eu faço
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground">
            Serviços que <span className="text-primary">transformam</span>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group bg-white/60 backdrop-blur-sm border border-white/80 rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.desc}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
