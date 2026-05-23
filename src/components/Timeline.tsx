"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Trophy, Award, Calendar, Tag, ArrowUpRight } from "lucide-react";

interface TimelineItem {
  id: string;
  type: "academic" | "hackathon" | "certification";
  title: string;
  institution: string;
  period: string;
  description: string;
  tags: string[];
  link?: string;
}

interface TimelineProps {
  dimension: "devops" | "ai";
}

const timelineData: TimelineItem[] = [
  {
    id: "acad-bits",
    type: "academic",
    title: "B.Sc. in Computer Science",
    institution: "BITS Pilani",
    period: "2024 - 2027",
    description: "Rigorous academic program focusing on algorithms, database management, computer systems engineering, and network architecture. Building strong foundational computer science skills.",
    tags: ["Data Structures", "DBMS", "Computer Networks", "Software Engineering"],
  },
  {
    id: "acad-niat",
    type: "academic",
    title: "Integrated Academics & Industry Training (CS)",
    institution: "NxtWave NIAT",
    period: "2024 - 2028",
    description: "Practical engineering curriculum integrated with production-ready full-stack architectures, systems design, and advanced cloud-native technologies.",
    tags: ["Full-Stack", "System Design", "Backend Systems", "APIs"],
  },
  {
    id: "cert-cka",
    type: "certification",
    title: "Certified Kubernetes Administrator (CKA)",
    institution: "The Linux Foundation",
    period: "2025",
    description: "Validated hands-on expertise in setting up, configuring, and managing enterprise-grade Kubernetes clusters, workloads, networking, and security policies.",
    tags: ["Kubernetes", "DevOps", "Container Orchestration", "Cloud Native"],
    link: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/",
  },
  {
    id: "hack-genai",
    type: "hackathon",
    title: "Winner - Autonomous Agent Hackathon",
    institution: "GenAI Builders Guild",
    period: "2025",
    description: "Designed and engineered an automated multi-agent framework utilizing LangGraph and vector search pipelines to resolve real-time log analysis and server failover workflows.",
    tags: ["Autonomous Agents", "LangGraph", "Vector DBs", "FastAPI"],
  },
  {
    id: "cert-aws",
    type: "certification",
    title: "AWS Certified Solutions Architect - Associate",
    institution: "Amazon Web Services",
    period: "2025",
    description: "Professional certification demonstrating design capabilities for cost-optimized, highly available, secure, and fault-tolerant cloud systems on AWS.",
    tags: ["AWS Cloud", "IAM Security", "Serverless Architecture", "EC2/S3"],
    link: "https://aws.amazon.com/certification/certified-solutions-architect-associate/",
  },
  {
    id: "hack-cloud",
    type: "hackathon",
    title: "Top 3 - Cloud Native Hackathon",
    institution: "CNCF Local Chapter",
    period: "2024",
    description: "Built a serverless edge-telemetry ingestion engine using WebAssembly and Kubernetes KEDA autoscaling to process thousands of events per second.",
    tags: ["Kubernetes KEDA", "WebAssembly", "Prometheus", "Edge Computing"],
  },
];

