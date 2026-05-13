import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Send, ArrowUpRight, CheckCircle, AlertCircle } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons'
import SectionTitle from './SectionTitle'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'shobithreddy@email.com', href: 'mailto:shobithreddy@email.com', color: 'from-electric to-cyan' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/shobith-reddy-2729a1274', href: 'https://www.linkedin.com/in/shobith-reddy-2729a1274/', color: 'from-blue-600 to-blue-400' },
  { icon: Github, label: 'GitHub', value: 'github.com/shobithreddy25', href: 'https://github.com/shobithreddy25', color: 'from-gray-600 to-gray-400' },
]

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!formData.name.trim()) e.name = 'Name is required'
    if (!formData.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email'
    if (!formData.message.trim()) e.message = 'Message is required'
    else if (formData.message.trim().length < 10) e.message = 'Min 10 characters'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const v = validate()
    if (Object.keys(v).length > 0) { setErrors(v); return }
    setErrors({}); setSubmitted(true)
    setTimeout(() => { setFormData({ name: '', email: '', message: '' }); setSubmitted(false) }, 3000)
  }

  const handleChange = (ev) => {
    const { name, value } = ev.target
    setFormData(p => ({ ...p, [name]: value }))
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }))
  }

  const InputField = ({ id, label, name, type = 'text', placeholder }) => (
    <div className="mb-5">
      <label htmlFor={id} className="block text-sm font-medium dark:text-gray-300 text-gray-600 mb-2">{label}</label>
      <input id={id} type={type} name={name} value={formData[name]} onChange={handleChange} placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl dark:bg-white/5 bg-gray-50 border ${errors[name] ? 'border-rose' : 'dark:border-white/10 border-gray-200'} dark:text-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-electric transition-all`} />
      {errors[name] && <div className="flex items-center gap-1 mt-1.5 text-rose text-xs"><AlertCircle className="w-3 h-3" />{errors[name]}</div>}
    </div>
  )

  return (
    <section id="contact" className="py-24 md:py-32 relative">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-electric/5 rounded-full blur-[200px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Get In Touch" subtitle="Have a project in mind or want to collaborate? Let's connect!" />
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <h3 className="text-2xl font-bold dark:text-white text-gray-900 mb-2">Let's build something <span className="gradient-text">amazing</span> together</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">I'm always open to discussing new projects, creative ideas, or opportunities to be part of something great.</p>
            <div className="space-y-4 mb-8">
              {contactInfo.map((info, i) => (
                <motion.a key={info.label} href={info.href} target={info.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} viewport={{ once: true }} whileHover={{ x: 8 }}
                  className="group flex items-center gap-4 p-4 rounded-xl glass hover-glow transition-all duration-300">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${info.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <info.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wider">{info.label}</p>
                    <p className="text-sm font-medium dark:text-gray-300 text-gray-600">{info.value}</p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-electric transition-colors" />
                </motion.a>
              ))}
            </div>
            <div className="flex items-center gap-3 text-gray-400">
              <MapPin className="w-5 h-5 text-violet" /><span className="text-sm">Vellore, Tamil Nadu, India</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
            <form onSubmit={handleSubmit} className="p-8 rounded-2xl glass">
              {submitted && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 p-4 rounded-xl bg-emerald/10 border border-emerald/20 mb-6">
                  <CheckCircle className="w-5 h-5 text-emerald" /><span className="text-sm text-emerald font-medium">Message sent successfully!</span>
                </motion.div>
              )}
              <InputField id="contact-name" label="Your Name" name="name" placeholder="John Doe" />
              <InputField id="contact-email" label="Your Email" name="email" type="email" placeholder="john@example.com" />
              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-sm font-medium dark:text-gray-300 text-gray-600 mb-2">Message</label>
                <textarea id="contact-message" name="message" rows={5} value={formData.message} onChange={handleChange} placeholder="Tell me about your project..."
                  className={`w-full px-4 py-3 rounded-xl dark:bg-white/5 bg-gray-50 border ${errors.message ? 'border-rose' : 'dark:border-white/10 border-gray-200'} dark:text-white text-gray-900 placeholder-gray-500 focus:outline-none focus:border-electric transition-all resize-none`} />
                {errors.message && <div className="flex items-center gap-1 mt-1.5 text-rose text-xs"><AlertCircle className="w-3 h-3" />{errors.message}</div>}
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-electric to-violet text-white font-semibold hover:shadow-lg hover:shadow-electric/25 transition-all duration-300 cursor-pointer">
                <Send className="w-5 h-5" />Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
