import { useCallback, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Mail, Download, ChevronDown } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons'
import Particles, { initParticlesEngine } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import { useState, useEffect } from 'react'
import { TypeAnimation } from 'react-type-animation'

const Hero = () => {
  const [particlesReady, setParticlesReady] = useState(false)

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine)
    }).then(() => setParticlesReady(true))
  }, [])

  const particlesOptions = useMemo(() => ({
    fullScreen: false,
    fpsLimit: 60,
    particles: {
      number: { value: 60, density: { enable: true, area: 1000 } },
      color: { value: ['#3b82f6', '#8b5cf6', '#06b6d4'] },
      shape: { type: 'circle' },
      opacity: {
        value: { min: 0.1, max: 0.4 },
        animation: { enable: true, speed: 0.5, minimumValue: 0.1 }
      },
      size: {
        value: { min: 1, max: 3 },
        animation: { enable: true, speed: 2, minimumValue: 0.5 }
      },
      links: {
        enable: true,
        distance: 150,
        color: '#3b82f6',
        opacity: 0.1,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'out' },
      },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
      },
      modes: {
        grab: { distance: 140, links: { opacity: 0.3 } },
      },
    },
    detectRetina: true,
  }), [])

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 animated-gradient" />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-electric/20 rounded-full blur-[128px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet/20 rounded-full blur-[128px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan/10 rounded-full blur-[200px]" />

      {/* Particles */}
      {particlesReady && (
        <Particles
          className="absolute inset-0"
          options={particlesOptions}
        />
      )}

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Greeting badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
          <span className="text-sm text-gray-400">Available for opportunities</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="dark:text-white text-gray-900">Hi, I'm </span>
          <span className="gradient-text">Sai Shobith</span>
        </motion.h1>

        {/* Typewriter title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-xl sm:text-2xl md:text-3xl font-medium mb-8 h-10"
        >
          <TypeAnimation
            sequence={[
              'Full Stack Developer',
              2000,
              'Data Science Enthusiast',
              2000,
              'ML Engineer',
              2000,
              'Problem Solver',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="gradient-text-alt"
          />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-lg text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Passionate about building scalable applications and intelligent systems.
          Integrated M.Tech CSE student at VIT, exploring the intersection of
          software engineering, machine learning, and cybersecurity.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="https://github.com/shobithreddy25"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-electric to-violet text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Github className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/shobith-reddy-2729a1274/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-6 py-3 rounded-xl glass hover-glow text-white font-semibold transition-all duration-300 hover:-translate-y-0.5"
          >
            <Linkedin className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            LinkedIn
          </a>

          <a
            href="/resume.pdf"
            download
            className="group flex items-center gap-2 px-6 py-3 rounded-xl glass hover-glow text-white font-semibold transition-all duration-300 hover:-translate-y-0.5"
          >
            <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
            Resume
          </a>

          <button
            onClick={scrollToContact}
            className="group flex items-center gap-2 px-6 py-3 rounded-xl border border-electric/30 hover:border-electric text-electric font-semibold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Contact
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  )
}

export default Hero
