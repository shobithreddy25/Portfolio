import { motion } from 'framer-motion'

const SectionTitle = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-50px' }}
      className="text-center mb-16"
    >
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && (
        <p className="text-lg text-gray-400 max-w-2xl mx-auto dark:text-gray-400 text-gray-500">
          {subtitle}
        </p>
      )}
      <div className="mt-6 flex items-center justify-center gap-2">
        <div className="h-[2px] w-12 bg-gradient-to-r from-transparent to-electric rounded-full" />
        <div className="h-2 w-2 rounded-full bg-electric" />
        <div className="h-[2px] w-20 bg-gradient-to-r from-electric via-violet to-cyan rounded-full" />
        <div className="h-2 w-2 rounded-full bg-violet" />
        <div className="h-[2px] w-12 bg-gradient-to-l from-transparent to-violet rounded-full" />
      </div>
    </motion.div>
  )
}

export default SectionTitle
