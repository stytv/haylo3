import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { motion } from "framer-motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="
        fixed top-0 left-0 right-0 z-50
        backdrop-blur-xl
        border-b
        border-neutral-200 dark:border-neutral-800
        bg-white/80 dark:bg-black/80
        transition-colors duration-300
      "
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1
              className="
                text-2xl font-bold
                bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(var(--secondary))]
                bg-clip-text text-transparent
                cursor-pointer
                transition-transform duration-300
                hover:scale-105
              "
            >
              Haylo
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {["Pricing", "Docs", "Couriers"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="
                  relative
                  text-[hsl(var(--foreground))]
                  hover:text-[hsl(var(--primary))]
                  transition-colors duration-300
                  after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5
                  after:bg-[hsl(var(--primary))] after:transition-all
                  hover:after:w-full
                "
              >
                {link}
              </a>
            ))}

            {/* Desktop CTA Buttons */}
            <ThemeToggle />
            <Button
              variant="outline"
              className="
                text-[hsl(var(--foreground))]
                border-[hsl(var(--primary))]
                hover:shadow-[0_0_15px_hsl(var(--primary-glow))]
                transition-transform duration-300
                hover:scale-105
              "
            >
              Login
            </Button>
            <Button
              className="
                bg-[hsl(var(--primary))]
                text-[hsl(var(--primary-foreground))]
                hover:shadow-[0_0_15px_hsl(var(--primary-glow))]
                transition-transform duration-300
                hover:scale-105
              "
            >
              Sign Up
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6 text-[hsl(var(--foreground))]" />
            </Button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            <div className="flex flex-col space-y-4">
              {["Pricing", "Docs", "Couriers"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-[hsl(var(--foreground))] hover:text-[hsl(var(--primary))] transition-colors duration-300"
                >
                  {link}
                </a>
              ))}

              <div className="pt-4 space-y-2">
                <div className="flex justify-center mb-2">
                  <ThemeToggle />
                </div>
                <Button
                  variant="outline"
                  className="w-full text-[hsl(var(--foreground))] border-[hsl(var(--primary))] hover:shadow-[0_0_15px_hsl(var(--primary-glow))]"
                >
                  Login
                </Button>
                <Button
                  className="w-full bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] hover:shadow-[0_0_15px_hsl(var(--primary-glow))]"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
