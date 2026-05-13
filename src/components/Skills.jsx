import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionTitle from './SectionTitle'

const skillCategories = [
  {
    title: 'Programming',
    color: 'from-blue-500 to-cyan-400',
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 80 },
      { name: 'C++', level: 75 },
      { name: 'JavaScript', level: 85 },
    ],
  },
  {
    title: 'Frontend',
    color: 'from-violet to-pink-500',
    skills: [
      { name: 'React.js', level: 88 },
      { name: 'HTML/CSS', level: 92 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Bootstrap', level: 80 },
    ],
  },
  {
    title: 'Backend',
    color: 'from-emerald to-teal-400',
    skills: [
      { name: 'Node.js', level: 82 },
      { name: 'Express.js', level: 80 },
      { name: 'REST APIs', level: 85 },
    ],
  },
  {
    title: 'Databases',
    color: 'from-orange-500 to-yellow-400',
    skills: [
      { name: 'MySQL', level: 80 },
      { name: 'MongoDB', level: 78 },
    ],
  },
  {
    title: 'ML & AI',
    color: 'from-rose-500 to-red-400',
    skills: [
      { name: 'Scikit-learn', level: 82 },
      { name: 'YOLOv8', level: 75 },
      { name: 'Random Forest', level: 78 },
      { name: 'Gradient Boosting', level: 76 },
    ],
  },
  {
    title: 'Tools',
    color: 'from-indigo-500 to-blue-400',
    skills: [
      { name: 'Git & GitHub', level: 88 },
      { name: 'Docker', level: 70 },
      { name: 'Linux', level: 75 },
      { name: 'AWS', level: 68 },
    ],
  },
]

const SkillBar = ({ name, level, delay, color }) => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className="mb-4 last:mb-0">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium dark:text-gray-300 text-gray-600">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.5 }}
          className="text-xs font-semibold text-gray-500"
        >
          {level}%
        </motion.span>
      </div>
      <div className="skill-bar">
        <motion.div
          className="skill-bar-fill"
          style={{
            background: `linear-gradient(90deg, var(--tw-gradient-from, #3b82f6), var(--tw-gradient-to, #8b5cf6))`,
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

const Skills = () => {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      {/* Background accents */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-violet/5 rounded-full blur-[150px]" />
      <div className="absolute top-1/3 right-0 w-64 h-64 bg-cyan/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I work with to bring ideas to life"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl glass hover-glow transition-all duration-300"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${category.color}`} />
                <h3 className="text-lg font-bold dark:text-white text-gray-900">{category.title}</h3>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2 mb-6">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill.name}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg bg-gradient-to-r ${category.color} bg-opacity-10 border border-white/5 dark:text-gray-200 text-gray-700 cursor-default transition-all`}
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))`,
                    }}
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>

              {/* Skill bars */}
              {category.skills.map((skill, skillIdx) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={catIdx * 0.1 + skillIdx * 0.08}
                  color={category.color}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
