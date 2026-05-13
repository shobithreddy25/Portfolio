import { motion } from 'framer-motion'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { GithubIcon as Github } from './Icons'
import SectionTitle from './SectionTitle'

const projects = [
  {
    title: 'PredictiveMNREGA',
    description:
      'An ML-powered forecasting platform using MGNREGA datasets to predict workforce demand, resource allocation, and expenditure patterns for rural employment schemes.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask', 'Chart.js'],
    gradient: 'from-blue-500 to-cyan-400',
    github: 'https://github.com/shobithreddy25',
    live: '#',
  },
  {
    title: 'Underwater Object Detection',
    description:
      'Real-time underwater object detection system using YOLOv8, capable of identifying marine life and underwater objects with high accuracy from video streams.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Flask', 'Deep Learning'],
    gradient: 'from-teal-500 to-emerald-400',
    github: 'https://github.com/shobithreddy25',
    live: '#',
  },
  {
    title: 'CAP-RC+++ Image Compression',
    description:
      'A high-efficiency lossless image compression system implementing the CAP-RC+++ algorithm for superior compression ratios while preserving image quality.',
    tech: ['Python', 'NumPy', 'Image Processing', 'Algorithms'],
    gradient: 'from-violet to-purple-400',
    github: 'https://github.com/shobithreddy25',
    live: '#',
  },
  {
    title: 'Blockchain Disaster Relief',
    description:
      'A blockchain-based disaster relief fund management system ensuring transparent, tamper-proof tracking of donations and equitable fund distribution.',
    tech: ['Solidity', 'Ethereum', 'React', 'Web3.js', 'Node.js'],
    gradient: 'from-orange-500 to-yellow-400',
    github: 'https://github.com/shobithreddy25',
    live: '#',
  },
  {
    title: 'Self-Destructing Data System',
    description:
      'A secure file protection system that implements time-limited access and automatic destruction of sensitive data, ensuring privacy and compliance.',
    tech: ['Python', 'Cryptography', 'Flask', 'AES', 'Security'],
    gradient: 'from-rose-500 to-pink-400',
    github: 'https://github.com/shobithreddy25',
    live: '#',
  },
]

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative rounded-2xl overflow-hidden glass hover-glow transition-all duration-500"
    >
      {/* Top gradient strip */}
      <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold dark:text-white text-gray-900 group-hover:text-electric transition-colors duration-300">
              {project.title}
            </h3>
          </div>
          <motion.div
            whileHover={{ rotate: 45 }}
            className="ml-4 p-2 rounded-lg glass opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            <ArrowUpRight className="w-4 h-4 text-electric" />
          </motion.div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md dark:bg-white/5 bg-gray-100 dark:text-gray-300 text-gray-600 dark:border-white/5 border-gray-200 border"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-3 pt-4 border-t dark:border-white/5 border-gray-200">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg dark:bg-white/5 bg-gray-100 dark:text-gray-300 text-gray-600 hover:text-electric dark:hover:bg-white/10 hover:bg-gray-200 transition-all duration-300"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-gradient-to-r from-electric/10 to-violet/10 text-electric hover:from-electric/20 hover:to-violet/20 transition-all duration-300"
          >
            <ExternalLink className="w-4 h-4" />
            Live Demo
          </a>
        </div>
      </div>

      {/* Hover gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />
    </motion.div>
  )
}

const Projects = () => {
  return (
    <section id="projects" className="py-24 md:py-32 relative">
      {/* Background accents */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-electric/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-0 w-64 h-64 bg-violet/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          title="Featured Projects"
          subtitle="A showcase of my work in ML, security, and full-stack development"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
