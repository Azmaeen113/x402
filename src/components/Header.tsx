import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center group">
            <img
              src="/logo.png"
              alt="X402 Logo"
              className="h-10 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="sr-only">X402P</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Wallet Connect Button */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block wallet-adapter-button-trigger">
              <WalletMultiButton />
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-card transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-card/95 backdrop-blur-lg border-t border-border animate-slide-up">
          <nav className="container mx-auto px-4 py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-foreground hover:text-primary transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-border wallet-adapter-button-trigger">
              <WalletMultiButton />
            </div>
          </nav>
        </div>
      )}

      <style>{`
        .wallet-adapter-button {
          background: linear-gradient(135deg, hsl(38 92% 50%), hsl(45 100% 51%)) !important;
          color: hsl(0 0% 4%) !important;
          font-weight: 600 !important;
          border-radius: 0.75rem !important;
          padding: 0.75rem 1.5rem !important;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
        }
        
        .wallet-adapter-button:hover {
          transform: scale(1.05) !important;
          box-shadow: 0 0 20px hsl(38 92% 50% / 0.5) !important;
        }
        
        .wallet-adapter-button:not([disabled]):hover {
          background: linear-gradient(135deg, hsl(45 100% 51%), hsl(38 92% 50%)) !important;
        }
        
        .wallet-adapter-dropdown {
          background: hsl(0 0% 7%) !important;
          border: 1px solid hsl(0 0% 18%) !important;
          border-radius: 0.75rem !important;
        }
        
        .wallet-adapter-dropdown-list-item {
          background: transparent !important;
          color: hsl(40 10% 96%) !important;
        }
        
        .wallet-adapter-dropdown-list-item:hover {
          background: hsl(0 0% 15%) !important;
        }
      `}</style>
    </header>
  );
};

export default Header;
