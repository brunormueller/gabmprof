import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-playfair text-lg font-bold text-background">
          Gabrielle<span className="text-primary">.</span>
        </div>
        <p className="text-background/50 text-sm flex items-center gap-1.5">
          Feito com <Heart className="w-3.5 h-3.5 text-primary fill-primary" />{" "}
          por Gabrielle Domingues
        </p>
        <p className="text-background/40 text-xs">
          © {new Date().getFullYear()} Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
