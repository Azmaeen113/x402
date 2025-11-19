import { Twitter, Github, Send, MessageCircle, BookOpen, Wallet } from "lucide-react";

const footerLinks = {
  product: [
    { label: "About", href: "#about" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "FAQ", href: "#faq" },
  ],
  resources: [
    { label: "Documentation", href: "https://docs.x402protocol.com" },
    { label: "API Reference", href: "https://docs.x402protocol.com/api" },
    { label: "GitHub", href: "https://github.com/x402protocol" },
    { label: "Whitepaper", href: "/whitepaper.pdf" },
    { label: "Brand Assets", href: "/brand" },
  ],
  community: [
    { label: "Twitter/X", href: "https://twitter.com/x402protocol", icon: Twitter },
    { label: "Discord", href: "https://discord.gg/x402protocol", icon: MessageCircle },
    { label: "Telegram", href: "https://t.me/x402protocol", icon: Send },
    { label: "Medium", href: "https://medium.com/@x402protocol", icon: BookOpen },
    { label: "GitHub", href: "https://github.com/x402protocol", icon: Github },
  ],
  legal: [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};

const Footer = () => {
  return (
    <footer className="relative bg-card/30 border-t border-border">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12 mb-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-2 mb-4 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                <Wallet className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold text-gradient-gold">X402P</span>
            </a>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              The future of micro-payments. Ultra-low fees, lightning-fast transactions on Base Chain.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {footerLinks.community.slice(0, 4).map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/40 flex items-center justify-center transition-all hover:scale-110"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-gradient-gold">Product</h3>
            <ul className="space-y-2">
              {footerLinks.product.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-gradient-gold">Resources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-gradient-gold">Community</h3>
            <ul className="space-y-2">
              {footerLinks.community.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-gradient-gold">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © 2024 X402 Protocol. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Built on</span>
            <div className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full">
              <span className="text-sm font-semibold text-primary">Base Chain</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
