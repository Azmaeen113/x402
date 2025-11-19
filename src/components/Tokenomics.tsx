import { PieChart, Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { toast } from "sonner";

const distribution = [
  { label: "Community & Rewards", percentage: 40, color: "hsl(38 92% 50%)" },
  { label: "Development", percentage: 25, color: "hsl(45 100% 51%)" },
  { label: "Marketing & Partnerships", percentage: 15, color: "hsl(35 85% 45%)" },
  { label: "Team & Advisors", percentage: 10, color: "hsl(30 70% 40%)" },
  { label: "Reserve", percentage: 10, color: "hsl(25 60% 35%)" },
];

const metrics = [
  { label: "Total Supply", value: "10,000,000,000" },
  { label: "Circulating Supply", value: "4,000,000,000" },
  { label: "Chain", value: "Base Chain" },
  { label: "Protocol", value: "X402" },
  { label: "Initial Price", value: "$0.0001" },
  { label: "Market Cap", value: "$500M (Target)" },
];

const Tokenomics = () => {
  const [copied, setCopied] = useState(false);
  const contractAddress = "0x1234...5678"; // Placeholder

  const copyAddress = () => {
    navigator.clipboard.writeText(contractAddress);
    setCopied(true);
    toast.success("Contract address copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="tokenomics" className="py-20 sm:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient-gold">X402P</span> Token Economics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent distribution designed for long-term sustainability and community growth
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto mb-12">
          {/* Distribution Chart */}
          <Card className="p-6 sm:p-8 bg-card/50 backdrop-blur-sm border border-border">
            <div className="flex items-center gap-3 mb-6">
              <PieChart className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Token Distribution</h3>
            </div>

            {/* Visual Pie Chart Representation */}
            <div className="relative w-64 h-64 mx-auto mb-8">
              <svg viewBox="0 0 200 200" className="transform -rotate-90">
                {distribution.reduce((acc, item, index) => {
                  const previousPercentage = distribution
                    .slice(0, index)
                    .reduce((sum, d) => sum + d.percentage, 0);
                  const dashArray = `${(item.percentage / 100) * 628} 628`;
                  const dashOffset = -((previousPercentage / 100) * 628);

                  acc.push(
                    <circle
                      key={index}
                      cx="100"
                      cy="100"
                      r="100"
                      fill="none"
                      stroke={item.color}
                      strokeWidth="40"
                      strokeDasharray={dashArray}
                      strokeDashoffset={dashOffset}
                      className="transition-all duration-300 hover:stroke-width-[45]"
                    />
                  );
                  return acc;
                }, [] as React.ReactElement[])}
              </svg>
              
              {/* Center Info */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gradient-gold">100%</div>
                  <div className="text-sm text-muted-foreground">Total</div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-3">
              {distribution.map((item, index) => (
                <div key={index} className="flex items-center justify-between group cursor-pointer hover:bg-muted/30 p-2 rounded-lg transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded-full group-hover:scale-125 transition-transform"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm font-medium">{item.label}</span>
                  </div>
                  <span className="text-sm font-bold text-primary">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Key Metrics */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">Key Metrics</h3>
            
            {metrics.map((metric, index) => (
              <Card
                key={index}
                className="p-4 sm:p-6 bg-card/50 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">{metric.label}</span>
                  <span className="text-lg font-bold text-gradient-gold">{metric.value}</span>
                </div>
              </Card>
            ))}

            {/* Contract Address */}
            <Card className="p-4 sm:p-6 bg-card/50 backdrop-blur-sm border border-primary/30">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <span className="text-sm text-muted-foreground block mb-1">Token Contract</span>
                  <span className="font-mono text-sm font-medium">{contractAddress}</span>
                </div>
                <button
                  onClick={copyAddress}
                  className="flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span className="text-sm font-medium">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span className="text-sm font-medium">Copy</span>
                    </>
                  )}
                </button>
              </div>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <Card className="p-6 text-center bg-card/50 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-300">
            <div className="text-3xl font-bold text-gradient-gold mb-2">Deflationary</div>
            <p className="text-sm text-muted-foreground">
              Transaction fees are burned, reducing supply over time
            </p>
          </Card>
          
          <Card className="p-6 text-center bg-card/50 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-300">
            <div className="text-3xl font-bold text-gradient-gold mb-2">Staking</div>
            <p className="text-sm text-muted-foreground">
              Earn rewards by staking X402P tokens (Coming Soon)
            </p>
          </Card>
          
          <Card className="p-6 text-center bg-card/50 backdrop-blur-sm border border-border hover:border-primary/30 transition-all duration-300">
            <div className="text-3xl font-bold text-gradient-gold mb-2">Governance</div>
            <p className="text-sm text-muted-foreground">
              Vote on protocol upgrades and treasury decisions
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Tokenomics;
