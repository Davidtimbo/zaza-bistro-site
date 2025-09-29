import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Download, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import qrPlaceholder from "@/assets/qr-placeholder.png";
import { toast } from "sonner";

const Menu = () => {
  const menuSections = [
    {
      title: "Entradas",
      items: [
        {
          name: "Bolinho de Bacalhau",
          description: "Com geleia de pimenta biquinho e aioli de limão siciliano",
          price: "R$ 38"
        },
        {
          name: "Tártaro de Salmão",
          description: "Salmão fresco, abacate, manga e chips de mandioca",
          price: "R$ 48"
        },
        {
          name: "Bruschetta Tropical",
          description: "Tomate confit, burrata cremosa e pesto de manjericão",
          price: "R$ 32"
        }
      ]
    },
    {
      title: "Pratos Principais",
      items: [
        {
          name: "Moqueca Capixaba",
          description: "Peixe do dia, camarões, leite de coco e dendê suave",
          price: "R$ 92"
        },
        {
          name: "Picanha ao Molho de Café",
          description: "350g, arroz de castanhas e legumes grelhados",
          price: "R$ 98"
        },
        {
          name: "Risoto de Camarão",
          description: "Camarões grandes, limão siciliano e parmesão",
          price: "R$ 85"
        },
        {
          name: "Polvo Grelhado",
          description: "Com purê de mandioquinha e vinagrete de manga",
          price: "R$ 105"
        }
      ]
    },
    {
      title: "Sobremesas",
      items: [
        {
          name: "Pavê de Maracujá",
          description: "Mousse leve de maracujá com crocante de castanhas",
          price: "R$ 28"
        },
        {
          name: "Petit Gâteau",
          description: "Chocolate belga com sorvete de creme",
          price: "R$ 32"
        },
        {
          name: "Tropical Fruit Bowl",
          description: "Frutas da estação com sorbet de coco",
          price: "R$ 26"
        }
      ]
    }
  ];

  const handleShare = () => {
    toast.success("Link do cardápio copiado!");
  };

  const handleDownload = () => {
    toast.success("Download iniciado!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-tropical-cream to-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Voltar
              </Button>
            </Link>
            
            <h1 className="text-2xl md:text-3xl font-display font-bold text-center flex-1">
              Cardápio
            </h1>

            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={handleShare}>
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" onClick={handleDownload}>
                <Download className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Menu Items - 2/3 width */}
          <div className="lg:col-span-2 space-y-12">
            {menuSections.map((section, sectionIndex) => (
              <section key={sectionIndex}>
                <h2 className="text-4xl font-display font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {section.title}
                </h2>
                <div className="space-y-6">
                  {section.items.map((item, itemIndex) => (
                    <Card 
                      key={itemIndex}
                      className="p-6 bg-white/80 backdrop-blur-sm border-border hover:shadow-tropical transition-all duration-300 hover:scale-[1.02]"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-display font-semibold mb-2 text-foreground">
                            {item.name}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                        <div className="text-xl font-bold text-primary whitespace-nowrap">
                          {item.price}
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            ))}

            {/* Additional Info */}
            <Card className="p-6 bg-muted/50 border-border">
              <p className="text-sm text-muted-foreground text-center">
                <strong>Observação:</strong> Os preços estão sujeitos a alterações. 
                Taxa de serviço de 10% não incluída. Aceitamos todos os cartões.
              </p>
            </Card>
          </div>

          {/* QR Code Sidebar - 1/3 width */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* QR Code Card */}
              <Card className="p-8 bg-gradient-to-br from-primary to-secondary text-white border-0 shadow-tropical">
                <h3 className="text-2xl font-display font-bold mb-4 text-center">
                  Cardápio Digital
                </h3>
                <div className="bg-white rounded-2xl p-6 mb-6">
                  <img 
                    src={qrPlaceholder} 
                    alt="QR Code do Cardápio"
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-center text-sm text-white/90 mb-4">
                  Escaneie o código para acessar o cardápio no seu celular
                </p>
                <Button 
                  className="w-full bg-white text-primary hover:bg-white/90 font-semibold"
                  onClick={handleShare}
                >
                  Compartilhar Cardápio
                </Button>
              </Card>

              {/* Info Card */}
              <Card className="p-6 bg-white border-border">
                <h3 className="text-lg font-display font-semibold mb-3">
                  Informações
                </h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>🌿 Opções vegetarianas disponíveis</p>
                  <p>🥜 Informar alergias ao garçom</p>
                  <p>🍷 Carta de vinhos disponível</p>
                  <p>🎵 Música ao vivo sex-dom</p>
                </div>
              </Card>

              {/* Contact Card */}
              <Card className="p-6 bg-tropical-cream border-border">
                <h3 className="text-lg font-display font-semibold mb-3">
                  Reservas
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Entre em contato para garantir sua mesa
                </p>
                <Button className="w-full bg-gradient-to-r from-accent to-tropical-coral">
                  Fazer Reserva
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Menu;
