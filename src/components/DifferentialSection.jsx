import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import { Zap, ShieldCheck, Heart } from "lucide-react";
import GerarClientesText from "./GerаrClientesText";

const differentials = [
  {
    icon: Zap,
    title: "Experiência em Vendas",
    desc: "Como ex-SDR, eu entendo o funil de vendas e crio conteúdo que realmente gera clientes.",
  },
  {
    icon: ShieldCheck,
    title: "Estratégia Personalizada",
    desc: "Nada de pacote genérico. Cada negócio recebe um plano único baseado em dados reais.",
  },
  {
    icon: Heart,
    title: "Foco em Resultados",
    desc: "Meu objetivo não é só postar bonito — é fazer seu perfil virar uma máquina de clientes.",
  },
];

export default function DifferentialSection() {
  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden bg-gradient-to-br from-[#1a0533] via-[#2d0a4e] to-[#0d0118]">
      {/* Glow orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-violet-500/15 rounded-full blur-3xl animate-pulse-glow" />

      <div className="max-w-6xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <p className="text-purple-300 font-semibold text-sm tracking-widest uppercase mb-3">
            Meu diferencial
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-white mb-4">
            Não sou uma social media{" "}
            <span className="text-purple-400">comum</span>
          </h2>
          <p className="text-purple-200/70 text-lg max-w-2xl mx-auto">
            Diferente de um social media tradicional, eu tenho experiência em
            vendas (SDR). Meu foco é um só:
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.15} className="text-center mb-16">
          {/* <motion.div whileHover={{ scale: 1.05 }} className="inline-block">
            <span className="font-playfair text-5xl md:text-7xl font-bold bg-gradient-to-r from-purple-300 via-violet-400 to-purple-300 bg-clip-text text-transparent">
              GERAR CLIENTES
            </span>
          </motion.div> */}
          <div className="text-center mb-16">
            <GerarClientesText />
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {differentials.map((item, i) => (
            <AnimatedSection key={i} delay={0.2 + i * 0.1}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-7 hover:bg-white/10 transition-all duration-500 h-full"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-5">
                  <item.icon className="w-6 h-6 text-purple-300" />
                </div>
                <h3 className="font-semibold text-lg text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-purple-200/60 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
