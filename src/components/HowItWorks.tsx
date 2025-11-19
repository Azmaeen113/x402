import { Wallet, CreditCard, CheckCircle, Rocket } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Wallet,
    title: "Connect Wallet",
    description: "Link your Solana wallet (Phantom, Solflare) in seconds. No lengthy registration or KYC required.",
  },
  {
    number: "02",
    icon: CreditCard,
    title: "Select Amount",
    description: "Choose from $1, $10, $100, or $1000 packages. Each tier offers increasing token bonuses.",
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Confirm Transaction",
    description: "Review the details and approve with one click. Your wallet handles the security.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Start Using",
    description: "Instantly use X402P tokens for micro-payments across the ecosystem. Fast, cheap, and simple.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            How It <span className="text-gradient-gold">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started with X402P in four simple steps
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            {/* Connecting Line */}
            <div className="absolute top-32 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />
            
            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const Icon = step.icon;
                
                return (
                  <div key={index} className="relative">
                    {/* Step Number Circle */}
                    <div className="flex justify-center mb-8">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg shadow-primary/30 hover:scale-110 transition-transform duration-300">
                        {step.number}
                      </div>
                    </div>

                    {/* Content Card */}
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center mx-auto mb-4 hover:border-primary hover:scale-110 transition-all duration-300">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Vertical Timeline */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              
              return (
                <div key={index} className="relative flex gap-6 items-start">
                  {/* Vertical Line */}
                  {index < steps.length - 1 && (
                    <div className="absolute left-12 top-24 w-0.5 h-full bg-gradient-to-b from-primary to-accent" />
                  )}
                  
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground shadow-lg shadow-primary/30 relative z-10">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-2">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-full bg-card border-2 border-primary/30 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-bold">{step.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="#home"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground text-lg font-semibold rounded-lg hover:scale-105 transition-transform duration-300 hover:shadow-xl hover:shadow-primary/30"
          >
            <Rocket className="w-5 h-5" />
            Get Started Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
