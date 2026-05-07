import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export default function HeroSection({ bgImage }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image + overlay */}
      <div className="absolute inset-0">
        <img src={bgImage} alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0533]/90 via-[#2d0a4e]/85 to-[#0d0118]/95" />
      </div>

      {/* Floating orbs */}
      <div className="absolute top-20 left-[15%] w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-32 right-[10%] w-56 h-56 bg-violet-500/15 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
      <div className="absolute top-1/2 left-[60%] w-32 h-32 bg-pink-500/10 rounded-full blur-2xl animate-pulse-glow" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-purple-300" />
          <span className="text-purple-200 text-sm font-medium">
            Social Media & Marketing Digital
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="font-playfair text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
        >
          Gabrielle{" "}
          <span className="bg-gradient-to-r from-purple-300 via-violet-400 to-purple-300 bg-clip-text text-transparent">
            Mueller
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="text-purple-200/80 text-lg md:text-xl max-w-xl mx-auto mb-4"
        >
          Transformo perfis em máquinas de clientes com estratégias que
          realmente funcionam.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-purple-300/60 text-sm mb-10"
        >
          @gabii_mueller
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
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
            className="bg-white text-[#2d0a4e] px-8 py-4 rounded-full text-base font-bold hover:shadow-2xl hover:shadow-purple-500/25 transition-shadow duration-500"
          >
            Fale Comigo
          </motion.a>
          <motion.a
            href="#servicos"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#servicos")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            whileHover={{ scale: 1.05 }}
            className="text-white/80 border border-white/20 backdrop-blur-sm px-8 py-4 rounded-full text-base font-medium hover:bg-white/10 transition-all duration-300"
          >
            Ver Serviços
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown className="w-5 h-5 text-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
