"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronDown, BookOpen, AlertCircle, CheckCircle, Code2 } from "lucide-react";

function Github({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.875 8.166 6.839 9.489.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}


interface ProjectsProps {
  dimension: "devops" | "ai";
}

interface CaseStudy {
  challenge: string;
  solution: string;
  implementation: string;
  result: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  dimension: "devops" | "ai";
  badges: string[];
  githubUrl: string;
  liveUrl?: string;
  caseStudy: CaseStudy;
}

const projectsData: Project[] = [
  {
    id: "3-tier-deployment",
    title: "3-Tier Web Application Deployment & Security",
    description: "Architected and deployed a highly secure, containerized three-tier web application using custom bridge networks and hardened host firewalls.",
    dimension: "devops",
    badges: ["Docker", "Docker Compose", "Secure Bridge Network", "Security Groups", "AWS EC2", "NGINX", "Infra Security"],
    githubUrl: "https://github.com/mock-user/3-tier-deployment-security",
    caseStudy: {
      challenge: "Exposing internal application services directly to the public internet creates a massive attack surface. Unisolated Docker networks allow compromised frontend containers to sniff backend and database traffic directly.",
      solution: "Created isolated Docker networks to segregate network layers. The database and backend are on an internal-only bridge network, with a hardened NGINX proxy container acting as the single public entry point.",
      implementation: "Wrote a structured Docker Compose configuration establishing static, named bridge networks (frontend-net, backend-net). Configured NGINX to route reverse-proxy traffic to the API container. Deployed the stacks on AWS EC2, locking down host security groups to strictly permit ports 80 and 443 with SSH disabled for the general public.",
      result: "Reduced the application's network attack vector to zero open ports on the database and app tier. The reverse-proxy added low-overhead ssl-termination and header security, resulting in a robust, isolated runtime."
    }
  },
  {
    id: "static-web-hosting",
    title: "Secure Static Web Application Cloud Hosting",
    description: "Automated virtual machine setup and static asset synchronization using custom pre-hardened AMIs, secure scripting, and optimized web server configs.",
    dimension: "devops",
    badges: ["AWS EC2", "Custom AMIs", "NGINX", "SCP", "TLS 1.3", "Security Hardening", "Bash Scripting"],
    githubUrl: "https://github.com/mock-user/secure-static-hosting",
    caseStudy: {
      challenge: "Deploying web applications to manually configured cloud servers introduces drift, configuration gaps, and insecure SSL/TLS default settings.",
      solution: "Automated base machine construction using bash configuration scripts, saving the resulting environment as a custom AMI. Created a deploy script using SCP for secure asset distribution.",
      implementation: "Created a hardened NGINX configuration enforcing modern TLS 1.3 protocols, turning off server signatures, and adding critical security headers (HSTS, Content Security Policy, X-Frame-Options). Deployed custom build files using SCP and configured NGINX caching directives for optimized client side rendering.",
      result: "Achieved 100% configuration consistency by launching servers from AMIs, reducing setup time to under 2 minutes. NGINX hardening resulted in an 'A+' security rank on SSL Labs."
    }
  },
  {
    id: "rag-system",
    title: "Production-Grade RAG System",
    description: "Engineered a high-fidelity Retrieval-Augmented Generation pipeline combining dense vector retrieval with LLMs to query unstructured technical manuals.",
    dimension: "ai",
    badges: ["LangChain", "Vector Search", "Pinecone", "Embeddings", "Prompt Optimization", "Python", "Few-Shot Prompting"],
    githubUrl: "https://github.com/mock-user/production-rag-system",
    caseStudy: {
      challenge: "Large Language Models often hallucinate, miss critical context, or cite incorrect sources when answering technical questions from long manuals.",
      solution: "Designed a chunking pipeline with overlap logic, indexed the data inside a Pinecone vector store, and constructed a LangChain retriever pipeline with context compression.",
      implementation: "Built a Python-based parser that chunked documents using markdown headers. Calculated embeddings via text-embedding-3-small and stored them in Pinecone. Wrote custom system prompts featuring few-shot examples and set up reciprocal rank fusion (RRF) for retrieval.",
      result: "Boosted factual retrieval relevance from 62% to 94% while cutting LLM token usage by 35% through aggressive context compression, answering queries in an average of 1.2 seconds."
    }
  }
];

export default function Projects({ dimension }: ProjectsProps) {
  const filteredProjects = React.useMemo(() => {
    return projectsData.filter((p) => p.dimension === dimension);
  }, [dimension]);

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Featured Engineering Projects
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Explore production-oriented architectures, featuring detailed technical breakdowns and results.
        </p>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [isExpanded, setIsExpanded] = useState(false);

  // Border theme colors depending on the dimension
  const badgeThemeClass = project.dimension === "devops" 
    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-300 border-emerald-500/10"
    : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300 border-indigo-500/10";

  const cardBorderClass = project.dimension === "devops"
    ? "hover:border-emerald-500/30 focus-within:ring-emerald-500/20"
    : "hover:border-indigo-500/30 focus-within:ring-indigo-500/20";

  return (
    <div className={`flex flex-col w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-all duration-300 shadow-sm hover:shadow-md focus-within:ring-2 focus-within:ring-offset-2 dark:focus-within:ring-offset-zinc-950 ${cardBorderClass}`}>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex items-start justify-between gap-4 mb-3">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white leading-snug">
            {project.title}
          </h3>
          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-900 transition-colors"
              title="View GitHub Repository"
              aria-label="GitHub Repository"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
        </div>

        <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-5 flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold border ${badgeThemeClass}`}
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="mt-auto">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all duration-300 ${
              isExpanded
                ? "bg-zinc-50 text-zinc-900 border-zinc-200 dark:bg-zinc-900 dark:text-white dark:border-zinc-800"
                : "bg-white text-zinc-700 border-zinc-200 dark:bg-zinc-950 dark:text-zinc-300 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900"
            }`}
          >
            <span className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-zinc-400" />
              {isExpanded ? "Hide Operational Case Study" : "View Operational Case Study"}
            </span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <ChevronDown className="h-4 w-4 text-zinc-400" />
            </motion.div>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden border-t border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-950/30 rounded-b-2xl"
          >
            <div className="p-6 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 flex items-center gap-1.5">
                <Code2 className="h-3.5 w-3.5" />
                Technical Retrospective
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <AlertCircle className="h-3.5 w-3.5 text-red-500 shrink-0" />
                    Challenge Context
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {project.caseStudy.challenge}
                  </p>
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <CheckCircle className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    Strategic Solution
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {project.caseStudy.solution}
                  </p>
                </div>
              </div>

              <div className="border-t border-zinc-100 dark:border-zinc-900/50 pt-4 space-y-3">
                <div>
                  <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 block mb-1">
                    Implementation Execution
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {project.caseStudy.implementation}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 block mb-1">
                    Quantifiable Result
                  </span>
                  <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed bg-zinc-100/55 dark:bg-zinc-900/40 p-2.5 rounded-lg border border-zinc-200/40 dark:border-zinc-800/40 font-medium">
                    {project.caseStudy.result}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
