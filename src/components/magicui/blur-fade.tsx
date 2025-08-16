"use client";

import { AnimatePresence, motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

/**
 * @typedef {object} BlurFadeProps
 * @property {React.ReactNode} children - The content to animate.
 * @property {string} [className] - Optional class names for the motion div.
 * @property {Variants} [variant] - Optional custom Framer Motion variants.
 * @property {number} [duration=0.4] - The duration of the animation in seconds.
 * @property {number} [delay=0] - The delay before the animation starts.
 * @property {number} [yOffset=6] - The y-axis offset for the animation.
 * @property {boolean} [inView=false] - If true, the animation is triggered when the element is in view.
 * @property {string} [inViewMargin="-50px"] - The margin for the useInView hook. This is a string to match the IntersectionObserver API.
 * @property {string} [blur="6px"] - The blur value for the animation.
 */
interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  delay?: number;
  yOffset?: number;
  inView?: boolean;
  inViewMargin?: string;
  blur?: string;
}

/**
 * A reusable component to apply a blur and fade-in animation.
 * The animation can be triggered on component mount or when it enters the viewport.
 * @param {BlurFadeProps} props - The component props.
 */
const BlurFade = ({
  children,
  className,
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 6,
  inView = false,
  inViewMargin = "-50px",
  blur = "6px",
}: BlurFadeProps) => {
  // Create a ref to attach to the element we want to observe.
  const ref = useRef(null);

  // Use the useInView hook to determine if the element is in the viewport.
  // We use `as any` here to bypass a potential TypeScript versioning issue with the `margin` type.
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin as any });
  const isInView = !inView || inViewResult;

  // Define the default variants for the animation.
  const defaultVariants: Variants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: `blur(0px)` },
  };

  // Use the provided variant or the default variant.
  const combinedVariants = variant || defaultVariants;

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        exit="hidden"
        variants={combinedVariants}
        transition={{
          delay: 0.04 + delay,
          duration,
          ease: "easeOut",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default BlurFade;
