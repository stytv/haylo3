import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Haylo and how does it work?",
    answer: "Haylo is an AI-powered platform that automates your sales, marketing, and customer support processes. It integrates with your existing tools like WhatsApp, Facebook, and email to provide intelligent automation and lead generation.",
  },
  {
    question: "How quickly can I get started?",
    answer: "You can be up and running in minutes! Simply sign up, connect your channels, and our AI will start learning your business. Most customers see results within the first week.",
  },
  {
    question: "What integrations does Haylo support?",
    answer: "Haylo integrates with WhatsApp Business, Facebook Messenger, Instagram, Google Workspace, Slack, and many other popular business tools. We're constantly adding new integrations based on customer feedback.",
  },
  {
    question: "Is there a free trial available?",
    answer: "Yes! We offer a 14-day free trial with full access to all features. No credit card required to start. You can cancel anytime during the trial period.",
  },
  {
    question: "How does the AI learn my business?",
    answer: "Our AI analyzes your historical data, customer interactions, and business patterns to create personalized automation workflows. The more you use Haylo, the smarter it gets.",
  },
  {
    question: "What kind of support do you offer?",
    answer: "We provide 24/7 customer support via chat, email, and phone. Enterprise customers also get dedicated account managers and priority support.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="bg-gradient-primary bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about Haylo
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-card border border-border/50 rounded-lg px-6 hover:shadow-elegant transition-all"
              >
                <AccordionTrigger className="text-left hover:text-primary">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
