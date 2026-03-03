import { motion } from 'framer-motion'
import { skills, plcBrands } from '@/data/skills'

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  }

  const categories = [
    { key: 'plc', label: 'PLC Platforms' },
    { key: 'hmi', label: 'HMI Platforms' },
    { key: 'programming', label: 'Programming' },
    { key: 'tools', label: 'Tools & Software' },
    { key: 'communication', label: 'Communication' },
  ] as const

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
            PLC that I <span className="gradient-text">work</span>
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            Proficient in multiple PLC platforms and industrial automation technologies.
          </p>
        </motion.div>

        {/* PLC Brands */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-16"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {plcBrands.map((brand, index) => (
              <motion.div
                key={brand}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * index }}
                className="px-6 py-3 rounded-xl bg-dark-800/50 border border-dark-700 text-dark-200 font-medium hover:border-primary-500/30 hover:text-primary-400 transition-colors"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills by Category */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {categories.map((category) => {
            const categorySkills = skills.filter(s => s.category === category.key)
            
            return (
              <motion.div
                key={category.key}
                variants={itemVariants}
                className="card p-6"
              >
                <h3 className="text-lg font-semibold text-dark-100 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary-500"></span>
                  {category.label}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-3 py-1.5 rounded-lg bg-dark-800 text-dark-400 text-sm hover:bg-primary-500/10 hover:text-primary-400 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
