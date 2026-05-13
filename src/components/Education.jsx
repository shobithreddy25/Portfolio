import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react'
import SectionTitle from './SectionTitle'

const Education = () => {
  return (
    <section id="education" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-electric/5 rounded-full blur-[150px]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Education"
          subtitle="My academic journey in Computer Science"
        />

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-electric via-violet to-cyan" />

          {/* Timeline item */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-8 mb-12"
          >
            {/* Left side (desktop) */}
            <div className="hidden md:flex md:justify-end md:pr-12">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl glass hover-glow max-w-sm w-full transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3 text-electric">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm font-medium">2022 — 2027</span>
                </div>
                <h3 className="text-xl font-bold dark:text-white text-gray-900 mb-1">
                  Integrated M.Tech
                </h3>
                <p className="text-sm gradient-text font-semibold mb-3">
                  Computer Science and Engineering
                </p>
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-semibold dark:text-gray-300 text-gray-600">CGPA: 8.46 / 10</span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Specializing in Machine Learning, Full Stack Development, and Cybersecurity.
                  Active participant in hackathons and technical clubs.
                </p>
              </motion.div>
            </div>

            {/* Center dot */}
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 -translate-y-1">
              <motion.div
                whileHover={{ scale: 1.3 }}
                className="w-12 h-12 rounded-full bg-gradient-to-r from-electric to-violet flex items-center justify-center shadow-lg shadow-electric/30"
              >
                <GraduationCap className="w-6 h-6 text-white" />
              </motion.div>
            </div>

            {/* Right side (desktop) - University info */}
            <div className="md:pl-12">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl glass hover-glow transition-all duration-300"
              >
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="w-4 h-4 text-violet" />
                  <span className="text-sm text-gray-400">Vellore, Tamil Nadu</span>
                </div>
                <h3 className="text-xl font-bold gradient-text mb-3">
                  Vellore Institute of Technology
                </h3>
                
                {/* Mobile only - show full details */}
                <div className="md:hidden mb-4">
                  <div className="flex items-center gap-2 mb-2 text-electric">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm font-medium">2022 — 2027</span>
                  </div>
                  <p className="text-sm font-semibold dark:text-gray-300 text-gray-600 mb-1">
                    Integrated M.Tech — Computer Science and Engineering
                  </p>
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-semibold dark:text-gray-300 text-gray-600">CGPA: 8.46 / 10</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm text-gray-400">Key Coursework:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Data Structures',
                      'Algorithms',
                      'Machine Learning',
                      'Database Systems',
                      'Computer Networks',
                      'Operating Systems',
                      'Cybersecurity',
                      'Software Engineering',
                    ].map((course) => (
                      <span
                        key={course}
                        className="px-2.5 py-1 text-xs font-medium rounded-md dark:bg-white/5 bg-gray-100 dark:text-gray-300 text-gray-600 border dark:border-white/5 border-gray-200"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education