export default function Timeline({ dimension }: TimelineProps) {
  const [filter, setFilter] = useState<"all" | "academic" | "hackathon" | "certification">("all");
  const isDevOps = dimension === "devops";

  // Filter items
  const filteredItems = timelineData.filter((item) => {
    if (filter === "all") return true;
    return item.type === filter;
  });

  // Theme settings
  const theme = {
    lineBg: isDevOps ? "bg-devops-emerald/40" : "bg-ai-purple/40",
    glowLine: isDevOps ? "shadow-[0_0_10px_rgba(16,185,129,0.5)] bg-devops-emerald" : "shadow-[0_0_10px_rgba(167,139,250,0.5)] bg-ai-purple",
    glowCardHover: isDevOps ? "glow-devops-hover hover:border-devops-emerald/40" : "glow-ai-hover hover:border-ai-purple/40",
    badgeActive: isDevOps ? "bg-devops-emerald/10 text-devops-emerald border-devops-emerald/30" : "bg-ai-purple/10 text-ai-purple border-ai-purple/30",
    textHighlight: isDevOps ? "text-devops-emerald" : "text-ai-purple",
    tagBg: isDevOps ? "bg-devops-emerald/5 text-emerald-300 border-devops-emerald/10" : "bg-ai-purple/5 text-purple-300 border-ai-purple/10",
  };

  const getIcon = (type: TimelineItem["type"]) => {
    switch (type) {
      case "academic":
        return <GraduationCap className="w-5 h-5" />;
      case "hackathon":
        return <Trophy className="w-5 h-5" />;
      case "certification":
        return <Award className="w-5 h-5" />;
    }
  };

  // Animation variants
  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    show: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring" as const,
        stiffness: 80,
        damping: 12,
      },
    },
  };

  return (
    <section id="timeline" className="relative px-6 py-24 bg-dark-bg bg-grain overflow-hidden">
      {/* Decorative radial gradients */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-white/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-sans font-bold tracking-tight text-white mb-4">
            System Milestone Ledger
          </h2>
          <p className="max-w-xl mx-auto text-sm sm:text-base text-gray-400 font-sans font-light">
            A chronological trace of academic foundations, hackathons won, and cloud/AI certifications achieved.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-16 border border-white/5 bg-dark-card/30 p-2 rounded-2xl max-w-lg mx-auto backdrop-blur-md">
          {(["all", "academic", "hackathon", "certification"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-medium uppercase tracking-wider transition-all duration-300 ${
                filter === type
                  ? theme.badgeActive + " border border-solid"
                  : "text-gray-400 border border-transparent hover:text-white"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Timeline Line & Items */}
        <div className="relative pl-8 sm:pl-10">
          {/* Vertical Track Line */}
          <div className={`absolute top-2 bottom-2 left-[15px] sm:left-[19px] w-[2px] ${theme.lineBg} rounded-full`} />

          {/* Animated items list */}
          <motion.div
            variants={listVariants}
            initial="hidden"
            animate="show"
            className="space-y-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  variants={itemVariants}
                  exit={{ opacity: 0, x: 30 }}
                  className="relative group"
                >
                  {/* Outer Timeline Dot */}
                  <div
                    className={`absolute -left-[33px] sm:-left-[37px] top-6 w-8 h-8 rounded-full border border-solid border-white/10 flex items-center justify-center bg-dark-bg transition-all duration-300 group-hover:scale-110 z-20 ${
                      theme.textHighlight
                    } ${isDevOps ? "group-hover:border-devops-emerald/30 group-hover:shadow-[0_0_10px_rgba(16,185,129,0.3)]" : "group-hover:border-ai-purple/30 group-hover:shadow-[0_0_10px_rgba(167,139,250,0.3)]"}`}
                  >
                    {getIcon(item.type)}
                  </div>

                  {/* Connecting Horizontal Sub-Line */}
                  <div className={`absolute -left-[9px] top-10 w-[9px] h-[1px] bg-white/10 group-hover:bg-white/30`} />

                  {/* Main Event Card */}
                  <div
                    className={`bg-dark-card rounded-2xl border border-white/5 p-6 sm:p-8 backdrop-blur-md ${theme.glowCardHover} transition-all duration-300`}
                  >
                    {/* Card Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                      <div>
                        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-gray-500">
                          <span>{item.type}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {item.period}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-sans font-bold text-white mt-1.5">
                          {item.title}
                        </h3>
                      </div>
                      <div className="text-sm font-sans font-medium text-gray-400 italic">
                        {item.institution}
                      </div>
                    </div>

                    {/* Card Description */}
                    <p className="text-sm sm:text-base text-gray-400 font-sans font-light leading-relaxed mb-6">
                      {item.description}
                    </p>

                    {/* Tags & Action Link */}
                    <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5">
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-mono border ${theme.tagBg}`}
                          >
                            <Tag className="w-3 h-3 opacity-60" />
                            {tag}
                          </span>
                        ))}
                      </div>

                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-mono font-semibold tracking-wider uppercase ${theme.textHighlight} hover:underline`}
                        >
                          <span>Credential</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
