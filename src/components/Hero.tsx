import { useState } from "react";
import { Coins, Zap, Shield, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useWallet } from "@solana/wallet-adapter-react";
import { toast } from "sonner";

const purchaseOptions = [
  {
    amount: 1,
    label: "Starter Pack",
    tokens: "1,000",
    icon: Coins,
    popular: false,
    bonus: null,
  },
  {
    amount: 10,
    label: "Daily Bundle",
    tokens: "10,500",
    icon: Zap,
    popular: true,
    bonus: "5% Bonus",
  },
  {
    amount: 100,
    label: "Power User",
    tokens: "110,000",
    icon: Shield,
    popular: false,
    bonus: "10% Bonus",
  },
  {
    amount: 1000,
    label: "Enterprise",
    tokens: "1,200,000",
    icon: TrendingUp,
    popular: false,
    bonus: "20% Bonus",
  },
];

const Hero = () => {
  const { connected, publicKey } = useWallet();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);

  const handlePurchase = (amount: number) => {
    setSelectedAmount(amount);
    
    if (!connected) {
      toast.error("Please connect your wallet first");
      return;
    }
    
    toast.success(`Processing purchase of $${amount}...`, {
      description: "This is a demo. No actual transaction will be made.",
    });
  };

  return (
    <>
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-24 overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/energy.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(38_92%_50%/0.08),transparent_50%)]" />

        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex justify-center mb-8 sm:mb-10 animate-fade-in">
            <img
              src="/logo.png"
              alt="X402 logo"
              className="h-40 sm:h-48 w-auto object-contain drop-shadow-2xl"
            />
          </div>
          <div className="text-center mb-12 sm:mb-16 animate-slide-up">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
              The Future of
              <span className="block text-gradient-gold mt-2">Micro-Payments</span>
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-4">
              Ultra-low fees, lightning-fast transactions on Base Chain with Solana wallet integration
            </p>
            <p className="text-base sm:text-lg text-muted-foreground/80 max-w-2xl mx-auto">
              Perfect for daily transactions • Content tips • In-app purchases • P2P transfers
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto animate-fade-in">
            {[
              { label: "Total Transactions", value: "2.5M+" },
              { label: "Active Users", value: "10K+" },
              { label: "Volume", value: "$50M+" },
              { label: "Avg Fee", value: "<$0.01" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-lg bg-background/40 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-300"
              >
                <div className="text-2xl sm:text-3xl font-bold text-gradient-gold mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purchase Options */}
      <section id="get-started" className="relative bg-background py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8">
              Get Started with <span className="text-gradient-gold">X402P Tokens</span>
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {purchaseOptions.map((option) => {
                const Icon = option.icon;
                const isSelected = selectedAmount === option.amount;
                
                return (
                  <Card
                    key={option.amount}
                    className={`relative p-6 bg-card/50 backdrop-blur-sm border-2 transition-all duration-300 hover:scale-105 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/20 cursor-pointer group ${
                      isSelected ? "border-primary shadow-xl shadow-primary/30" : "border-border"
                    } ${option.popular ? "lg:-mt-4 lg:mb-4" : ""}`}
                    onClick={() => handlePurchase(option.amount)}
                  >
                    {option.popular && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                        POPULAR
                      </div>
                    )}
                    
                    {option.bonus && (
                      <div className="absolute top-4 right-4 bg-primary/20 text-primary text-xs font-semibold px-2 py-1 rounded-full">
                        {option.bonus}
                      </div>
                    )}
                    
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      
                      <h3 className="text-lg font-semibold mb-2">{option.label}</h3>
                      
                      <div className="text-4xl font-bold text-gradient-gold mb-2">
                        ${option.amount}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-1">Receive</p>
                      <p className="text-xl font-semibold mb-4">{option.tokens} X402P</p>
                      
                      <Button
                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-semibold transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/30"
                        onClick={(e) => {
                          e.stopPropagation();
                          handlePurchase(option.amount);
                        }}
                      >
                        Purchase
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
