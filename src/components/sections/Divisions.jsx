import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { DIVISIONS } from '@/constants/data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Divisions() {
  return (
    <section id="divisions" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="Divisions"
          title="Specialized Teams"
          description="Five expert divisions working together to push the boundaries of robotics and technology innovation."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5"
        >
          {DIVISIONS.map((division) => (
            <motion.div
              key={division.id}
              variants={cardVariants}
              className={`group relative p-6 lg:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] card-hover overflow-hidden ${division.borderColor}`}
            >
              {/* Gradient Background on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${division.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-5 group-hover:border-white/[0.12] transition-colors">
                  <division.icon className="w-6 h-6 text-surface-300 group-hover:text-white transition-colors" />
                </div>

                <h3 className="text-lg font-semibold text-white mb-2">{division.title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed mb-5">{division.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {division.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
