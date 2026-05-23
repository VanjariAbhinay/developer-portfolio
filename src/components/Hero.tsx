"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Cpu, Sparkles, Server, ArrowRight, Link } from "lucide-react";

interface HeroProps {
  dimension: "devops" | "ai";
  onEstablishConnection?: () => void;
}

export default function Hero({ dimension, onEstablishConnection }: HeroProps) {
  const [logs, setLogs] = useState<string[]>([]);
  const isDevOps = dimension === "devops";

  // Simulated live log terminal feed based on the active dimension
  useEffect(() => {
    const devopsLogs = [
      "SYSTEM: Initializing Terraform plan...",
      "INFRA: Kubernetes cluster active - 12 nodes ready",
      "CI/CD: GitHub Actions pipeline #2048 passed successfully",
      "MONITOR: Prometheus scraping target metrics...",
      "NET: AWS Route53 DNS propagation 100% complete",
      "SEC: HashiCorp Vault token renewed, secrets decrypted",
      "OPS: Multi-region failover configuration synced",
    ];

    const aiLogs = [
      "SYSTEM: Loading Llama-3-70B weights into VRAM...",
      "COGNITIVE: Indexing vector database shards...",
      "AGENT: Re-evaluating reasoning trace via chain-of-thought",
      "RAG: Context chunk retrieved with 0.94 semantic similarity",
      "MODEL: Optimizing inference loop via TensorRT...",
      "AGENT: Tool execution complete (web_search: success)",
      "SYS: GenAI inference pipeline warm-up sequence finished",
    ];

    const targetLogs = isDevOps ? devopsLogs : aiLogs;
    setLogs(targetLogs.slice(0, 3));

    const interval = setInterval(() => {
      setLogs((prev) => {
        const nextIndex = (targetLogs.indexOf(prev[prev.length - 1]) + 1) % targetLogs.length;
        return [...prev.slice(1), targetLogs[nextIndex]];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isDevOps]);

  // Framer Motion variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 15,
      },
    },
  };

  // Dimension specific configuration
  const theme = {
    glowClass: isDevOps ? "glow-devops" : "glow-ai",
    accentColor: isDevOps ? "text-devops-emerald" : "text-ai-purple",
    accentHoverBg: isDevOps ? "hover:bg-devops-emerald/10" : "hover:bg-ai-purple/10",
    gradientText: isDevOps
      ? "from-devops-emerald via-emerald-400 to-devops-orange"
      : "from-ai-purple via-violet-400 to-ai-blue",
    badgeBg: isDevOps ? "bg-devops-emerald/10 text-devops-emerald border-devops-emerald/30" : "bg-ai-purple/10 text-ai-purple border-ai-purple/30",
    glowCircle: isDevOps
      ? "from-devops-emerald/20 to-devops-orange/5"
      : "from-ai-purple/20 to-ai-blue/5",
  };

  const handleProjectsScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 py-20 overflow-hidden bg-dark-bg bg-grain bg-grid-pattern">
      {/* Decorative Neon Glowing Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br ${theme.glowCircle} blur-3xl`}
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -25, 0],
            y: [0, 25, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br ${theme.glowCircle} blur-3xl opacity-60`}
        />
      </div>

      {/* Cybernetic Scanline Overlay */}
      <div className="scanline-overlay absolute inset-0 pointer-events-none" />
      <div className={`scanline-line absolute top-0 left-0 w-full animate-scanline ${!isDevOps ? 'scanline-line-ai' : ''}`} />

      {/* Hero Content Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 w-full max-w-5xl text-center flex flex-col items-center"
      >
        {/* Dynamic Badge */}
        <motion.div
          variants={itemVariants}
          className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono tracking-widest uppercase mb-8 ${theme.badgeBg}`}
        >
          {isDevOps ? (
            <>
              <Server className="w-4 h-4 animate-pulse" />
              <span>Dimension Active: DevOps & Cloud</span>
            </>
          ) : (
            <>
              <Cpu className="w-4 h-4 animate-pulse" />
              <span>Dimension Active: GenAI & Cognition</span>
            </>
          )}
        </motion.div>

        {/* Primary Typographic Declaration */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-7xl font-sans font-extrabold tracking-tight text-white mb-6"
        >
          Abhinay Vanjari
          <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            Engineering Systems
          </span>
          <span className={`block mt-2 text-transparent bg-clip-text bg-gradient-to-r ${theme.gradientText}`}>
            at Scale.
          </span>
        </motion.h1>

        {/* Dynamic Background Narrative */}
        <motion.div
          variants={itemVariants}
          className="max-w-3xl text-base sm:text-lg md:text-xl text-gray-400 font-sans font-light leading-relaxed mb-10 h-28 flex items-center justify-center"
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={dimension}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="px-4"
            >
              {isDevOps ? (
                "Orchestrating resilient cloud-native infrastructures. Focused on absolute automation, high availability telemetry, and low-latency continuous integration pipelines. Building robust guardrails for large-scale distributed architectures."
              ) : (
                "Designing production-grade cognitive systems. Architecting retrieval loops, agentic decision frameworks, and vector search strategies that bridge complex LLM orchestration with enterprise-ready infrastructure."
              )}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* Call To Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-16"
        >
          <a
            href="#projects"
            onClick={handleProjectsScroll}
            className={`group relative flex items-center gap-2 px-8 py-4 rounded-xl font-mono text-sm font-semibold tracking-wider text-black bg-white transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-white/5 hover:shadow-white/10`}
          >
            <span>Explore Dimension Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>

          <button
            onClick={onEstablishConnection}
            className={`flex items-center gap-2 px-8 py-4 rounded-xl font-mono text-sm font-semibold tracking-wider border border-white/20 text-white ${theme.accentHoverBg} transition-all duration-300 hover:scale-[1.02] hover:border-white/40`}
          >
            <Link className="w-4 h-4" />
            <span>Establish Connection</span>
          </button>
        </motion.div>

        {/* Retro-Futuristic Terminal Log Panel */}
        <motion.div
          variants={itemVariants}
          className={`w-full max-w-2xl bg-dark-card rounded-xl overflow-hidden border p-4 text-left font-mono text-xs ${theme.glowClass}`}
        >
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex items-center gap-1.5 text-gray-500 text-[10px] uppercase tracking-widest">
              <Terminal className="w-3.5 h-3.5" />
              <span>System Telemetry</span>
            </div>
          </div>

          {/* Terminal Live Feed lines */}
          <div className="space-y-2 min-h-[72px] flex flex-col justify-end text-gray-300">
            <AnimatePresence initial={false}>
              {logs.map((log, index) => (
                <motion.div
                  key={log}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-2"
                >
                  <span className={theme.accentColor}>&gt;</span>
                  <span className={index === logs.length - 1 ? "text-white font-medium" : "text-gray-400"}>
                    {log}
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
