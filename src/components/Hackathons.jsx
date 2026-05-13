import { motion } from 'framer-motion'
import { Trophy, Medal, Calendar, MapPin, Users } from 'lucide-react'
import SectionTitle from './SectionTitle'

const hackathons = [
  {
    title: 'Hackatopia 2025',
    achievement: '2nd Place 🥈',
    description:
      'Competed against top teams and secured 2nd place with an innovative solution, demonstrating strong problem-solving and teamwork skills.',
    icon: Trophy,
    color: 'from-yellow-400 to-amber-500',
    glow: 'rgba(250, 204, 21, 0.2)',
    tags: ['Innovation', 'Teamwork', 'Top 3'],
  },
  {
    title: 'SENSE HACK 2025',
    achievement: 'Participant',
    description:
      'Participated in SENSE HACK organized by IEEE VIT & IEEE ComSoc VIT, building cutting-edge solutions and collaborating with talented peers.',
    icon: Medal,
    color: 'from-electric to-cyan',
    glow: 'rgba(59, 130, 246, 0.2)',
    tags: ['IEEE VIT', 'IEEE ComSoc VIT', 'Hackathon'],
  },
]

const Hackathons = () => {
  return (
    <section id="hackathons" className="py-24 md:py-32 relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/5 rounded-full blur-[150px]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Hackathons & Achievements"
          subtitle="Competitive experiences that shaped my problem-solving skills"
        />

        <div className="grid md:grid-cols-2 gap-6">
          {hackathons.map((hack, i) => (
            <motion.div
              key={hack.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: `0 20px 60px ${hack.glow}` }}
              className="group p-8 rounded-2xl glass overflow-hidden relative transition-all duration-500"
            >
              {/* Top gradient */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${hack.color}`} />

              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${hack.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <hack.icon className="w-7 h-7 text-white" />
              </div>

              {/* Title & Achievement */}
              <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-1 group-hover:text-electric transition-colors">
                {hack.title}
              </h3>
              <p className={`text-sm font-bold bg-gradient-to-r ${hack.color} bg-clip-text text-transparent mb-4`}>
                {hack.achievement}
              </p>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed mb-6">
                {hack.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {hack.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium rounded-full dark:bg-white/5 bg-gray-100 dark:text-gray-300 text-gray-600 border dark:border-white/5 border-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Hover overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${hack.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hackathons
