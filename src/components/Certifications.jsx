import { motion } from 'framer-motion'
import { Award, ExternalLink } from 'lucide-react'
import SectionTitle from './SectionTitle'

const certifications = [
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    color: 'from-blue-500 to-cyan-400',
    icon: '🔒',
    description: 'Foundational knowledge in cybersecurity principles, network security, and threat management.',
  },
  {
    title: 'AI Upskilling: Technical Foundation',
    issuer: 'Qualcomm Academy',
    color: 'from-violet to-purple-400',
    icon: '🤖',
    description: 'Technical foundations of AI/ML including neural networks, model optimization, and deployment.',
  },
  {
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    color: 'from-emerald to-teal-400',
    icon: '🌐',
    description: 'Core networking concepts including TCP/IP, OSI model, routing, and network infrastructure.',
  },
]

const Certifications = () => {
  return (
    <section id="certifications" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-violet/5 rounded-full blur-[200px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Certifications"
          subtitle="Professional certifications validating my technical expertise"
        />

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 rounded-2xl glass overflow-hidden transition-all duration-500"
            >
              {/* Top gradient */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.color}`} />

              {/* Icon */}
              <div className="text-4xl mb-4">{cert.icon}</div>

              {/* Badge */}
              <div className="flex items-center gap-2 mb-3">
                <Award className={`w-4 h-4 text-electric`} />
                <span className="text-xs font-semibold uppercase tracking-wider text-electric">
                  Certified
                </span>
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold dark:text-white text-gray-900 mb-2 group-hover:text-electric transition-colors">
                {cert.title}
              </h3>

              {/* Issuer */}
              <p className={`text-sm font-semibold bg-gradient-to-r ${cert.color} bg-clip-text text-transparent mb-3`}>
                {cert.issuer}
              </p>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed">
                {cert.description}
              </p>

              {/* Hover glow */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications
