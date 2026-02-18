"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimatedHeroProps {
  title?: string;
  showThemeToggle?: boolean;
  className?: string;
}

export function AnimatedHero({
  title = "AN AWESOME TITLE",
  showThemeToggle = true,
  className = "",
}: AnimatedHeroProps) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkDarkMode = () => {
      return document.documentElement.classList.contains("dark");
    };
    setIsDark(checkDarkMode());

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          setIsDark(checkDarkMode());
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
  };

  if (!mounted) {
    return null;
  }

  return (
    <section className={cn("relative w-full h-auto", className)}>
      <div
        className="relative w-full min-h-screen flex items-center justify-center transition-all duration-500"
        style={{
          backgroundImage: `repeating-linear-gradient(100deg, var(--stripe-color) 0%, var(--stripe-color) 7%, transparent 10%, transparent 12%, var(--stripe-color) 16%), repeating-linear-gradient(100deg, hsl(var(--rainbow-blue)) 10%, hsl(var(--rainbow-pink)) 15%, hsl(var(--rainbow-blue)) 20%, hsl(var(--rainbow-cyan)) 25%, hsl(var(--rainbow-blue)) 30%)`,
          backgroundSize: "300%, 200%",
          backgroundPosition: "50% 50%, 50% 50%",
          filter: isDark
            ? "blur(10px) opacity(0.5) saturate(2)"
            : "blur(10px) invert(1)",
          maskImage:
            "radial-gradient(ellipse at 100% 0%, black 40%, transparent 70%)",
        }}
      >
        <div className="absolute inset-0 animate-aurora-bg" />
        <div className="absolute inset-0 mix-blend-overlay animate-aurora-blink" />
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-[clamp(2rem,1rem+6vw,9rem)] font-black relative leading-tight tracking-tight text-white drop-shadow-[0_12px_40px_rgba(0,0,0,0.6)]"
          data-text={title}
        >
          <span className="relative z-0">{title}</span>
          <span
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
            style={{
              background: "linear-gradient(120deg, #ffffff 0%, #58f0ff 40%, #ff5d8f 70%, #ffffff 100%)",
              textShadow: "0 0 14px rgba(255,255,255,0.8)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundColor: "transparent",
              WebkitMask: "linear-gradient(#000 0 0) luminance",
              mask: "linear-gradient(#000 0 0) luminance, alpha",
              backdropFilter: "blur(12px) brightness(1.2)",
              WebkitBackdropFilter: "blur(12px) brightness(1.2)",
              WebkitTextStroke: "1px rgba(255,255,255,0.6)",
            }}
          >
            {title}
          </span>
        </motion.h1>
        {showThemeToggle && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            className="group cursor-pointer p-3 rounded-full border border-dashed hover:border-solid transition-all"
            aria-label="Toggle theme"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isDark ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              {isDark ? (
                <Sun className="w-6 h-6 animate-aurora-blink group-hover:[animation-play-state:paused]" />
              ) : (
                <Moon className="w-6 h-6 animate-aurora-blink group-hover:[animation-play-state:paused]" />
              )}
            </motion.div>
          </motion.button>
        )}
      </div>
    </section>
  );
}

export default AnimatedHero;
