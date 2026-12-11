import { motion } from "motion/react";

/**
 * Aparece con un fade-up suave la primera vez que entra en pantalla.
 * Se desactiva solo si el usuario tiene "reducir movimiento" (ver main.jsx).
 */
function Reveal({ children, delay = 0, className, as = "div" }) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </Component>
  );
}

export default Reveal;
