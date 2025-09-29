import { Button } from "@/components/ui/button";
import { MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-restaurant.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Logo Circle (inspired by Instagram profile) */}
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-accent via-tropical-coral to-primary p-1 mb-6 shadow-2xl">
            <div className="w-full h-full rounded-full bg-primary flex items-center justify-center">
              <span className="text-4xl font-display font-bold text-primary-foreground">Z</span>
            </div>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white leading-tight">
            Zaza Bistrô
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-tropical-coral">
              Tropical Ipanema
            </span>
          </h1>

          {/* Slogan */}
          <p className="text-xl md:text-2xl text-white/90 font-sans font-light max-w-2xl mx-auto">
            Nossa bossa reconhecida no coração de Ipanema
          </p>

          {/* Info Cards */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-white/90 text-sm md:text-base">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4" />
              <span>R. Joana Angélica, 40 - Ipanema</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full">
              <Clock className="w-4 h-4" />
              <span>Seg-Dom 12h-00h</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link to="/menu">
              <Button size="lg" className="bg-gradient-to-r from-accent to-tropical-coral hover:shadow-warm transition-all duration-300 text-lg px-8 py-6 rounded-full">
                Ver Cardápio
              </Button>
            </Link>
            <a href="#contato">
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6 rounded-full">
                Reservar Mesa
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
