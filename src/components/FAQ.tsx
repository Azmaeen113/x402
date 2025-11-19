import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is the X402 protocol?",
    answer:
      "X402 is a cutting-edge payment protocol built on Base Chain that enables ultra-low-cost micro-payments with lightning-fast confirmation times. It's designed specifically for everyday transactions where traditional blockchain fees would be prohibitive.",
  },
  {
    question: "Why Base Chain?",
    answer:
      "Base Chain offers the perfect combination of security, speed, and low transaction costs. It's an Ethereum Layer 2 solution that provides the security of Ethereum with dramatically reduced fees and faster transaction times, making it ideal for micro-payments.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply connect your Solana wallet (Phantom or Solflare), select your purchase amount ($1, $10, $100, or $1000), and confirm the transaction. You'll receive X402P tokens instantly and can start using them immediately for micro-payments.",
  },
  {
    question: "What are the fees?",
    answer:
      "Transaction fees are typically under $0.01, making X402P perfect for micro-payments. This is 99% lower than traditional Ethereum transactions, enabling practical use cases like content tips, in-app purchases, and small peer-to-peer transfers.",
  },
  {
    question: "Is it secure?",
    answer:
      "Absolutely. X402P leverages Base Chain's robust security infrastructure, which inherits security from Ethereum. All smart contracts have been audited by leading security firms. Your wallet remains in your control at all times.",
  },
  {
    question: "What wallets are supported?",
    answer:
      "Currently, we support Phantom and Solflare wallets, with plans to add more wallet providers. Any Solana-compatible wallet will be able to interact with X402P tokens.",
  },
  {
    question: "How fast are transactions?",
    answer:
      "Transactions typically confirm in under 2 seconds thanks to Base Chain's high-performance infrastructure. This makes X402P suitable for real-time applications like live streaming tips or point-of-sale payments.",
  },
  {
    question: "Can I use it for business?",
    answer:
      "Yes! X402P is perfect for businesses looking to accept micro-payments. We offer payment gateway SDKs, APIs, and merchant tools. Contact us for enterprise solutions and bulk pricing.",
  },
  {
    question: "What makes X402P better than alternatives?",
    answer:
      "X402P combines the best of both worlds: Base Chain's low fees and fast speeds with Solana wallet ecosystem's ease of use. Unlike other payment solutions, we focus specifically on micro-payments, optimizing for small transaction amounts that are impractical elsewhere.",
  },
  {
    question: "How can I integrate X402P?",
    answer:
      "We provide comprehensive documentation, SDKs for popular programming languages, and REST APIs. Whether you're building a mobile app, web platform, or IoT device, X402P can be integrated in minutes. Check our developer documentation for details.",
  },
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 sm:py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-primary/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about X402P
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mt-4" />
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border border-border rounded-lg px-6 bg-card/30 backdrop-blur-sm hover:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left hover:text-primary transition-colors py-4">
                  <span className="text-base sm:text-lg font-semibold pr-4">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still have questions CTA */}
        <div className="mt-12 text-center">
          <p className="text-lg text-muted-foreground mb-4">
            Still have questions?
          </p>
          <a
            href="mailto:support@x402protocol.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-lg hover:scale-105 transition-transform duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
