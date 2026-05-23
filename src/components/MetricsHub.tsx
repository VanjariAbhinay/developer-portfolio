'use client';

import React from 'react';

interface MetricCardProps {
  title: string;
  badge: React.ReactNode;
  colorClass: string;
  glowColor: string;
  stats: { label: string; value: string | number; color?: string }[];
  profileUrl?: string;
  description?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  badge,
  colorClass,
  glowColor,
  stats,
  profileUrl,
  description,
}) => {
  return (
    <div
      className={`group relative overflow-hidden bg-zinc-950 border border-zinc-800 rounded-xl p-5 hover:border-zinc-700 transition-all duration-300 hover:shadow-[0_0_25px_${glowColor}]`}
    >
      {/* Background radial glow */}
      <div
        className="absolute -right-20 -top-20 w-40 h-40 rounded-full blur-3xl opacity-10 transition-opacity duration-300 group-hover:opacity-20 pointer-events-none"
        style={{ backgroundColor: glowColor.replace('0.2', '1').replace('0.1', '1') }}
      />

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-zinc-100 group-hover:text-white transition-colors">
          {title}
        </h3>
        <div className="shrink-0">{badge}</div>
      </div>

      {description && (
        <p className="text-xs text-zinc-400 mb-4 line-clamp-2 leading-relaxed">
          {description}
        </p>
      )}

      {/* Grid of stats */}
      <div className="grid grid-cols-2 gap-4 mt-2">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1">
              {stat.label}
            </span>
            <span
              className={`text-2xl font-extrabold tracking-tight transition-all duration-300 ${
                stat.color || colorClass
              }`}
              style={{
                textShadow: `0 0 10px ${glowColor.replace('0.15', '0.4').replace('0.1', '0.3')}`,
              }}
            >
              {stat.value}
            </span>
          </div>
        ))}
      </div>

      {profileUrl && (
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 block text-center text-xs font-semibold py-2 px-4 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all"
        >
          View Profile &rarr;
        </a>
      )}
    </div>
  );
};

