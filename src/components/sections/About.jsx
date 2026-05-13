import { motion } from 'framer-motion'
import { Target, Eye, Lightbulb } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { TIMELINE } from '@/constants/data'

const visionMission = [
  {
    icon: Eye,
    title: 'Visi',
    description: 'Menjadi Unit Kegiatan Mahasiswa robotika terdepan di Indonesia yang menghasilkan inovator teknologi berkompeten dan berdaya saing global.',
  },
  {
    icon: Target,
    title: 'Misi',
    description: 'Mengembangkan kompetensi anggota melalui riset, kompetisi, dan kolaborasi industri di bidang robotika, IoT, dan kecerdasan buatan.',
  },
  {
    icon: Lightbulb,
    title: 'Values',
    description: 'Innovation, collaboration, excellence, and continuous learning are the core values that drive our community forward.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      {/* Subtle top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="About Us"
          title="Passion Meets Innovation"
          description="Since 2017, UKM Robotika 45 has been nurturing the next generation of robotics engineers and technology innovators at Untag Surabaya."
        />

        {/* Vision & Mission Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-4 lg:gap-6 mb-24"
        >
          {visionMission.map((item) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              className="group relative p-6 lg:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.06] card-hover"
            >
              <div className="w-10 h-10 rounded-xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mb-5 group-hover:bg-primary-500/15 transition-colors">
                <item.icon className="w-5 h-5 text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{item.title}</h3>
              <p className="text-sm text-surface-400 leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xl font-semibold text-white mb-12"
          >
            Our Journey
          </motion.h3>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-white/[0.06] md:-translate-x-px" />

            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative flex items-start gap-6 mb-8 ${
                  index % 2 === 0
                    ? 'md:flex-row md:text-right'
                    : 'md:flex-row-reverse md:text-left'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-2 h-2 rounded-full bg-primary-500 -translate-x-[3px] md:-translate-x-1 mt-2 ring-4 ring-surface-950" />

                {/* Content */}
                <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                  <span className="text-xs font-mono text-primary-400">{item.year}</span>
                  <h4 className="text-sm font-semibold text-white mt-1">{item.title}</h4>
                  <p className="text-xs text-surface-500 mt-1 leading-relaxed">{item.description}</p>
                </div>

                {/* Spacer for the other side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
