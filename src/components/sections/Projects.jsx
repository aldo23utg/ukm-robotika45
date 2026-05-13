import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, X, Cpu } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { PROJECTS } from '@/constants/data'

export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />

      <Container>
        <SectionHeading
          badge="Projects"
          title="What We Build"
          description="From autonomous robots to IoT systems — explore our latest innovations and engineering projects."
        />

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group relative rounded-2xl bg-white/[0.02] border border-white/[0.06] overflow-hidden card-hover cursor-pointer ${
                project.span && 'lg:' + project.span
              }`}
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Image Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-surface-900 to-surface-950 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 animated-grid opacity-30" />
                <Cpu className="w-12 h-12 text-surface-800 group-hover:text-surface-700 transition-colors" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <Badge variant="primary">{project.category}</Badge>
                </div>

                {/* Year */}
                <div className="absolute top-3 right-3">
                  <span className="text-xs font-mono text-surface-500">{project.year}</span>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-primary-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-white mb-2 group-hover:text-primary-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-surface-400 leading-relaxed mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge key={tag}>{tag}</Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg rounded-2xl bg-surface-900 border border-white/[0.08] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header Image */}
              <div className="relative h-52 bg-gradient-to-br from-surface-800 to-surface-950 flex items-center justify-center">
                <div className="absolute inset-0 animated-grid opacity-20" />
                <Cpu className="w-16 h-16 text-surface-700" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/30 text-white/70 hover:text-white hover:bg-black/50 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="primary">{selectedProject.category}</Badge>
                  <span className="text-xs font-mono text-surface-500">{selectedProject.year}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{selectedProject.title}</h3>
                <p className="text-sm text-surface-400 leading-relaxed mb-5">{selectedProject.description}</p>

                <div className="border-t border-white/[0.06] pt-4">
                  <span className="text-xs font-medium text-surface-500 uppercase tracking-wider">Tech Stack</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedProject.tags.map((tag) => (
                      <Badge key={tag} variant="primary">{tag}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
