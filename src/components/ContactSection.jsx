import AnimatedSection from "./AnimatedSection";
import { motion } from "framer-motion";
import { Instagram, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

const contacts = [
  {
    icon: Instagram,
    label: "@gabii_mueller",
    desc: "Me siga no Instagram",
    href: "https://instagram.com/gabii_mueller",
    color: "from-pink-500 to-purple-600",
  },
  {
    icon: Mail,
    label: "gabriellemueller.m@gmail.com",
    desc: "Envie um e-mail",
    href: "mailto:gabriellemueller.m@gmail.com",
    color: "from-purple-500 to-violet-600",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    desc: "Me chama no direct",
    href: "https://wa.me/5547996160614",
    color: "from-emerald-500 to-green-600",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contato"
      className="py-24 md:py-32 px-6 bg-background relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto relative">
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-3">
            Contato
          </p>
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-foreground mb-4">
            Vamos <span className="text-primary">conversar?</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Escolha o canal que preferir e vamos transformar o seu perfil em uma
            máquina de resultados.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-3 gap-6">
          {contacts.map((contact, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <motion.a
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -6, scale: 1.02 }}
                className="group block bg-card border border-border rounded-2xl p-7 shadow-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 text-center h-full"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${contact.color} flex items-center justify-center mx-auto mb-5 shadow-lg`}
                >
                  <contact.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {contact.label}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {contact.desc}
                </p>
                <div className="inline-flex items-center gap-1 text-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Acessar <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
