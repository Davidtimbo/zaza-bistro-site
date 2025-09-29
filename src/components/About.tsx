import { Card } from "@/components/ui/card";
import { Utensils, Heart, Leaf } from "lucide-react";
import featuredDish from "@/assets/featured-dish.jpg";

const About = () => {
  const features = [
    {
      icon: Utensils,
      title: "Culinária Tropical",
      description: "Pratos autorais que celebram os sabores brasileiros com técnicas contemporâneas"
    },
    {
      icon: Heart,
      title: "Experiência Única",
      description: "Ambiente acolhedor com música ao vivo e a melhor vista de Ipanema"
    },
    {
      icon: Leaf,
      title: "Ingredientes Frescos",
      description: "Seleção diária dos melhores produtos locais e orgânicos"
    }
  ];

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-tropical-cream">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-tropical">
              <img 
                src={featuredDish} 
                alt="Prato especial Zaza Bistrô"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-gradient-to-br from-accent to-tropical-coral text-white px-8 py-6 rounded-2xl shadow-warm rotate-3">
              <p className="text-sm font-sans font-medium">Travellers' Choice</p>
              <p className="text-3xl font-display font-bold">2025</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground leading-tight">
                Sabor & Arte
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  em Cada Prato
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                No coração de Ipanema, o Zaza Bistrô Tropical é um convite aos sentidos. 
                Aqui, a gastronomia brasileira encontra a sofisticação contemporânea em 
                um ambiente que respira arte, música e alegria tropical.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Cada prato é uma celebração dos sabores cariocas, preparado com ingredientes 
                cuidadosamente selecionados e apresentado como uma obra de arte.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid gap-6">
              {features.map((feature, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-white/50 backdrop-blur-sm border-border/50 hover:shadow-tropical transition-all duration-300"
                >
                  <div className="flex gap-4 items-start">
                    <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-xl">
                      <feature.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-display font-semibold mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
