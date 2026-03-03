import { motion } from 'framer-motion'
import { Mail, Download, CheckCircle } from 'lucide-react'
import { profile } from '@/data/profile'

export default function About() {
  const bioParagraphs = profile.fullBio.split('\n\n')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section className="section relative">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="heading-2 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Bio */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="space-y-6">
              {bioParagraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  variants={itemVariants}
                  className="text-dark-300 leading-relaxed"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mt-8"
            >
              <a
                href={`mailto:${profile.email}`}
                className="btn-primary"
              >
                <Mail size={18} />
                Mail me
              </a>
              <a
                href={profile.cvLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download size={18} />
                Read My CV
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column - Expertise & Tools */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-8"
          >
            {/* Expertise */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-primary-500"></span>
                Core Expertise
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {profile.expertise.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center gap-2 text-dark-300"
                  >
                    <CheckCircle size={16} className="text-primary-500 flex-shrink-0" />
                    <span className="text-sm">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Tools */}
            <motion.div variants={itemVariants}>
              <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
                <span className="w-8 h-px bg-primary-500"></span>
                Tools I Use
              </h3>
              <div className="flex flex-wrap gap-2">
                {profile.tools.map((tool, index) => (
                  <motion.span
                    key={tool}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * index }}
                    className="px-3 py-1.5 rounded-lg bg-dark-800 text-dark-300 text-sm border border-dark-700 hover:border-primary-500/30 hover:text-primary-400 transition-colors"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-dark-800"
            >
              {[
                { value: '5+', label: 'Projects' },
                { value: '4+', label: 'Clients' },
                { value: '1+', label: 'Years Exp.' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl font-bold gradient-text mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-dark-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
