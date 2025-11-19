import { DollarSign, Zap, ShoppingCart, Shield } from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Ultra-Low Fees",
    description:
      "Transaction fees under $0.01 make micro-payments finally practical. Pay for what you use without worrying about excessive fees eating into your transactions.",
    stats: "99% lower than Ethereum",
    image: "/Yellow%20and%20Black%20Neon%20Simple%20Professional%20Crypto%20Investment%20Company%20Presentation.svg",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Transactions confirm in seconds, not minutes or hours. Whether you're buying coffee or tipping content creators, X402P delivers instant gratification.",
    stats: "< 2 seconds confirmation",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?w=600&h=400&fit=crop",
  },
  {
    icon: ShoppingCart,
    title: "Daily Use Cases",
    description:
      "Perfect for everyday transactions: content tips, in-app purchases, subscriptions, peer-to-peer transfers, and more. Make crypto practical for daily life.",
    stats: "100+ use cases",
    image: "/Black%20Modern%20Cryptocurrency%20Presentation.svg",
  },
  {
    icon: Shield,
    title: "Secure & Trusted",
    description:
      "Built on Base Chain's robust infrastructure with Solana wallet compatibility. Your transactions are protected by industry-leading security standards.",
    stats: "Bank-grade security",
    image: "/Purple%20Crypto%20Technology%20Instagram%20Post.svg",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Key <span className="text-gradient-gold">Features</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for seamless micro-payments in the modern digital economy
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </div>

        <div className="space-y-16 sm:space-y-24">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 lg:gap-12 items-center`}
              >
                {/* Image Side */}
                <div className="w-full lg:w-1/2">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform group-hover:scale-105 transition-transform duration-500" />
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="relative rounded-2xl w-full h-[300px] sm:h-[400px] object-cover shadow-2xl group-hover:shadow-primary/30 transition-all duration-500"
                    />
                    
                    {/* Stats Badge */}
                    <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm border border-primary/30 rounded-lg px-4 py-2">
                      <div className="text-2xl font-bold text-gradient-gold">
                        {feature.stats}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold">{feature.title}</h3>
                  </div>

                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {feature.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {index === 0 && (
                      <>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          Cost Effective
                        </span>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          Scalable
                        </span>
                      </>
                    )}
                    {index === 1 && (
                      <>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          High Performance
                        </span>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          Real-time
                        </span>
                      </>
                    )}
                    {index === 2 && (
                      <>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          Versatile
                        </span>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          User Friendly
                        </span>
                      </>
                    )}
                    {index === 3 && (
                      <>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          Encrypted
                        </span>
                        <span className="px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-sm font-medium">
                          Audited
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
