import { motion, useReducedMotion } from 'motion/react';

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={`mb-10 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-400">{description}</p>}
    </motion.div>
  );
}
