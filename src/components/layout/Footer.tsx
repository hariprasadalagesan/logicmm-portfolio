import { motion } from 'framer-motion'
import { Mail, Linkedin, MapPin, Download, Heart } from 'lucide-react'
import { profile } from '@/data/profile'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Email',
      href: `mailto:${profile.email}`,
      icon: Mail,
      label: 'Send email',
    },
    {
      name: 'LinkedIn',
      href: profile.linkedin,
      icon: Linkedin,
      label: 'Visit LinkedIn profile',
    },
    {
      name: 'Download CV',
      href: profile.cvLink,
      icon: Download,
      label: 'Download CV',
      download: true,
    },
  ]

  return (
    <footer className="relative z-10 border-t border-dark-800 bg-dark-900/50">
      <div className="section-container">
        {/* Main Footer Content */}
        <div className="py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">L</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-dark-100">LogicMM</h3>
                    <p className="text-sm text-dark-400">Automation Engineer</p>
                  </div>
                </div>
                <p className="text-dark-400 max-w-md mb-6 leading-relaxed">
                  Building smarter industrial systems through PLC programming, HMI development, 
                  and automation solutions that make a difference.
                </p>
                <div className="flex items-center gap-2 text-sm text-dark-400">
                  <MapPin size={16} className="text-primary-500" />
                  <span>{profile.location}</span>
                </div>
              </motion.div>
            </div>

            {/* Quick Links */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <h4 className="text-sm font-semibold text-dark-100 uppercase tracking-wider mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {[
                    { label: 'Home', href: '#home' },
                    { label: 'About', href: '#about' },
                    { label: 'Projects', href: '#projects' },
                    { label: 'Services', href: '#services' },
                    { label: 'Contact', href: '#contact' },
                  ].map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault()
                          document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="text-dark-400 hover:text-primary-400 transition-colors text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Connect */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <h4 className="text-sm font-semibold text-dark-100 uppercase tracking-wider mb-4">
                  Connect
                </h4>
                <ul className="space-y-3">
                  {socialLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        target={link.download ? undefined : '_blank'}
                        rel={link.download ? undefined : 'noopener noreferrer'}
                        aria-label={link.label}
                        className="flex items-center gap-2 text-dark-400 hover:text-primary-400 transition-colors text-sm group"
                      >
                        <link.icon size={16} className="group-hover:text-primary-500 transition-colors" />
                        <span>{link.name}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-dark-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm text-dark-500 text-center md:text-left"
            >
              {currentYear} {profile.name}. All rights reserved.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-1 text-sm text-dark-500"
            >
              Built with <Heart size={14} className="text-red-500 fill-red-500" /> using React & Tailwind
            </motion.p>
          </div>
        </div>
      </div>
    </footer>
  )
}
