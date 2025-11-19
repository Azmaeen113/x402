import { AlertCircle, Zap, TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/card";

const aboutCards = [
  {
    icon: AlertCircle,
    title: "Traditional Blockchain Limitations",
    description:
      "High transaction fees make micro-payments impractical on most blockchains. Sending $1 shouldn't cost $5 in fees. Traditional crypto simply can't handle the volume and speed needed for everyday transactions.",
    color: "from-destructive/20 to-destructive/10",
  },
  {
    icon: Zap,
    title: "X402 Protocol Innovation",
    description:
      "Built on Base Chain with cutting-edge optimization, X402 enables lightning-fast transactions with fees under $0.01. Perfect for content tips, in-app purchases, and daily micro-payments without breaking the bank.",
    color: "from-primary/20 to-accent/10",
  },
  {
    icon: TrendingUp,
    title: "Trillion-Dollar Market",
    description:
      "The future of payments is here. From coffee purchases to streaming subscriptions, X402P makes crypto practical for everyday use. Join the revolution transforming how the world transacts.",
    color: "from-accent/20 to-primary/10",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient-gold">X402 Protocol</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {aboutCards.map((card, index) => {
            const Icon = card.icon;
            
            return (
              <Card
                key={index}
                className="group relative p-6 sm:p-8 bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 overflow-hidden"
                style={{
                  animationDelay: `${index * 0.2}s`,
                }}
              >
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {card.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </div>

                {/* Corner decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Card>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-16 text-center max-w-3xl mx-auto">
          <p className="text-lg text-muted-foreground leading-relaxed">
            X402 Protocol is built on <span className="text-primary font-semibold">Base Chain</span>, 
            leveraging its security and speed while maintaining compatibility with the 
            <span className="text-primary font-semibold"> Solana ecosystem</span>. 
            Experience the best of both worlds.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
