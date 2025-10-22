import { BackgroundLines } from "@/components/ui/background-lines";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AceternityHero() {
  return (
    <BackgroundLines className="flex items-center justify-center w-full flex-col px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-4xl md:text-6xl lg:text-8xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">
          Transform Your Business
          <br />
          with AI Innovation
        </h1>
        <p className="max-w-2xl mx-auto text-base md:text-xl text-neutral-700 dark:text-neutral-400 text-center mb-8">
          Leverage cutting-edge artificial intelligence to streamline operations,
          boost productivity, and unlock unprecedented growth for your organization.
        </p>
        <div className="flex gap-4 justify-center">
          <Button size="lg" className="text-lg px-8">
            Get Started Free
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8">
            Watch Demo
          </Button>
        </div>
      </motion.div>
    </BackgroundLines>
  );
}
