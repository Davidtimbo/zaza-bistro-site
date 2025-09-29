import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-foreground text-background">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-display font-bold mb-2">
              Zaza Bistrô Tropical
            </h3>
            <p className="text-background/70 text-sm">
              Ipanema, Rio de Janeiro
            </p>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-background/70">
            <span>Feito com</span>
            <Heart className="w-4 h-4 text-accent fill-accent" />
            <span>no Rio de Janeiro</span>
          </div>

          {/* Links */}
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-background/70 hover:text-background transition-colors">
              Política de Privacidade
            </a>
            <a href="#" className="text-background/70 hover:text-background transition-colors">
              Termos de Uso
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-background/20 text-center text-sm text-background/50">
          © 2025 Zaza Bistrô Tropical Ipanema. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
