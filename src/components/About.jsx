import { motion } from 'framer-motion'
import { Lightbulb, Users, Zap, LayoutDashboard } from 'lucide-react'
import SectionTitle from './SectionTitle'

const traits = [
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    description: 'Analytical thinker with a passion for algorithmic challenges and creative solutions.',
    color: 'from-yellow-400 to-orange-500',
    glow: 'rgba(250, 204, 21, 0.15)',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Experienced in agile environments, hackathons, and cross-functional team projects.',
    color: 'from-electric to-blue-400',
    glow: 'rgba(59, 130, 246, 0.15)',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    description: 'Quick to adapt to new technologies, frameworks, and development paradigms.',
    color: 'from-emerald to-green-400',
    glow: 'rgba(16, 185, 129, 0.15)',
  },
  {
    icon: LayoutDashboard,
    title: 'System Design',
    description: 'Building scalable architectures with focus on performance and maintainability.',
    color: 'from-violet to-purple-400',
    glow: 'rgba(139, 92, 246, 0.15)',
  },
]

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-electric/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="About Me" subtitle="Get to know me and what drives my passion for technology" />

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Profile image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-4 bg-gradient-to-r from-electric via-violet to-cyan rounded-3xl blur-xl opacity-20 animate-pulse-slow" />

              {/* Image container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden glass gradient-border">
                <div className="absolute inset-0 bg-gradient-to-br from-electric/20 via-violet/20 to-cyan/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl md:text-7xl font-bold gradient-text mb-2">MSS</div>
                    <p className="text-sm text-gray-400 tracking-widest uppercase">Sai Shobith Reddy</p>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-4 -right-4 px-3 py-1.5 rounded-lg glass text-xs font-semibold text-electric"
              >
                M.Tech CSE
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-lg glass text-xs font-semibold text-violet"
              >
                CGPA: 8.46
              </motion.div>
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-6 dark:text-white text-gray-900">
              Building the future with <span className="gradient-text">code & intelligence</span>
            </h3>

            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                I'm M Sai Shobith Reddy, an Integrated M.Tech Computer Science student at
                Vellore Institute of Technology (VIT), passionate about crafting innovative
                software solutions and pushing the boundaries of machine learning.
              </p>
              <p>
                My interests span across full-stack development, data science, artificial
                intelligence, and cybersecurity. I believe in building robust, scalable systems
                that make a real-world impact — from intelligent forecasting platforms to
                secure data management systems.
              </p>
              <p>
                When I'm not coding, you'll find me exploring new ML architectures, contributing
                to open-source projects, or competing in hackathons.
              </p>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {[
                { value: '5+', label: 'Projects' },
                { value: '3+', label: 'Certifications' },
                { value: '8.46', label: 'CGPA' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 rounded-xl glass"
                >
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Trait cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {traits.map((trait, i) => (
            <motion.div
              key={trait.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: `0 20px 40px ${trait.glow}` }}
              className="group p-6 rounded-2xl glass cursor-default transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${trait.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <trait.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold dark:text-white text-gray-900 mb-2">{trait.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{trait.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
