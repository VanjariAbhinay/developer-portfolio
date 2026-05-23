"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cloud, Server, Shield, Brain, Code, CheckCircle2 } from "lucide-react";

interface SkillMatrixProps {
  dimension: "devops" | "ai";
}

interface SkillGroup {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: string[];
}

export default function SkillMatrix({ dimension }: SkillMatrixProps) {
  const groups: SkillGroup[] = [
    {
      id: "cloud",
      title: "Cloud Platforms",
      description: "Designing, provisioning, and scaling high-availability cloud architecture",
      icon: Cloud,
      skills: [
        "AWS (EC2, S3, RDS, Lambda, VPC)",
        "Google Cloud Platform (GCP)",
        "Terraform (Infrastructure as Code)",
        "IAM Roles & Security Policies",
        "CloudWatch & CloudTrail Monitoring",
      ],
    },
    {
      id: "devops",
      title: "DevOps & Containers",
      description: "Automating application delivery pipelines and managing container orchestration",
      icon: Server,
      skills: [
        "Docker & Docker Compose",
        "Kubernetes (K8s) Orchestration",
        "GitHub Actions & GitLab CI/CD",
        "NGINX Reverse Proxy & Load Balancing",
        "Linux System Hardening & Bash Scripting",
      ],
    },
    {
      id: "security",
      title: "Security & Networking",
      description: "Configuring robust perimeter security and private communication channels",
      icon: Shield,
      skills: [
        "Isolated VPC & Subnet Routing",
        "Security Groups, NACLs & WAF",
        "SSL/TLS Certbot & Cert Management",
        "Secrets Management (Vault, AWS Secrets Manager)",
        "SSH Key & Port Access Hardening",
      ],
    },
    {
      id: "ai",
      title: "AI & Intelligent Layer",
      description: "Engineering advanced document context ingestion and prompt pipelines",
      icon: Brain,
      skills: [
        "Large Language Models (GPT, Claude, Llama)",
        "LangChain & LlamaIndex Frameworks",
        "Vector Databases (Pinecone, Chroma, Milvus)",
        "Retrieval-Augmented Generation (RAG)",
        "System Prompts & Context Compression",
        "MLflow Model Versioning & Monitoring",
      ],
    },
    {
      id: "foundations",
      title: "Core Development Foundations",
      description: "Writing highly performant and typed application logic and APIs",
      icon: Code,
      skills: [
        "TypeScript & JavaScript (ES6+)",
        "Node.js & Express / NestJS",
        "Python (FastAPI, Flask, Pytest)",
        "React & Next.js (App Router)",
        "Git & Semantic Version Control",
      ],
    },
  ];

  // Reorder groups based on active dimension
  const orderedGroups = React.useMemo(() => {
    if (dimension === "devops") {
      // Put Cloud, DevOps, and Security first
      const first = groups.filter((g) => ["cloud", "devops", "security"].includes(g.id));
      const rest = groups.filter((g) => !["cloud", "devops", "security"].includes(g.id));
      return [...first, ...rest];
    } else {
      // Put AI first
      const first = groups.filter((g) => g.id === "ai");
      const rest = groups.filter((g) => g.id !== "ai");
      return [...first, ...rest];
    }
  }, [dimension]);

  // Determine glow style for a specific group card based on the active dimension
  const getGlowStyles = (groupId: string) => {
    if (dimension === "devops") {
      if (groupId === "cloud" || groupId === "devops") {
        return "border-emerald-500/40 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/10 shadow-[0_0_20px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/20";
      }
      if (groupId === "security") {
        return "border-amber-500/40 dark:border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/10 shadow-[0_0_20px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/20";
      }
    } else if (dimension === "ai") {
      if (groupId === "ai") {
        return "border-indigo-500/40 dark:border-indigo-500/30 bg-indigo-50/50 dark:bg-indigo-950/10 shadow-[0_0_20px_rgba(99,102,241,0.2)] ring-1 ring-indigo-500/20";
      }
    }
    return "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700";
  };

  return (
    <div className="w-full">
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Technical Skill Matrix
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            A comprehensive mapping of my engineering competencies, highlighted by the active dimension.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Glow Legend:</span>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-500/20">
              Cloud / DevOps
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 font-medium text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-500/20">
              Security
            </span>
            <span className="inline-flex items-center gap-1 rounded bg-indigo-50 px-2 py-0.5 font-medium text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-500/20">
              AI / MLOps
            </span>
          </div>
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {orderedGroups.map((group) => {
          const Icon = group.icon;
          const glowClass = getGlowStyles(group.id);
          const isHighlighted =
            (dimension === "devops" && ["cloud", "devops", "security"].includes(group.id)) ||
            (dimension === "ai" && group.id === "ai");

          return (
            <motion.div
              layout
              key={group.id}
              className={`flex flex-col rounded-2xl border p-6 transition-all duration-300 ${glowClass}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    isHighlighted
                      ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                      : "bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-zinc-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>
                {isHighlighted && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75 text-zinc-500 dark:text-zinc-400" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-current text-zinc-600 dark:text-zinc-300" />
                  </span>
                )}
              </div>

              <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-4 flex-grow">
                {group.description}
              </p>

              <div className="border-t border-zinc-100 dark:border-zinc-900/50 pt-4">
                <ul className="space-y-2">
                  {group.skills.map((skill, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-zinc-600 dark:text-zinc-300">
                      <CheckCircle2 className={`h-4 w-4 mt-0.5 shrink-0 ${
                        isHighlighted
                          ? group.id === "security"
                            ? "text-amber-500"
                            : group.id === "ai"
                              ? "text-indigo-500"
                              : "text-emerald-500"
                          : "text-zinc-400 dark:text-zinc-600"
                      }`} />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
