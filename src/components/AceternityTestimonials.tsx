import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

export default function AceternityTestimonials() {
  const testimonials = [
    {
      quote:
        "The AI-powered insights have revolutionized how we approach decision-making. Our productivity increased by 200% in just three months.",
      name: "Sarah Chen",
      designation: "CEO at TechFlow",
      src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=3540&auto=format&fit=crop",
    },
    {
      quote:
        "Implementation was seamless and the results exceeded our expectations. The platform's flexibility is remarkable and adapts to our needs.",
      name: "Michael Rodriguez",
      designation: "CTO at InnovateSphere",
      src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=3387&auto=format&fit=crop",
    },
    {
      quote:
        "This solution has significantly improved our team's productivity. The intuitive interface makes complex AI tasks simple and accessible.",
      name: "Emily Watson",
      designation: "Operations Director at CloudScale",
      src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop",
    },
    {
      quote:
        "Outstanding support and robust features. It's rare to find a product that delivers on all its promises and continues to innovate.",
      name: "James Kim",
      designation: "Engineering Lead at DataPro",
      src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=3387&auto=format&fit=crop",
    },
    {
      quote:
        "The scalability and performance have been game-changing for our organization. Highly recommend to any growing business.",
      name: "Lisa Thompson",
      designation: "VP of Technology at FutureNet",
      src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=3464&auto=format&fit=crop",
    },
  ];

  return (
    <div className="py-20 bg-white dark:bg-black">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-4">
          Trusted by Industry Leaders
        </h2>
        <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
          See what our customers have to say about their experience with our platform
        </p>
      </div>
      <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
    </div>
  );
}
