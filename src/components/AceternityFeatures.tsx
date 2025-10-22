import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { IconBrain, IconRocket, IconShield, IconChartBar, IconCloud, IconBolt } from "@tabler/icons-react";
import { motion } from "framer-motion";

export default function AceternityFeatures() {
  const features = [
    {
      title: "AI-Powered Intelligence",
      description: "Leverage advanced machine learning algorithms to automate complex tasks and make data-driven decisions.",
      header: <SkeletonOne />,
      icon: <IconBrain className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-2",
    },
    {
      title: "Lightning Fast Performance",
      description: "Experience blazing-fast response times with our optimized infrastructure.",
      header: <SkeletonTwo />,
      icon: <IconBolt className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Advanced Analytics",
      description: "Get deep insights into your business with real-time analytics and reporting.",
      header: <SkeletonThree />,
      icon: <IconChartBar className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Enterprise Security",
      description: "Bank-grade encryption and security measures to protect your sensitive data.",
      header: <SkeletonFour />,
      icon: <IconShield className="h-4 w-4 text-neutral-500" />,
      className: "md:col-span-2",
    },
    {
      title: "Cloud Integration",
      description: "Seamlessly integrate with your existing cloud infrastructure and services.",
      header: <SkeletonFive />,
      icon: <IconCloud className="h-4 w-4 text-neutral-500" />,
    },
    {
      title: "Rapid Deployment",
      description: "Get up and running in minutes with our streamlined onboarding process.",
      header: <SkeletonSix />,
      icon: <IconRocket className="h-4 w-4 text-neutral-500" />,
    },
  ];

  return (
    <div className="py-20 px-4 md:px-8 lg:px-12 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-neutral-900 dark:text-white mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Comprehensive features designed to scale with your business
          </p>
        </div>
        <BentoGrid>
          {features.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.description}
              header={item.header}
              icon={item.icon}
              className={item.className}
            />
          ))}
        </BentoGrid>
      </div>
    </div>
  );
}

const SkeletonOne = () => {
  return (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center w-full h-full"
      >
        <IconBrain className="h-16 w-16 text-blue-500" />
      </motion.div>
    </div>
  );
};

const SkeletonTwo = () => {
  return (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center w-full h-full"
      >
        <IconBolt className="h-16 w-16 text-orange-500" />
      </motion.div>
    </div>
  );
};

const SkeletonThree = () => {
  return (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center w-full h-full"
      >
        <IconChartBar className="h-16 w-16 text-green-500" />
      </motion.div>
    </div>
  );
};

const SkeletonFour = () => {
  return (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center w-full h-full"
      >
        <IconShield className="h-16 w-16 text-red-500" />
      </motion.div>
    </div>
  );
};

const SkeletonFive = () => {
  return (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center w-full h-full"
      >
        <IconCloud className="h-16 w-16 text-cyan-500" />
      </motion.div>
    </div>
  );
};

const SkeletonSix = () => {
  return (
    <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-xl bg-gradient-to-br from-violet-50 to-violet-100 dark:from-violet-950 dark:to-violet-900">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center justify-center w-full h-full"
      >
        <IconRocket className="h-16 w-16 text-violet-500" />
      </motion.div>
    </div>
  );
};
