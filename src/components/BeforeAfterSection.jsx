import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const comparisons = [
  {
    before: "Feed bagunçado e sem identidade",
    after: "Feed estratégico e profissional",
  },
  {
    before: "Posts sem alcance e sem engajamento",
    after: "Conteúdo que atrai e converte",
  },
  {
    before: "Nenhuma venda pelo Instagram",
    after: "Gerando clientes todos os meses",
  },
  {
    before: "Bio genérica e confusa",
    after: "Bio otimizada que converte visitantes",
  },
];

export default function BeforeAfterSection() {
  return (
    <section
      id="resultados"
      className="py-24 md:py-32 px-6 bg-secondary/50 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Transformação
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground">
            Antes <span className="text-muted-foreground font-normal">vs</span>{" "}
            <span className="text-primary">Depois</span>
          </h2>
        </AnimatedSection>

        <div className="space-y-4">
          {comparisons.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-0 rounded-2xl overflow-hidden shadow-sm"
              >
                {/* Before */}
                <div className="bg-red-50 border border-red-100 md:rounded-l-2xl md:rounded-r-none rounded-t-2xl md:rounded-t-none md:rounded-tl-2xl p-5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                    <X className="w-4 h-4 text-red-500" />
                  </div>
                  <span className="text-red-700 text-sm font-medium">
                    {item.before}
                  </span>
                </div>

                {/* After */}
                <div className="bg-emerald-50 border border-emerald-100 md:rounded-r-2xl md:rounded-l-none rounded-b-2xl md:rounded-b-none md:rounded-br-2xl p-5 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-emerald-700 text-sm font-medium">
                    {item.after}
                  </span>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
