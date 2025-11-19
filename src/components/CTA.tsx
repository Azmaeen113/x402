import { Rocket, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-20 sm:py-32 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(38_92%_50%/0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(45_100%_51%/0.15),transparent_50%)]" />
      
      {/* Floating elements */}
      <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-primary/10 blur-2xl animate-float" />
      <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-accent/10 blur-2xl animate-float" style={{ animationDelay: "1s" }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Experience
            <span className="block text-gradient-gold mt-2">the Future of Payments?</span>
          </h2>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Join thousands of users already using X402P for everyday micro-payments
          </p>

          {/* Social Proof */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background flex items-center justify-center text-xs font-bold text-primary-foreground"
                >
                  {i}
                </div>
              ))}
            </div>
            <span className="text-sm text-muted-foreground">
              Join <span className="text-primary font-semibold">10,000+</span> users
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a href="#home">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:from-accent hover:to-primary text-primary-foreground font-bold px-8 py-6 text-lg rounded-lg shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 hover:scale-105 transition-all duration-300"
              >
                <Rocket className="w-5 h-5 mr-2" />
                Get Started Now
              </Button>
            </a>

            <a href="https://docs.x402protocol.com" target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-2 border-primary/30 hover:border-primary hover:bg-primary/10 px-8 py-6 text-lg rounded-lg hover:scale-105 transition-all duration-300"
              >
                <FileText className="w-5 h-5 mr-2" />
                Read Documentation
              </Button>
            </a>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Base Chain</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Audited Smart Contracts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Bank-Grade Security</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
