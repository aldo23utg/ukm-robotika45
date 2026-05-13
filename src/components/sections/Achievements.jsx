import { motion } from 'framer-motion'
import { Trophy, Medal, Award, Star } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { ACHIEVEMENTS, STATS } from '@/constants/data'
import { useCountUp } from '@/hooks/useCountUp'

const positionIcons = {
  '1st Place': Trophy,
  '2nd Place': Medal,
  '3rd Place': Award,
  'Best Design Award': Star,
}

function CountStat({ value, suffix, label }) {
  const count = useCountUp(value, 2500)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
    >
      <div className="text-3xl sm:text-4xl font-bold text-white font-mono">
        {count}{suffix}
      </div>
      <div className="text-sm text-surface-500 mt-2">{label}</div>
    </motion.div>
  )
}

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="Achievements"
          title="Proven Excellence"
          description="Our track record speaks for itself — multiple national and international awards in robotics and technology competitions."
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {STATS.map((stat) => (
            <CountStat key={stat.label} {...stat} />
          ))}
        </div>

        {/* Achievement Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {ACHIEVEMENTS.map((achievement, index) => {
            const Icon = positionIcons[achievement.position] || Trophy
            return (
              <motion.div
                key={achievement.title + achievement.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-amber-400" />
                  </div>
                  <Badge variant={achievement.category === 'International' ? 'primary' : 'default'}>
                    {achievement.category}
                  </Badge>
                </div>

                <h3 className="text-base font-semibold text-white mb-1">{achievement.title}</h3>
                <p className="text-sm text-primary-400 font-medium mb-2">{achievement.position}</p>
                <div className="flex items-center justify-between text-xs text-surface-500">
                  <span>{achievement.organizer}</span>
                  <span className="font-mono">{achievement.year}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
