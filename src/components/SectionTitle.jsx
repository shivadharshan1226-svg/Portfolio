import { motion } from "framer-motion";

function SectionTitle({ title }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="text-5xl font-bold text-center text-cyan-400 mb-16"
    >
      {title}
    </motion.h2>
  );
}

export default SectionTitle;