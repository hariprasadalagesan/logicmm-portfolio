import { motion } from 'framer-motion'
import { Cpu, Monitor, Settings, Code } from 'lucide-react'
import { services } from '@/data/services'

const iconMap: Record<string, React.ElementType> = {
  Cpu,
  Monitor,
  Settings,
  Code,
}

export default function Services() {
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
            What I can do for <span className="gradient-text">you</span>
          </h2>
          <p className="body-large max-w-2xl mx-auto">
            {services.length}+ years of experience in industrial automation, delivering efficient 
            and reliable solutions for various industries.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Settings
            
            return (
              <motion.div
                key={service.id}
                variants={itemVariants}
                className="card card-hover p-6 md:p-8 group"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                    <Icon size={24} className="text-primary-400" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm text-primary-500 font-mono">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <h3 className="heading-4 text-dark-100">
                        {service.title}
                      </h3>
                    </div>
                    
                    <p className="text-dark-400 mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.1 * featureIndex }}
                          className="flex items-start gap-2 text-sm text-dark-300"
                        >
                          <span className="text-primary-500 mt-1">•</span>
                          <span>{feature}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
