"use client"

import { motion } from "framer-motion"
import { TypeAnimation } from "react-type-animation"
import { ArrowDown, Github, Linkedin, Mail, Download, Code } from "lucide-react"
import { personalInfo, typingTexts } from "@/lib/data"
import { NeuralNetworkBackground } from "./neural-network-background"

export function HeroSection() {
  const typeSequence = typingTexts.flatMap((text) => [text, 2000])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <NeuralNetworkBackground />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32 w-full flex items-center">
        
        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">

          {/* LEFT SIDE CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left flex flex-col justify-center"
          >

            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex self-center lg:self-start items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/10 mb-6"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>

              <span className="text-xs sm:text-sm text-primary font-medium tracking-wide">
                Available for SDE Roles & Internships
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white mb-2 tracking-tight leading-none"
            >
              {personalInfo.name}
            </motion.h1>

            {/* Typing Text (Role) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl sm:text-2xl lg:text-3xl font-semibold mb-6 text-gray-400"
            >
              <span>{"I am a "}</span>
              <span className="text-primary text-glow font-bold">
                <TypeAnimation
                  sequence={typeSequence}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  cursor={true}
                />
              </span>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 font-normal"
            >
              {personalInfo.description}
            </motion.p>

            {/* Call To Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 w-full sm:w-auto"
            >
              <a
                href="#projects"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-primary text-black font-bold rounded-xl hover:bg-red-600 hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] active:scale-[0.98] transition-all duration-300 text-sm tracking-wider uppercase"
              >
                <Code className="w-4 h-4" />
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-transparent border-2 border-primary/50 text-white font-bold rounded-xl hover:border-primary hover:bg-primary/10 hover:shadow-[0_0_30px_rgba(239,68,68,0.25)] active:scale-[0.98] transition-all duration-300 text-sm tracking-wider uppercase"
              >
                <Download className="w-4 h-4 text-primary" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-3 rounded-xl bg-card border border-border hover:border-primary/60 hover:text-primary transition-all duration-300 glow-primary-hover"
              >
                <Github className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-3 rounded-xl bg-card border border-border hover:border-primary/60 hover:text-primary transition-all duration-300 glow-primary-hover"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email Contact"
                className="p-3 rounded-xl bg-card border border-border hover:border-primary/60 hover:text-primary transition-all duration-300 glow-primary-hover"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>

            {/* Tech Stack Visibility */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-2 text-center lg:text-left"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
                Core Tech Stack
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {personalInfo.heroTechStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.05, y: -2, boxShadow: "0 0 15px oklch(0.65 0.24 25 / 0.3)" }}
                    className="px-3.5 py-1.5 text-xs font-semibold text-white bg-card border border-border rounded-lg hover:border-primary/50 transition-all cursor-default select-none shadow-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>

          </motion.div>

          {/* RIGHT SIDE IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center lg:justify-end items-center"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer glow background */}
              <div className="absolute w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] lg:w-[400px] lg:h-[400px] bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
              
              {/* Decorative accent frames */}
              <div className="absolute inset-0 border border-primary/20 rounded-3xl rotate-6 scale-95 pointer-events-none" />
              <div className="absolute inset-0 border border-dashed border-primary/10 rounded-3xl -rotate-3 scale-100 pointer-events-none" />

              <div className="relative z-10 p-2.5 bg-gradient-to-b from-primary/20 to-transparent rounded-3xl border border-primary/30 shadow-2xl backdrop-blur-sm overflow-hidden max-w-[280px] sm:max-w-[340px] lg:max-w-[390px]">
                <img
                  src="/profile.png"
                  alt="Basa Sindhu Latha"
                  className="
                    w-full
                    h-auto
                    object-contain
                    rounded-2xl
                    hover:scale-[1.02]
                    transition-transform
                    duration-500
                  "
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-gray-500 hover:text-primary transition-colors"
          >
            <span className="text-xs mb-1 font-semibold tracking-widest uppercase">Scroll Down</span>
            <ArrowDown className="w-4 h-4 text-primary" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}