import { motion } from 'framer-motion'
import { Mail, Heart, ArrowUp } from 'lucide-react'
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './Icons'

const socials = [
  { icon: Github, href: 'https://github.com/shobithreddy25', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/shobith-reddy-2729a1274/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:shobithreddy@email.com', label: 'Email' },
]

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-12 border-t dark:border-white/5 border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold gradient-text cursor-pointer"
          >
            {'<'}MSS{' />'}
          </motion.button>

          {/* Social icons */}
          <div className="flex items-center gap-4">
            {socials.map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -3 }}
                className="p-3 rounded-xl glass dark:text-gray-400 text-gray-500 dark:hover:text-electric hover:text-electric transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            © {new Date().getFullYear()} M Sai Shobith Reddy. Built with
            <Heart className="w-3.5 h-3.5 text-rose fill-current" />
            & React
          </p>
        </div>

        {/* Scroll to top */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1 }}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-gradient-to-r from-electric to-violet text-white shadow-lg shadow-electric/25 cursor-pointer z-40"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </motion.button>
      </div>
    </footer>
  )
}

export default Footer
