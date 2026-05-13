import { motion } from 'framer-motion'
import {
  Mail, Download, ExternalLink, ArrowUp, Award, GraduationCap, Trophy,
  Send, ChevronDown, Lightbulb, Users, Zap, LayoutDashboard, CheckCircle
} from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './components/Icons'
import { useState } from 'react'

/* ── animation preset ── */
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.5, ease: 'easeOut' },
}

/* ── section heading ── */
const SectionHeading = ({ label, title }) => (
  <motion.div {...reveal} className="mb-12">
    <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">{label}</p>
    <h2 className="text-2xl md:text-3xl font-bold text-text">{title}</h2>
    <div className="mt-3 h-0.5 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
  </motion.div>
)

/* ── data ── */
const skills = [
  { category: 'Programming Languages', items: ['Python', 'Java', 'C++', 'JavaScript'] },
  { category: 'Frontend Development', items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { category: 'Backend Development', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { category: 'Databases', items: ['MySQL', 'MongoDB'] },
  { category: 'Machine Learning & AI', items: ['Scikit-learn', 'YOLOv8', 'Random Forest', 'Gradient Boosting'] },
  { category: 'DevOps & Tools', items: ['Git', 'GitHub', 'Docker', 'Linux', 'AWS'] },
]

const projects = [
  {
    title: 'PredictiveMNREGA',
    description: 'Machine learning forecasting platform that uses MGNREGA datasets to predict workforce demand, resource allocation, and expenditure patterns for rural employment schemes.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask'],
  },
  {
    title: 'Real-Time Underwater Object Detection',
    description: 'Computer vision system using YOLOv8 for real-time detection and classification of underwater objects and marine life from video streams.',
    tech: ['Python', 'YOLOv8', 'OpenCV', 'Flask'],
  },
  {
    title: 'CAP-RC+++ Image Compression',
    description: 'High-efficiency lossless image compression system implementing the CAP-RC+++ algorithm for superior compression ratios without quality loss.',
    tech: ['Python', 'NumPy', 'Image Processing'],
  },
  {
    title: 'Blockchain Disaster Relief Fund',
    description: 'Decentralized fund management system ensuring transparent, tamper-proof tracking of donations and equitable distribution during disasters.',
    tech: ['Solidity', 'Ethereum', 'React', 'Web3.js'],
  },
  {
    title: 'Self-Destructing Data System',
    description: 'Secure file protection system implementing time-limited access controls and automatic destruction of sensitive data for privacy compliance.',
    tech: ['Python', 'Cryptography', 'AES', 'Flask'],
  },
]

const certifications = [
  { title: 'Introduction to Cybersecurity', org: 'Cisco' },
  { title: 'AI Upskilling: Technical Foundation', org: 'Qualcomm Academy' },
  { title: 'Networking Basics', org: 'Cisco Networking Academy' },
]

const traits = [
  { icon: Lightbulb, label: 'Problem Solving' },
  { icon: Users, label: 'Team Collaboration' },
  { icon: Zap, label: 'Fast Learner' },
  { icon: LayoutDashboard, label: 'System Design' },
]

/* ──────────────────────────── APP ──────────────────────────── */
export default function App() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: false }))
  }

  const submit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = true
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = true
    if (!form.message.trim() || form.message.trim().length < 5) err.message = true
    if (Object.keys(err).length) { setErrors(err); return }
    setErrors({})
    setSent(true)
    setTimeout(() => { setForm({ name: '', email: '', message: '' }); setSent(false) }, 2500)
  }

  return (
    <>
      {/* ━━━━━━━━━━ NAVBAR ━━━━━━━━━━ */}
      <header className="fixed top-0 inset-x-0 z-50 bg-[#0a0f1a]/80 backdrop-blur-md border-b border-border">
        <div className="section-container flex items-center justify-between h-16">
          <a href="#hero" className="text-lg font-bold text-gradient">MSS</a>
          <nav className="hidden sm:flex items-center gap-8">
            {['About', 'Skills', 'Projects', 'Contact'].map(s => (
              <a key={s} href={`#${s.toLowerCase()}`}
                className="text-[13px] font-medium text-text-muted hover:text-text transition-colors">
                {s}
              </a>
            ))}
          </nav>
          <a href="/resume.pdf" download className="btn-outline text-xs py-2 px-4">
            <Download className="w-3.5 h-3.5" /> Resume
          </a>
        </div>
      </header>

      <main>
        {/* ━━━━━━━━━━ HERO ━━━━━━━━━━ */}
        <section id="hero" className="min-h-screen flex items-center pt-16">
          <div className="section-container w-full">
            <div className="max-w-2xl">
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 text-xs font-medium text-text-muted mb-6"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                Available for opportunities
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.1] mb-6"
              >
                M Sai Shobith{' '}
                <span className="text-gradient">Reddy</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-text-secondary font-medium mb-4"
              >
                Full Stack Developer · Data Science Enthusiast · ML Engineer
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-text-muted leading-relaxed mb-10 max-w-lg"
              >
                Integrated M.Tech Computer Science student at VIT, passionate about
                building robust software systems, intelligent ML models, and secure applications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap gap-3"
              >
                <a href="https://github.com/shobithreddy25" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <GithubIcon className="w-4 h-4" /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/shobith-reddy-2729a1274/" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <LinkedinIcon className="w-4 h-4" /> LinkedIn
                </a>
                <a href="#contact" className="btn-outline">
                  <Mail className="w-4 h-4" /> Contact Me
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━ ABOUT ━━━━━━━━━━ */}
        <section id="about" className="py-24">
          <div className="section-container">
            <SectionHeading label="About" title="Background & Strengths" />

            <div className="grid lg:grid-cols-5 gap-12">
              <motion.div {...reveal} className="lg:col-span-3">
                <p className="text-text-secondary leading-relaxed mb-4">
                  I'm an Integrated M.Tech Computer Science student at Vellore Institute of Technology
                  with strong interests in full-stack development, machine learning, and cybersecurity.
                </p>
                <p className="text-text-secondary leading-relaxed mb-4">
                  I focus on building clean, scalable software — from intelligent forecasting platforms
                  to blockchain-based management systems. I'm driven by the belief that good engineering
                  solves real problems.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  Currently maintaining a CGPA of 8.46, actively participating in hackathons,
                  and continuously expanding my technical toolkit.
                </p>
              </motion.div>

              <motion.div {...reveal} className="lg:col-span-2">
                <div className="grid grid-cols-2 gap-3">
                  {traits.map((t) => (
                    <div key={t.label} className="card p-4 flex flex-col items-center text-center gap-2">
                      <t.icon className="w-5 h-5 text-primary" />
                      <span className="text-xs font-medium text-text-secondary">{t.label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━ SKILLS ━━━━━━━━━━ */}
        <section id="skills" className="py-24 bg-surface/50">
          <div className="section-container">
            <SectionHeading label="Skills" title="Technical Expertise" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {skills.map((group, i) => (
                <motion.div key={group.category} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}
                  className="card p-5">
                  <h3 className="text-[13px] font-semibold text-primary-light mb-4 tracking-wide">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map(skill => (
                      <span key={skill} className="chip">{skill}</span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━ PROJECTS ━━━━━━━━━━ */}
        <section id="projects" className="py-24">
          <div className="section-container">
            <SectionHeading label="Work" title="Featured Projects" />

            <div className="space-y-4">
              {projects.map((p, i) => (
                <motion.div key={p.title} {...reveal} transition={{ ...reveal.transition, delay: i * 0.06 }}
                  className="card p-6 flex flex-col md:flex-row md:items-start gap-4 group">
                  {/* Number */}
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface-light flex items-center justify-center">
                    <span className="text-sm font-bold text-text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-text mb-1 group-hover:text-primary-light transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-text-muted leading-relaxed mb-3">
                      {p.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {p.tech.map(t => <span key={t} className="chip text-[11px]">{t}</span>)}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex-shrink-0 flex gap-2 md:pt-1">
                    <a href="#" className="btn-outline text-xs py-1.5 px-3">
                      <GithubIcon className="w-3.5 h-3.5" /> Code
                    </a>
                    <a href="#" className="btn-outline text-xs py-1.5 px-3">
                      <ExternalLink className="w-3.5 h-3.5" /> Demo
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━ CREDENTIALS ━━━━━━━━━━ */}
        <section className="py-24 bg-surface/50">
          <div className="section-container">
            <SectionHeading label="Credentials" title="Education, Certifications & Achievements" />

            <div className="grid lg:grid-cols-3 gap-4">
              {/* Education */}
              <motion.div {...reveal} className="card p-6">
                <GraduationCap className="w-5 h-5 text-primary mb-4" />
                <h3 className="text-sm font-semibold text-text mb-1">Vellore Institute of Technology</h3>
                <p className="text-xs text-text-muted mb-1">Integrated M.Tech — Computer Science & Engineering</p>
                <p className="text-xs font-semibold text-primary">CGPA: 8.46 / 10 · 2022 – 2027</p>
              </motion.div>

              {/* Hackathons */}
              <motion.div {...reveal} className="card p-6 space-y-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="w-4 h-4 text-yellow-400" />
                    <h3 className="text-sm font-semibold text-text">Hackatopia 2025</h3>
                  </div>
                  <p className="text-xs text-primary font-medium">2nd Place</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="w-4 h-4 text-primary" />
                    <h3 className="text-sm font-semibold text-text">SENSE HACK 2025</h3>
                  </div>
                  <p className="text-xs text-text-muted">IEEE VIT & IEEE ComSoc VIT</p>
                </div>
              </motion.div>

              {/* Certifications */}
              <motion.div {...reveal} className="card p-6">
                <Award className="w-5 h-5 text-primary mb-4" />
                <div className="space-y-3">
                  {certifications.map(c => (
                    <div key={c.title}>
                      <p className="text-sm font-medium text-text">{c.title}</p>
                      <p className="text-xs text-text-muted">{c.org}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ━━━━━━━━━━ CONTACT ━━━━━━━━━━ */}
        <section id="contact" className="py-24">
          <div className="section-container">
            <SectionHeading label="Contact" title="Get in Touch" />

            <div className="grid lg:grid-cols-5 gap-12">
              {/* Info */}
              <motion.div {...reveal} className="lg:col-span-2">
                <p className="text-text-secondary leading-relaxed mb-8">
                  Interested in collaborating or have an opportunity? Feel free to reach out —
                  I'd love to hear from you.
                </p>

                <div className="space-y-4">
                  <a href="mailto:shobithreddy@email.com"
                    className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary transition-colors">
                    <Mail className="w-4 h-4 text-text-muted" />
                    shobithreddy@email.com
                  </a>
                  <a href="https://www.linkedin.com/in/shobith-reddy-2729a1274/" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary transition-colors">
                    <LinkedinIcon className="w-4 h-4 text-text-muted" />
                    linkedin.com/in/shobith-reddy-2729a1274
                  </a>
                  <a href="https://github.com/shobithreddy25" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 text-sm text-text-secondary hover:text-primary transition-colors">
                    <GithubIcon className="w-4 h-4 text-text-muted" />
                    github.com/shobithreddy25
                  </a>
                </div>
              </motion.div>

              {/* Form */}
              <motion.div {...reveal} className="lg:col-span-3">
                <form onSubmit={submit} className="card p-6 space-y-4">
                  {sent && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="flex items-center gap-2 p-3 rounded-lg bg-success/10 border border-success/20 text-success text-sm font-medium">
                      <CheckCircle className="w-4 h-4" /> Message sent successfully.
                    </motion.div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <input type="text" placeholder="Name" value={form.name}
                      onChange={e => update('name', e.target.value)}
                      className={`input-field ${errors.name ? 'error' : ''}`} />
                    <input type="email" placeholder="Email" value={form.email}
                      onChange={e => update('email', e.target.value)}
                      className={`input-field ${errors.email ? 'error' : ''}`} />
                  </div>

                  <textarea rows={5} placeholder="Your message..." value={form.message}
                    onChange={e => update('message', e.target.value)}
                    className={`input-field resize-none ${errors.message ? 'error' : ''}`} />

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* ━━━━━━━━━━ FOOTER ━━━━━━━━━━ */}
      <footer className="py-8 border-t border-border">
        <div className="section-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-muted">© {new Date().getFullYear()} M Sai Shobith Reddy. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/shobithreddy25" target="_blank" rel="noopener noreferrer"
              className="text-text-muted hover:text-text transition-colors">
              <GithubIcon className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/shobith-reddy-2729a1274/" target="_blank" rel="noopener noreferrer"
              className="text-text-muted hover:text-text transition-colors">
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a href="mailto:shobithreddy@email.com"
              className="text-text-muted hover:text-text transition-colors">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Back to top */}
      <a href="#hero"
        className="fixed bottom-6 right-6 w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:text-text hover:border-primary transition-colors z-40">
        <ArrowUp className="w-4 h-4" />
      </a>
    </>
  )
}
