import { motion } from "motion/react";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const GlassCard = ({ children, className = "", delay = 0 }: GlassCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`glass rounded-2xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};

export const Section = ({ children, className = "", id = "" }: { children: ReactNode; className?: string; id?: string }) => {
  return (
    <section id={id} className={`min-h-screen flex flex-col justify-center py-20 px-6 md:px-12 lg:px-24 relative overflow-hidden ${className}`}>
      {children}
    </section>
  );
};
