"use client"

import { useState } from "react"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { projects, type Project } from "@/lib/data"
import { Github, ExternalLink, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

const filters = [
  { key: "all", label: "All" },
  { key: "featured", label: "Featured" },
  { key: "systems", label: "Systems" },
  { key: "ai", label: "AI" },
  { key: "fullstack", label: "Full Stack" },
  { key: "web3", label: "Web3" },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className={cn(
        "group relative",
        project.featured && "md:col-span-2 lg:col-span-1"
      )}
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-primary/5 rounded-xl opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />
      <div className="relative h-full p-6 rounded-xl bg-card border border-border group-hover:border-primary/50 transition-all duration-300">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Github className="w-4 h-4 text-muted-foreground hover:text-foreground" />
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-foreground" />
              </a>
            )}
          </div>
        </div>

        {/* Impact */}
        <p className="text-sm text-primary font-medium mb-3">{project.impact}</p>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs bg-muted rounded-md text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 text-xs border border-primary/30 rounded-md text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [activeFilter, setActiveFilter] = useState("all")
  const [showOther, setShowOther] = useState(false)

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "all") return project.category !== "other"
    return project.category === activeFilter
  })

  const otherProjects = projects.filter((p) => p.category === "other")

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300",
                  activeFilter === filter.key
                    ? "bg-primary text-primary-foreground glow-primary"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                )}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* Other Projects (Collapsible) */}
          {activeFilter === "all" && otherProjects.length > 0 && (
            <div className="mt-12">
              <button
                onClick={() => setShowOther(!showOther)}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
              >
                {showOther ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
                <span className="text-lg font-medium">
                  Other Projects ({otherProjects.length})
                </span>
              </button>

              {showOther && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {otherProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                    />
                  ))}
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
