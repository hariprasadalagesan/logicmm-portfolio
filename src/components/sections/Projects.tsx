import { motion } from 'framer-motion'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/projects'
import { profile } from '@/data/profile'

export default function Projects() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
      },
    },
  }

  const featuredProjects = projects.filter(p => p.featured)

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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            A selection of industrial automation projects I've worked on, 
            showcasing my expertise in PLC programming and control systems.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {featuredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              variants={itemVariants}
              className="group relative card card-hover overflow-hidden"
            >
              {/* Project Card */}
              <div className="p-6 md:p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-sm text-primary-500 font-mono mb-2 block">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3 className="heading-4 text-dark-100 group-hover:text-primary-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-dark-800 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                    <ArrowUpRight 
                      size={20} 
                      className="text-dark-400 group-hover:text-primary-400 transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5" 
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="text-dark-400 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-dark-800 text-dark-400 text-xs border border-dark-700 group-hover:border-primary-500/20 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.article>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors"
          >
            <span>View more on LinkedIn</span>
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
