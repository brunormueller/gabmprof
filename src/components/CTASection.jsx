import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-24 md:py-32 px-6 relative overflow-hidden bg-gradient-to-br from-[#1a0533] via-[#2d0a4e] to-[#0d0118]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/15 rounded-full blur-3xl" />
      <div className="absolute top-10 right-10 w-32 h-32 bg-violet-400/10 rounded-full blur-2xl animate-float" />

      <div className="max-w-3xl mx-auto relative text-center">
        <AnimatedSection>
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span className="text-purple-200 text-sm font-medium">
              Pronta para transformar seu perfil?
            </span>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <h2 className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Seu Instagram pode ser uma{" "}
            <span className="bg-gradient-to-r from-purple-300 via-violet-400 to-purple-300 bg-clip-text text-transparent">
              máquina de clientes
            </span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          <p className="text-purple-200/70 text-lg md:text-xl mb-10 max-w-xl mx-auto">
            Se for bem feito. E eu posso te ajudar com isso.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.3}>
          <motion.a
            href="#contato"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contato")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 bg-white text-[#2d0a4e] px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-purple-500/25 transition-shadow duration-500"
          >
            Quero resultados
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </AnimatedSection>
      </div>
    </section>
  );
}
