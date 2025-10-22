import { SparklesCore } from "@/components/ui/sparkles";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AceternityCTA() {
  return (
    <div className="relative py-32 px-4 bg-black overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={50}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Ready to Transform
            <br />
            Your Business?
          </h2>
          <p className="text-xl text-neutral-300 mb-8 max-w-2xl mx-auto">
            Join thousands of companies already using our platform to accelerate their growth
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Start Free Trial
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-white text-white hover:bg-white hover:text-black"
            >
              Schedule Demo
            </Button>
          </div>
          <p className="text-sm text-neutral-400 mt-6">
            No credit card required. Cancel anytime.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
