import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar } from 'lucide-react'
import { experiences, education } from '@/data/profile'

export default function Experience() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="section relative bg-dark-900/30">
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
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            My professional journey in industrial automation and control systems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Work Experience */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <Briefcase size={20} className="text-primary-400" />
              </div>
              <h3 className="heading-4 text-dark-100">Experience</h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp) => (
                <motion.div
                  key={exp.id}
                  variants={itemVariants}
                  className="relative pl-8 border-l-2 border-dark-700 hover:border-primary-500/50 transition-colors"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-dark-800 border-2 border-primary-500" />
                  
                  <div className="card card-hover p-6">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-medium">
                        <Calendar size={12} />
                        {exp.duration}
                      </span>
                      {exp.current && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    
                    <h4 className="text-lg font-semibold text-dark-100 mb-1">
                      {exp.position}
                    </h4>
                    <p className="text-primary-400 font-medium mb-3">
                      {exp.company}
                    </p>
                    <p className="text-dark-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-primary-500/10 flex items-center justify-center">
                <GraduationCap size={20} className="text-primary-400" />
              </div>
              <h3 className="heading-4 text-dark-100">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu) => (
                <motion.div
                  key={edu.id}
                  variants={itemVariants}
                  className="relative pl-8 border-l-2 border-dark-700 hover:border-primary-500/50 transition-colors"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-dark-800 border-2 border-primary-500" />
                  
                  <div className="card card-hover p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary-500/10 text-primary-400 text-xs font-medium">
                        <Calendar size={12} />
                        {edu.duration}
                      </span>
                    </div>
                    
                    <h4 className="text-lg font-semibold text-dark-100 mb-1">
                      {edu.degree}
                    </h4>
                    {edu.institution && (
                      <p className="text-primary-400 font-medium mb-3">
                        {edu.institution}
                      </p>
                    )}
                    {edu.description && (
                      <p className="text-dark-400 text-sm leading-relaxed">
                        {edu.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
