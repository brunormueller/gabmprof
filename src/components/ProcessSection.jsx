import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import { AlertCircle, Lightbulb, Rocket } from "lucide-react";

const steps = [
  {
    icon: AlertCircle,
    phase: "01",
    title: "Problema",
    desc: "Seu perfil não gera clientes. Você posta, mas ninguém compra. Parece familiar?",
    color: "text-red-400",
    bg: "bg-red-500/10",
  },
  {
    icon: Lightbulb,
    phase: "02",
    title: "Estratégia",
    items: [
      "Bio estratégica que converte",
      "Conteúdo de autoridade",
      "Stories com conversão",
      "Funil de direct",
    ],
    color: "text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Rocket,
    phase: "03",
    title: "Resultado",
    items: [
      "Mais mensagens no direct",
      "Mais pacientes agendados",
      "Perfil que vende sozinho",
    ],
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="processo"
      className="py-24 md:py-32 px-6 bg-background relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/3 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Como eu trabalho
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground">
            Do problema ao <span className="text-primary">resultado</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <motion.div
                whileHover={{ y: -4 }}
                className="relative bg-card border border-border rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-500 h-full"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`w-10 h-10 rounded-lg ${step.bg} flex items-center justify-center`}
                  >
                    <step.icon className={`w-5 h-5 ${step.color}`} />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground tracking-widest">
                    {step.phase}
                  </span>
                </div>

                <h3 className="font-semibold text-xl text-foreground mb-4">
                  {step.title}
                </h3>

                {step.desc && (
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {step.desc}
                  </p>
                )}

                {step.items && (
                  <ul className="space-y-2.5">
                    {step.items.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <span
                          className={`mt-1.5 w-1.5 h-1.5 rounded-full ${step.bg} shrink-0`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {/* Connector line on desktop */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
                )}
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
