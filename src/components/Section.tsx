import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="relative py-24 px-6 md:px-10 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-14"
      >
        {eyebrow && (
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary font-semibold mb-3">
            {eyebrow}
          </span>
        )}
        <h2 className="text-4xl md:text-5xl font-bold">
          <span className="text-gradient">{title}</span>
        </h2>
        {subtitle && (
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
        )}
      </motion.div>
      {children}
    </section>
  );
}
