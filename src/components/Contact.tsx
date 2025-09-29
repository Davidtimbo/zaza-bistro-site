import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Phone, Clock, Instagram, Facebook, Mail } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Endereço",
      info: "R. Joana Angélica, 40",
      subInfo: "Ipanema, Rio de Janeiro - RJ, 22420-030"
    },
    {
      icon: Phone,
      title: "Telefone",
      info: "(21) 1234-5678",
      subInfo: "WhatsApp disponível"
    },
    {
      icon: Clock,
      title: "Horário",
      info: "Segunda a Domingo",
      subInfo: "12h às 00h30"
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      name: "Instagram",
      handle: "@zazabistro",
      url: "https://instagram.com/zazabistro"
    },
    {
      icon: Facebook,
      name: "Facebook",
      handle: "/zazabistro",
      url: "#"
    },
    {
      icon: Mail,
      name: "E-mail",
      handle: "contato@zazabistro.com.br",
      url: "mailto:contato@zazabistro.com.br"
    }
  ];

  return (
    <section id="contato" className="py-24 px-4 bg-gradient-to-b from-tropical-cream to-background">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-display font-bold text-foreground mb-4">
            Visite-nos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Estamos te esperando para uma experiência gastronômica inesquecível
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            {contactInfo.map((item, index) => (
              <Card 
                key={index}
                className="p-6 bg-white border-border hover:shadow-tropical transition-all duration-300"
              >
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-gradient-to-br from-primary to-secondary rounded-xl">
                    <item.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-display font-semibold mb-1">
                      {item.title}
                    </h3>
                    <p className="text-foreground font-medium">
                      {item.info}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {item.subInfo}
                    </p>
                  </div>
                </div>
              </Card>
            ))}

            {/* Reserve Button */}
            <Card className="p-8 bg-gradient-to-br from-primary to-secondary text-white border-0 shadow-tropical">
              <h3 className="text-2xl font-display font-bold mb-3">
                Reserve Sua Mesa
              </h3>
              <p className="mb-6 text-white/90">
                Garanta seu lugar e aproveite nossa culinária excepcional
              </p>
              <Button 
                size="lg" 
                className="w-full bg-white text-primary hover:bg-white/90 font-semibold text-lg"
              >
                Fazer Reserva
              </Button>
            </Card>
          </div>

          {/* Map & Social */}
          <div className="space-y-6">
            {/* Map Placeholder */}
            <Card className="p-0 overflow-hidden border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3673.5!2d-43.2!3d-22.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDU4JzQ4LjAiUyA0M8KwMTInMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890123!5m2!1spt-BR!2sbr"
                width="100%"
                height="300"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Zaza Bistrô"
              />
            </Card>

            {/* Social Media */}
            <Card className="p-6 bg-white border-border">
              <h3 className="text-xl font-display font-semibold mb-4">
                Siga-nos nas Redes Sociais
              </h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-all duration-300 group"
                  >
                    <div className="p-2 bg-gradient-to-br from-primary to-secondary rounded-lg group-hover:scale-110 transition-transform">
                      <social.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{social.name}</p>
                      <p className="text-sm text-muted-foreground">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
