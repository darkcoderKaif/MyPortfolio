import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { motion } from "framer-motion";

interface TypingAnimationProps {
  text: string;
  speed?: number;
  className?: string;
}

export default function TypingAnimation({ 
  text, 
  speed = 50,
  className = "" 
}: TypingAnimationProps) {
  const el = useRef<HTMLSpanElement>(null);
  const typed = useRef<Typed | null>(null);

  useEffect(() => {
    if (el.current) {
      const options = {
        strings: [text],
        typeSpeed: speed,
        backSpeed: speed * 0.5,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: '|',
        smartBackspace: true,
      };

      typed.current = new Typed(el.current, options);

      return () => {
        if (typed.current) {
          typed.current.destroy();
        }
      };
    }
  }, [text, speed]);

  return (
    <motion.span
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <span ref={el} />
    </motion.span>
  );
}

