import { motion } from 'framer-motion'

function Section({ id, eyebrow, title, children, className = '' }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={`relative mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8 ${className}`}
    >
      <div className="mb-10 flex flex-col gap-3">
        <p className="text-sm uppercase tracking-[0.35em] text-[#d7b37b]">{eyebrow}</p>
        <h2 className="text-3xl font-semibold text-[#f5ead9] sm:text-4xl">{title}</h2>
      </div>
      {children}
    </motion.section>
  )
}

export default Section
