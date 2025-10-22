import AceternityCarousel from "@/components/ui/aceternity-carousel";

export default function AceternityCarouselSection() {
  const slideData = [
    {
      title: "AI-Powered Analytics",
      button: "Learn More",
      src: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1920",
    },
    {
      title: "Smart Automation",
      button: "Explore Features",
      src: "https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=1920",
    },
    {
      title: "Real-time Insights",
      button: "Get Started",
      src: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1920",
    },
    {
      title: "Seamless Integration",
      button: "View Demo",
      src: "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1920",
    },
  ];

  return (
    <div className="relative overflow-hidden w-full py-20 px-4 md:px-8 lg:px-12 bg-neutral-50 dark:bg-neutral-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Discover the capabilities that set us apart from the competition
          </p>
        </div>
        <AceternityCarousel slides={slideData} />
      </div>
    </div>
  );
}
