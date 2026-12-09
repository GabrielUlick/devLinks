"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import { motion, HTMLMotionProps, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface ScrollRevealProps extends Omit<HTMLMotionProps<"div">, "children" | "initial" | "whileInView" | "viewport"> {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  duration?: number;
  once?: boolean;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 30,
  duration = 0.6,
  once = true,
  className = "",
  ...props
}: ScrollRevealProps) {
  const [isVisible, setIsVisible] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isMobile, setIsMobile] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && ref.current) {
            observer.unobserve(ref.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [once]);

  const getInitialStyle = () => {
    // Horizontal reveals push cards off-canvas on narrow viewports (clipped by
    // the section/body overflow). On mobile, always reveal vertically.
    const effectiveDirection =
      isMobile && (direction === "left" || direction === "right") ? "up" : direction;
    switch (effectiveDirection) {
      case "up":
        return { opacity: 0, x: 0, y: distance };
      case "down":
        return { opacity: 0, x: 0, y: -distance };
      case "left":
        return { opacity: 0, x: distance, y: 0 };
      case "right":
        return { opacity: 0, x: -distance, y: 0 };
      default:
        return { opacity: 0, x: 0, y: distance };
    }
  };

  return (
    <motion.div
      ref={ref}
      initial={getInitialStyle()}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : getInitialStyle()}
      transition={{ duration, delay, ease: [0.4, 0, 0.2, 1] }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerContainerProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  staggerDelay?: number;
  className?: string;
}

export function StaggerContainer({
  children,
  staggerDelay = 0.1,
  className = "",
  ...props
}: StaggerContainerProps) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({
  children,
  className = "",
  ...props
}: StaggerItemProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
        },
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxProps {
  children: ReactNode;
  speed?: number;
  className?: string;
}

export function Parallax({ children, speed = 0.3, className = "" }: ParallaxProps) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, speed * 100]);

  return (
    <motion.div
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      <motion.div style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}

interface HoverLiftProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  lift?: number;
  scale?: number;
  glow?: boolean;
  className?: string;
}

export function HoverLift({
  children,
  lift = 8,
  scale = 1.02,
  glow = false,
  className = "",
  ...props
}: HoverLiftProps) {
  return (
    <motion.div
      whileHover={{
        y: -lift,
        scale,
        boxShadow: glow ? "var(--shadow-glow)" : "var(--shadow-lg)",
        borderColor: glow ? "var(--accent-primary)" : undefined,
        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
      }}
      className={cn("transition-all duration-300", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

