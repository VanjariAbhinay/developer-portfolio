"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Terminal as TerminalIcon, 
  Mail, 
  Phone, 
  MapPin, 
  Cpu, 
  Server, 
  Sparkles, 
  ShieldCheck, 
  Code 
} from "lucide-react";
import Hero from "../components/Hero";
import PerspectiveToggle from "../components/PerspectiveToggle";
import SkillMatrix from "../components/SkillMatrix";
import Projects from "../components/Projects";
import MetricsHub from "../components/MetricsHub";
import Terminal from "../components/Terminal";
import Timeline from "../components/Timeline";
import ContactModal from "../components/ContactModal";

// Custom SVG Icons for Brands (since Lucide removed brand icons)
function Github({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.875 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

function Linkedin({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
    </svg>
  );
}


export default function Home() {
  const [dimension, setDimension] = useState<"devops" | "ai">("devops");
  const [isContactOpen, setIsContactOpen] = useState(false);

  const isDevOps = dimension === "devops";

  return (
    <div className="min-h-screen bg-dark-bg text-gray-200 bg-grain bg-grid-pattern relative">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-dark-bg/85 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-1.5 rounded-lg border bg-dark-card transition-colors duration-500 ${
              isDevOps ? "border-devops-emerald/30 text-devops-emerald" : "border-ai-purple/30 text-ai-purple"
            }`}>
              <Code className="h-5 w-5" />
            </div>
            <div>
              <span className="font-mono text-sm font-bold tracking-wider text-white">
                ABHINAY VANJARI
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                // System Console v1.2.0
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-zinc-400">
            <a 
              href="mailto:abhinayvanjari@gmail.com" 
              className="hidden md:flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5" />
              abhinayvanjari@gmail.com
            </a>
            <span className="hidden md:inline text-zinc-700">|</span>
            <span className="hidden sm:flex items-center gap-1.5 text-zinc-400">
              <MapPin className="h-3.5 w-3.5" />
              Manikonda, India
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <Hero 
        dimension={dimension} 
        onEstablishConnection={() => setIsContactOpen(true)} 
      />

      {/* Perspective Toggle Controller */}
      <PerspectiveToggle 
        currentDimension={dimension} 
        onChange={setDimension} 
      />

      {/* Main Sections */}
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 space-y-28 relative z-10">
        
        {/* Section 1: Skill Matrix */}
        <section id="skills" className="scroll-mt-24">
          <SkillMatrix dimension={dimension} />
        </section>

        {/* Section 2: Projects */}
        <section id="projects" className="scroll-mt-24">
          <Projects dimension={dimension} />
        </section>

        {/* Section 3: Metrics Dashboard */}
        <section id="metrics" className="scroll-mt-24 border-t border-zinc-800/80 pt-16">
          <MetricsHub />
        </section>

        {/* Section 4: Interactive Retro Terminal */}
        <section id="terminal" className="scroll-mt-24 border-t border-zinc-800/80 pt-16">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-4xl font-mono font-bold tracking-tight text-white flex items-center justify-center gap-2">
              <TerminalIcon className={`h-6 w-6 sm:h-8 sm:w-8 ${isDevOps ? "text-devops-emerald" : "text-ai-purple"}`} />
              INTERACTIVE SYSTEMS SHELL
            </h2>
            <p className="mt-2 text-sm text-zinc-400 font-mono">
              Recruiters and systems administrators may run terminal operations directly. Type &quot;help&quot; to begin.
            </p>
          </div>
          <Terminal 
            dimension={isDevOps ? "matrix" : "creative"} 
            onTriggerContact={() => setIsContactOpen(true)} 
          />
        </section>

        {/* Section 5: Timeline Ledger */}
        <section id="timeline" className="scroll-mt-24 border-t border-zinc-800/80 pt-16">
          <Timeline dimension={dimension} />
        </section>

        {/* Dynamic Philosophy Card */}
        <section className={`rounded-2xl border p-8 md:p-12 relative overflow-hidden transition-all duration-500 bg-dark-card/60 backdrop-blur-md ${
          isDevOps ? "border-devops-emerald/20" : "border-ai-purple/20"
        }`}>
          <div className="absolute right-0 top-0 h-40 w-40 opacity-10 bg-current pointer-events-none rounded-full blur-2xl" />
          <div className="max-w-3xl space-y-4 font-sans">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-500">
              <ShieldCheck className={`h-4 w-4 ${isDevOps ? "text-devops-emerald" : "text-ai-purple"}`} />
              <span>Security & Execution Statement</span>
            </div>
            <h3 className="text-2xl font-bold text-white">
              {isDevOps 
                ? "Operational Philosophy: Isolation & Automation"
                : "Architectural Philosophy: Semantic Context & Precision"}
            </h3>
            <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
              {isDevOps
                ? "Systems at scale must be robust against human configuration drift. By establishing hardened VPC parameters, isolated Docker bridge networks, and reproducible CI/CD pipelines, we ensure that environments build correctly every run and maintain zero trust boundaries."
                : "Cognitive frameworks succeed when retrieval matches context correctly. Ingesting text into vector indices is only the first step. By utilizing LangChain for retrieval strategies and crafting custom prompt overlays, we reduce LLM hallucinations and optimize pipeline response times."}
            </p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer id="contact" className="border-t border-zinc-800 bg-zinc-950/80 backdrop-blur-md py-12 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-zinc-800/50 pb-8">
            <div className="space-y-3 font-mono">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">// Contact Channels</h4>
              <div className="space-y-2 text-xs text-zinc-400">
                <a href="mailto:abhinayvanjari@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="h-4 w-4 shrink-0" />
                  abhinayvanjari@gmail.com
                </a>
                <a href="tel:+919492522677" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone className="h-4 w-4 shrink-0" />
                  +91 9492522677
                </a>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0" />
                  Manikonda, Telangana, India
                </div>
              </div>
            </div>

            <div className="space-y-3 font-mono">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">// Academic Status</h4>
              <div className="space-y-1.5 text-xs text-zinc-400">
                <div className="text-white font-semibold">BITS Pilani CS (2024 - 2027)</div>
                <div className="text-white font-semibold">NxtWave NIAT CS (2024 - 2028)</div>
                <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">
                  Active hackathon developer specializing in cloud architectures, automated workflows, and cognitive reasoning stacks.
                </p>
              </div>
            </div>

            <div className="space-y-3 font-mono">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">// Network Verification</h4>
              <div className="flex items-center gap-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors border border-zinc-800 bg-dark-card hover:bg-zinc-800/50 py-1.5 px-3 rounded-lg"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors border border-zinc-800 bg-dark-card hover:bg-zinc-800/50 py-1.5 px-3 rounded-lg"
                >
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-500">
            <div>
              &copy; {new Date().getFullYear()} Abhinay Vanjari. All credentials verified.
            </div>
            <div className="flex items-center gap-1.5">
              <span>Next.js App Router</span>
              <span>•</span>
              <span>Tailwind CSS</span>
              <span>•</span>
              <span>Framer Motion</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Contact Modal */}
      <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
    </div>
  );
}
