import { motion } from 'framer-motion'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { ACTIVITIES } from '@/constants/data'
import { Wrench, Mic, Swords, Zap } from 'lucide-react'

const typeIcons = {
  Workshop: Wrench,
  Seminar: Mic,
  Competition: Swords,
  Hackathon: Zap,
}

const typeColors = {
  Workshop: 'from-blue-600/30 to-blue-900/30',
  Seminar: 'from-violet-600/30 to-violet-900/30',
  Competition: 'from-red-600/30 to-red-900/30',
  Hackathon: 'from-emerald-600/30 to-emerald-900/30',
}

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="Activities"
          title="In Action"
          description="Workshops, seminars, competitions, and hackathons — we're always learning and building together."
        />

        <div className="masonry-grid">
          {ACTIVITIES.map((activity, index) => {
            const Icon = typeIcons[activity.type] || Wrench
            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative rounded-2xl overflow-hidden border border-white/[0.06] card-hover ${activity.height}`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${typeColors[activity.type] || typeColors.Workshop}`} />
                <div className="absolute inset-0 animated-grid opacity-20" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-end p-6">
                  <div className="mb-auto">
                    <Badge variant="default" className="backdrop-blur-sm bg-black/30 border-white/10">
                      {activity.type}
                    </Badge>
                  </div>

                  <div>
                    <Icon className="w-8 h-8 text-white/40 mb-3 group-hover:text-white/60 transition-colors" />
                    <h3 className="text-base font-semibold text-white mb-1">{activity.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{activity.description}</p>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-white/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