export default function MetricsHub() {
  return (
    <div className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-500">
            COMPETITIVE METRICS HUB
          </span>
        </h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-zinc-400">
          Real-time and simulated engineering profile activity metrics, verified certifications, and algorithmic problem-solving standings.
        </p>
      </div>

      {/* Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* GitHub */}
        <MetricCard
          title="GitHub Profile"
          glowColor="rgba(16,185,129,0.15)"
          colorClass="text-emerald-400"
          description="Open source repositories, core architectures, and global activity."
          profileUrl="https://github.com"
          badge={
            <svg className="w-8 h-8 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
            </svg>
          }
          stats={[
            { label: 'Contributions', value: '1,540+' },
            { label: 'Repositories', value: '48' },
            { label: 'Stars Earned', value: '312' },
            { label: 'Followers', value: '92' },
          ]}
        />

        {/* LeetCode */}
        <MetricCard
          title="LeetCode"
          glowColor="rgba(245,158,11,0.15)"
          colorClass="text-amber-500"
          description="Algorithmic problem solving across data structures and dynamic programming."
          profileUrl="https://leetcode.com"
          badge={
            <svg className="w-8 h-8 text-amber-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M16.102 17.93l-2.69 2.607c-.466.451-1.111.696-1.744.696a2.285 2.285 0 0 1-1.711-.754l-5.908-6.033a2.402 2.402 0 0 1-.61-1.62c0-.613.25-1.216.705-1.657l8.895-8.613a2.28 2.28 0 0 1 1.637-.68c.62 0 1.216.242 1.652.685l1.398 1.366c.248.243.376.563.376.899 0 .322-.12.65-.376.898L9.932 10.963a1.56 1.56 0 0 0-.475 1.119c0 .432.17.843.475 1.15l5.34 5.255a1.27 1.27 0 0 0 1.83 0l1.4-1.354c.25-.24.377-.564.377-.9 0-.323-.12-.651-.377-.899l-2.08-2.054a1.261 1.261 0 0 0-1.834 0 1.276 1.276 0 0 0 0 1.817l.748.737zM23 12c0-1.24-.265-2.42-.74-3.5a1.21 1.21 0 0 0-1.12-.76c-.46 0-.87.26-.98.71-.4 1.11-.62 2.29-.62 3.55 0 1.21.22 2.37.6 3.47.12.45.52.73.98.73.49 0 .94-.3 1.1-.78.49-1.08.78-2.27.78-3.48z" />
            </svg>
          }
          stats={[
            { label: 'Solved Problems', value: '412 / 3100' },
            { label: 'Max Rating', value: '1,942' },
            { label: 'Global Ranking', value: 'Top 1.5%' },
            { label: 'Easy/Med/Hard', value: '122/230/60', color: 'text-zinc-300 text-lg mt-1 font-bold' },
          ]}
        />

        {/* Codeforces */}
        <MetricCard
          title="Codeforces"
          glowColor="rgba(59,130,246,0.15)"
          colorClass="text-blue-400"
          description="High-pressure competitive algorithmic programming contests."
          profileUrl="https://codeforces.com"
          badge={
            <svg className="w-8 h-8 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.5 7.5a1.5 1.5 0 011.5 1.5v11a1.5 1.5 0 01-3 0V9A1.5 1.5 0 014.5 7.5zM12 3a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 01-3 0V4.5A1.5 1.5 0 0112 3zM19.5 10.5a1.5 1.5 0 011.5 1.5v8a1.5 1.5 0 01-3 0v-8a1.5 1.5 0 011.5-1.5z" />
            </svg>
          }
          stats={[
            { label: 'Rank', value: 'Specialist', color: 'text-cyan-400' },
            { label: 'Max Rating', value: '1612' },
            { label: 'Solved Problems', value: '380+' },
            { label: 'Active Contests', value: '24' },
          ]}
        />

        {/* CodeChef */}
        <MetricCard
          title="CodeChef"
          glowColor="rgba(239,68,68,0.1)"
          colorClass="text-red-400"
          description="Competitive programming platform hosts monthly challenges."
          profileUrl="https://codechef.com"
          badge={
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.32 11.32l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
            </svg>
          }
          stats={[
            { label: 'Stars Rating', value: '4 Star ★★★★', color: 'text-purple-400' },
            { label: 'Max Rating', value: '1845' },
            { label: 'Global Rank', value: '3,842' },
            { label: 'Solved Problems', value: '180+' },
          ]}
        />

        {/* AtCoder */}
        <MetricCard
          title="AtCoder"
          glowColor="rgba(139,92,246,0.1)"
          colorClass="text-violet-400"
          description="Japan's premier competitive algorithm testing environment."
          profileUrl="https://atcoder.jp"
          badge={
            <div className="w-8 h-8 rounded-full border border-violet-400 flex items-center justify-center font-black text-xs text-violet-400">
              AC
            </div>
          }
          stats={[
            { label: 'Rank Color', value: 'Green', color: 'text-emerald-400' },
            { label: 'Rating Score', value: '1154' },
            { label: 'Contests Played', value: '15' },
            { label: 'Solved Problems', value: '94' },
          ]}
        />

        {/* Kaggle */}
        <MetricCard
          title="Kaggle Profile"
          glowColor="rgba(6,182,212,0.15)"
          colorClass="text-cyan-400"
          description="Machine learning pipelines, predictive modeling, notebooks."
          profileUrl="https://kaggle.com"
          badge={
            <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18.825 2.25c-.217 0-.412.1-.53.25L10.3 12.825 7.15 9.075c-.12-.138-.303-.225-.512-.225H2.5c-.412 0-.687.425-.512.788l5.85 7.375-6.262 7.763c-.2.25-.025.65.3.65h4.125c.212 0 .4-.1.525-.25l7.988-10.225 3.787 4.887c.113.138.3.225.5.225h4.125c.413 0 .688-.425.513-.787L17.15 12.45l6.575-8.4c.2-.25.025-.65-.3-.65h-4.6z" />
            </svg>
          }
          stats={[
            { label: 'Competitions Tier', value: 'Contributor' },
            { label: 'Notebooks Tier', value: 'Expert', color: 'text-amber-400' },
            { label: 'Datasets Tier', value: 'Expert', color: 'text-amber-400' },
            { label: 'ML Competitions', value: 'Top 8.2%' },
          ]}
        />

        {/* Credly Credentials */}
        <MetricCard
          title="Credly Certifications"
          glowColor="rgba(236,72,153,0.15)"
          colorClass="text-pink-400"
          description="Verified badges representing cloud architectures & security configurations."
          profileUrl="https://credly.com"
          badge={
            <svg className="w-8 h-8 text-pink-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          }
          stats={[
            { label: 'Verified Badges', value: '12' },
            { label: 'Cloud Solutions', value: 'AWS Certified', color: 'text-zinc-200' },
            { label: 'Kubernetes Certs', value: 'CKAD / CKA', color: 'text-zinc-200' },
            { label: 'Active Status', value: '100% Valid' },
          ]}
        />

        {/* LinkedIn Connection */}
        <MetricCard
          title="LinkedIn Network"
          glowColor="rgba(14,165,233,0.15)"
          colorClass="text-sky-400"
          description="Professional business connections and academic networking."
          profileUrl="https://linkedin.com"
          badge={
            <svg className="w-8 h-8 text-sky-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.23 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0zM7.12 20.45H3.56V9h3.56v11.45zM5.34 7.43c-1.14 0-2.06-.92-2.06-2.06 0-1.14.92-2.06 2.06-2.06 1.14 0 2.06.92 2.06 2.06 0 1.14-.92 2.06-2.06 2.06zm15.11 13.02h-3.56v-5.6c0-1.34-.03-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95v5.7h-3.56V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29z" />
            </svg>
          }
          stats={[
            { label: 'Connections', value: '500+' },
            { label: 'Skill Endorsements', value: '46' },
            { label: 'Profile Views', value: '310+ /mo' },
            { label: 'Interaction Rate', value: '+18.4%' },
          ]}
        />

        {/* Mock Summary Panel */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between hover:border-zinc-700 transition-all duration-300">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-950 text-emerald-300 border border-emerald-800/50 mb-3">
              ● ALGORITHMIC RATING OVERVIEW
            </span>
            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
              Consolidated programming score indexes across major algorithmic training platforms. Overall solving percentage exceeds the 95th percentile globally.
            </p>
          </div>
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-2">
              <span className="text-zinc-500 font-semibold">LEETCODE PERCENTILE</span>
              <span className="text-emerald-400 font-extrabold">Top 1.5%</span>
            </div>
            <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-2">
              <span className="text-zinc-500 font-semibold">CODEFORCES MAX RATING</span>
              <span className="text-blue-400 font-extrabold">1612 (Specialist)</span>
            </div>
            <div className="flex items-center justify-between text-xs border-b border-zinc-900 pb-2">
              <span className="text-zinc-500 font-semibold">CODECHEF RATING</span>
              <span className="text-red-400 font-extrabold">1842 (4 Star)</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-zinc-500 font-semibold">TOTAL SOLVED ALGORITHMS</span>
              <span className="text-indigo-400 font-extrabold">1,066+ Problems</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
