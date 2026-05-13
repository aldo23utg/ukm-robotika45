import { motion } from 'framer-motion'
import { Globe, Code, Camera, User } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TEAM_MEMBERS } from '@/constants/data'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export function Team() {
  return (
    <section id="team" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="Organization"
          title="Meet Our Team"
          description="Led by passionate students dedicated to advancing robotics education and innovation."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5"
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.div
              key={member.name}
              variants={cardVariants}
              className="group relative p-5 lg:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] card-hover text-center"
            >
              {/* Avatar */}
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-surface-800 to-surface-900 border border-white/[0.08] flex items-center justify-center group-hover:border-primary-500/30 transition-colors">
                <User className="w-7 h-7 text-surface-600 group-hover:text-surface-400 transition-colors" />
              </div>

              <h3 className="text-sm font-semibold text-white mb-0.5">{member.name}</h3>
              <p className="text-xs text-primary-400 font-medium mb-1">{member.role}</p>
              <p className="text-xs text-surface-500">{member.division}</p>

              {/* Social Icons */}
              <div className="flex items-center justify-center gap-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <a href="#" className="p-1.5 rounded-lg hover:bg-white/[0.05] text-surface-500 hover:text-white transition-colors" aria-label="LinkedIn">
                  <Globe className="w-3.5 h-3.5" />
                </a>
                <a href="#" className="p-1.5 rounded-lg hover:bg-white/[0.05] text-surface-500 hover:text-white transition-colors" aria-label="GitHub">
                  <Code className="w-3.5 h-3.5" />
                </a>
                <a href="#" className="p-1.5 rounded-lg hover:bg-white/[0.05] text-surface-500 hover:text-white transition-colors" aria-label="Instagram">
                  <Camera className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
