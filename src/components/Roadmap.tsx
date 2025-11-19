import { Check, Clock, Rocket } from "lucide-react";
import { Card } from "@/components/ui/card";

const phases = [
  {
    phase: "Phase 1",
    title: "Foundation",
    quarter: "Q1 2024",
    status: "completed",
    items: [
      "Protocol development and testing",
      "Smart contract audits",
      "Base Chain integration",
      "Solana wallet adapter implementation",
      "Website and documentation launch",
    ],
  },
  {
    phase: "Phase 2",
    title: "Expansion",
    quarter: "Q2 2024",
    status: "in-progress",
    items: [
      "Token public sale",
      "Exchange listings (DEX)",
      "First merchant partnerships",
      "Mobile wallet integration",
      "Community rewards program",
    ],
  },
  {
    phase: "Phase 3",
    title: "Adoption",
    quarter: "Q3-Q4 2024",
    status: "upcoming",
    items: [
      "Major platform integrations",
      "Payment gateway SDK release",
      "CEX listings",
      "DeFi ecosystem partnerships",
      "Cross-chain bridge development",
    ],
  },
  {
    phase: "Phase 4",
    title: "Evolution",
    quarter: "2025",
    status: "upcoming",
    items: [
      "Advanced governance implementation",
      "Staking rewards launch",
      "Enterprise API solutions",
      "Global merchant network",
      "Layer 2 scaling solutions",
    ],
  },
];

const Roadmap = () => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <Check className="w-5 h-5 text-green-500" />;
      case "in-progress":
        return <Clock className="w-5 h-5 text-primary" />;
      default:
        return <Rocket className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "border-green-500/50 bg-green-500/5";
      case "in-progress":
        return "border-primary/50 bg-primary/5";
      default:
        return "border-border bg-card/30";
    }
  };

  return (
    <section id="roadmap" className="py-20 sm:py-32 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Our Journey <span className="text-gradient-gold">Ahead</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building the future of micro-payments, one milestone at a time
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-green-500 via-primary to-muted">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-primary to-transparent animate-pulse" />
            </div>

            <div className="grid grid-cols-4 gap-6">
              {phases.map((phase, index) => (
                <div key={index} className="relative">
                  {/* Phase Marker */}
                  <div className="flex justify-center mb-8">
                    <div
                      className={`w-16 h-16 rounded-full border-4 ${
                        phase.status === "completed"
                          ? "bg-green-500 border-green-500"
                          : phase.status === "in-progress"
                          ? "bg-primary border-primary animate-pulse"
                          : "bg-card border-muted"
                      } flex items-center justify-center shadow-lg relative z-10`}
                    >
                      {getStatusIcon(phase.status)}
                    </div>
                  </div>

                  {/* Content Card */}
                  <Card className={`p-6 ${getStatusColor(phase.status)} border-2 backdrop-blur-sm`}>
                    <div className="text-sm text-primary font-semibold mb-1">{phase.phase}</div>
                    <h3 className="text-xl font-bold mb-1">{phase.title}</h3>
                    <div className="text-sm text-muted-foreground mb-4">{phase.quarter}</div>
                    
                    <ul className="space-y-2">
                      {phase.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start gap-2 text-sm">
                          <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Vertical Timeline */}
        <div className="lg:hidden max-w-2xl mx-auto">
          <div className="relative space-y-8">
            {/* Vertical Line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 via-primary to-muted">
              <div className="absolute inset-0 bg-gradient-to-b from-green-500 via-primary to-transparent animate-pulse" />
            </div>

            {phases.map((phase, index) => (
              <div key={index} className="relative flex gap-6">
                {/* Phase Marker */}
                <div className="flex-shrink-0 relative z-10">
                  <div
                    className={`w-16 h-16 rounded-full border-4 ${
                      phase.status === "completed"
                        ? "bg-green-500 border-green-500"
                        : phase.status === "in-progress"
                        ? "bg-primary border-primary animate-pulse"
                        : "bg-card border-muted"
                    } flex items-center justify-center shadow-lg`}
                  >
                    {getStatusIcon(phase.status)}
                  </div>
                </div>

                {/* Content Card */}
                <Card className={`flex-1 p-6 ${getStatusColor(phase.status)} border-2 backdrop-blur-sm`}>
                  <div className="text-sm text-primary font-semibold mb-1">{phase.phase}</div>
                  <h3 className="text-xl font-bold mb-1">{phase.title}</h3>
                  <div className="text-sm text-muted-foreground mb-4">{phase.quarter}</div>
                  
                  <ul className="space-y-2">
                    {phase.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Status Legend */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-green-500" />
            <span className="text-sm text-muted-foreground">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span className="text-sm text-muted-foreground">In Progress</span>
          </div>
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Upcoming</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
