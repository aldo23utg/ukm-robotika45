import { motion } from 'framer-motion'
import { ArrowRight, Rocket, CheckCircle } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { RECRUITMENT_STEPS } from '@/constants/data'

export function Recruitment() {
  return (
    <section id="recruitment" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-600/[0.03] to-transparent" />

      <Container className="relative z-10">
        {/* CTA Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/[0.08] overflow-hidden"
        >
          {/* Inner Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-surface-950 to-surface-950" />
          <div className="absolute inset-0 animated-grid opacity-20" />

          <div className="relative z-10 px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-primary-500/15 border border-primary-500/25 flex items-center justify-center"
            >
              <Rocket className="w-7 h-7 text-primary-400" />
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-4">
              Ready to Build the Future?
            </h2>
            <p className="text-base sm:text-lg text-surface-400 max-w-xl mx-auto mb-10 leading-relaxed">
              Join UKM Robotika 45 and be part of a community that turns ideas into reality.
              Open recruitment for the 2025/2026 academic year is now live.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button variant="primary" size="lg">
                Register Now
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="secondary" size="lg" href="#contact">
                Learn More
              </Button>
            </div>

            {/* Recruitment Timeline */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {RECRUITMENT_STEPS.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="relative p-5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-left"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 rounded-full bg-primary-500/20 border border-primary-500/30 flex items-center justify-center">
                      <span className="text-xs font-bold text-primary-400">{step.step}</span>
                    </div>
                    <span className="text-xs font-mono text-surface-500">{step.period}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white mb-1">{step.title}</h4>
                  <p className="text-xs text-surface-500">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
