import { Heart, Gamepad2, Users, Zap, FileText, Gift, Briefcase, Store } from "lucide-react";
import { Card } from "@/components/ui/card";

const useCases = [
  {
    icon: Heart,
    title: "Content Tipping",
    description: "Support creators with micro-tips for their content, articles, videos, and streams.",
  },
  {
    icon: Gamepad2,
    title: "In-App Purchases",
    description: "Seamless gaming and app purchases without hefty transaction fees.",
  },
  {
    icon: Users,
    title: "P2P Transfers",
    description: "Send money to friends and family instantly with minimal fees.",
  },
  {
    icon: Zap,
    title: "IoT Payments",
    description: "Enable smart devices to transact autonomously for utilities and services.",
  },
  {
    icon: FileText,
    title: "Subscriptions",
    description: "Micro-subscriptions for premium content and services.",
  },
  {
    icon: Gift,
    title: "Donations",
    description: "Crowdfunding and charitable donations made simple and affordable.",
  },
  {
    icon: Briefcase,
    title: "Freelance Payments",
    description: "Perfect for micro-tasks and gig economy transactions.",
  },
  {
    icon: Store,
    title: "Marketplace",
    description: "Low-fee transactions for online marketplaces and e-commerce.",
  },
];

const UseCases = () => {
  return (
    <section id="use-cases" className="py-20 sm:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-gold">X402P</span> in Action
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Endless possibilities for micro-payments in the digital economy
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            
            return (
              <Card
                key={index}
                className="group relative p-6 bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/20"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                    {useCase.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            Ready to explore more use cases for your business?
          </p>
          <a
            href="#faq"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-lg hover:scale-105 transition-transform duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
