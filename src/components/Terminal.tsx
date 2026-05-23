'use client';

import React, { useState, useEffect, useRef } from 'react';

// Define the interface for the Terminal props
interface TerminalProps {
  dimension?: 'retro' | 'matrix' | 'cyberpunk' | 'creative' | 'classic';
  onTriggerContact?: () => void;
}

// Color schemes matching active props.dimension
const DIMENSION_THEMES = {
  retro: {
    text: 'text-amber-500',
    bg: 'bg-zinc-950',
    border: 'border-zinc-800',
    bezel: 'bg-zinc-900 border-zinc-800 shadow-amber-950/20',
    prompt: 'text-amber-400',
    accent: 'text-amber-300',
    error: 'text-red-500',
    success: 'text-emerald-400',
    glow: 'shadow-[inset_0_0_20px_rgba(245,158,11,0.15),0_0_20px_rgba(245,158,11,0.1)]',
    cursor: 'bg-amber-500',
    scanlineOpacity: 'opacity-[0.12]',
    headerBg: 'bg-zinc-900 border-zinc-800',
    headerText: 'text-amber-600',
  },
  matrix: {
    text: 'text-emerald-500',
    bg: 'bg-black',
    border: 'border-zinc-900',
    bezel: 'bg-zinc-950 border-zinc-900 shadow-emerald-950/20',
    prompt: 'text-emerald-400',
    accent: 'text-emerald-300',
    error: 'text-red-500',
    success: 'text-emerald-300',
    glow: 'shadow-[inset_0_0_20px_rgba(16,185,129,0.15),0_0_20px_rgba(16,185,129,0.1)]',
    cursor: 'bg-emerald-500',
    scanlineOpacity: 'opacity-[0.15]',
    headerBg: 'bg-zinc-950 border-zinc-900',
    headerText: 'text-emerald-600',
  },
  cyberpunk: {
    text: 'text-fuchsia-500',
    bg: 'bg-zinc-950',
    border: 'border-cyan-900',
    bezel: 'bg-zinc-900 border-cyan-950 shadow-cyan-950/20',
    prompt: 'text-cyan-400',
    accent: 'text-yellow-400',
    error: 'text-red-400',
    success: 'text-emerald-400',
    glow: 'shadow-[inset_0_0_20px_rgba(6,182,212,0.15),0_0_20px_rgba(6,182,212,0.1)]',
    cursor: 'bg-cyan-400',
    scanlineOpacity: 'opacity-[0.1]',
    headerBg: 'bg-zinc-900 border-cyan-950',
    headerText: 'text-cyan-500',
  },
  creative: {
    text: 'text-violet-400',
    bg: 'bg-zinc-950',
    border: 'border-pink-900',
    bezel: 'bg-zinc-900 border-pink-950 shadow-pink-950/20',
    prompt: 'text-pink-400',
    accent: 'text-amber-400',
    error: 'text-red-400',
    success: 'text-teal-400',
    glow: 'shadow-[inset_0_0_20px_rgba(236,72,153,0.15),0_0_20px_rgba(236,72,153,0.1)]',
    cursor: 'bg-pink-500',
    scanlineOpacity: 'opacity-[0.12]',
    headerBg: 'bg-zinc-900 border-pink-950',
    headerText: 'text-pink-500',
  },
  classic: {
    text: 'text-zinc-300',
    bg: 'bg-zinc-950',
    border: 'border-zinc-800',
    bezel: 'bg-zinc-900 border-zinc-800 shadow-none',
    prompt: 'text-zinc-100',
    accent: 'text-blue-400',
    error: 'text-red-500',
    success: 'text-emerald-400',
    glow: 'shadow-none',
    cursor: 'bg-zinc-400',
    scanlineOpacity: 'opacity-[0.03]',
    headerBg: 'bg-zinc-900 border-zinc-800',
    headerText: 'text-zinc-400',
  },
};

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'ascii';
}

export default function Terminal({ dimension = 'retro', onTriggerContact }: TerminalProps) {
  const theme = DIMENSION_THEMES[dimension] || DIMENSION_THEMES.retro;
  const [history, setHistory] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [tempInput, setTempInput] = useState('');

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize Terminal with Welcome Screen
  useEffect(() => {
    const welcomeLines: TerminalLine[] = [
      {
        text: `
  ▄████████ ▀█████████▄   ▄█    █▄  ▄█  ███▄▄▄▄      ▄████████  ▄▄▄▄███▄▄▄▄   
  ███    ███   ███    ███ ███    ███ ███ ███▀▀▀██▄   ███    ███ ▄██▀▀███▀▀▀██▄ 
  ███    █▀    ███    ███ ███    ███ ██████   ███   ███    ███ ███   ███   ███ 
 ▄███▄▄▄      ▄███▄▄▄██▀  ███    ███ ██████   ███   ███    ███ ███   ███   ███ 
▀▀███▀▀▀     ▀▀███▀▀▀██▄  ███    ███ ██████   ███ ▀███████████ ███   ███   ███ 
  ███    █▄    ███    ██▄ ███    ███ ██████   ███   ███    ███ ███   ███   ███ 
  ███    ███   ███    ███ ███    ███ ██████   ███   ███    ███ ███   ███   ███ 
  ██████████ ▄█████████▀   ▀██████▀  █▀   █▀   ▀█▀   ███    █▀   ▀█   ███   ▀█▀ 
`,
        type: 'ascii',
      },
      { text: '========================================================================', type: 'output' },
      { text: 'Welcome to Abhinay\'s Interactive System Terminal [v1.2.0]', type: 'success' },
      { text: 'Type "help" to view a list of supported CLI commands.', type: 'output' },
      { text: '========================================================================', type: 'output' },
    ];
    setHistory(welcomeLines);
  }, []);

  // Auto Scroll to Bottom on Output
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  // Focus Input Field on Terminal Click
  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommand = (commandStr: string) => {
    const trimmed = commandStr.trim();
    if (!trimmed) return;

    // Add to input history list
    const newCmdHistory = [...cmdHistory, trimmed];
    setCmdHistory(newCmdHistory);
    setHistoryIndex(-1);
    setTempInput('');

    // Add prompt line to output
    const promptLine: TerminalLine = {
      text: `abhinay@sys-terminal:~$ ${trimmed}`,
      type: 'input',
    };

    let resultLines: TerminalLine[] = [];
    const command = trimmed.toLowerCase();

    switch (command) {
      case 'help':
        resultLines = [
          { text: 'Supported Commands:', type: 'success' },
          { text: '  help              Display this menu of available commands', type: 'output' },
          { text: '  skills            List engineering skills and proficiencies', type: 'output' },
          { text: '  projects          View portfolio projects and code repositories', type: 'output' },
          { text: '  timeline          View professional education and work history', type: 'output' },
          { text: '  contact           Open the message submission contact form modal', type: 'output' },
          { text: '  download-resume   Download the official PDF resume/CV', type: 'output' },
          { text: '  clear             Clear the terminal console history', type: 'output' },
        ];
        break;

      case 'skills':
        resultLines = [
          { text: '=== ENGINEERING SKILLS & PROFICIENCIES ===', type: 'success' },
          { text: 'Languages:', type: 'output' },
          { text: '  TypeScript/JS   [====================] 95%', type: 'output' },
          { text: '  Python          [==================  ] 90%', type: 'output' },
          { text: '  C++             [============        ] 60%', type: 'output' },
          { text: '  Go / SQL        [==========          ] 50%', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Frontend Architecture:', type: 'output' },
          { text: '  React / NextJS  [====================] 95%', type: 'output' },
          { text: '  Tailwind CSS    [====================] 98%', type: 'output' },
          { text: '  Framer Motion   [==================  ] 90%', type: 'output' },
          { text: '', type: 'output' },
          { text: 'Backend & Cloud Integrations:', type: 'output' },
          { text: '  Node.js / Express [==================  ] 90%', type: 'output' },
          { text: '  FastAPI / Python [==============      ] 70%', type: 'output' },
          { text: '  Docker / Git     [=============       ] 65%', type: 'output' },
          { text: '  AWS Services     [============        ] 60%', type: 'output' },
        ];
        break;

      case 'projects':
        resultLines = [
          { text: '=== FEATURED PROJECTS ===', type: 'success' },
          { text: '1. NeuralViz (AI Architecture Visualizer)', type: 'output' },
          { text: '   - Description: Interactive visualizer for neural network layers and weights.', type: 'output' },
          { text: '   - Stack: React, D3.js, Tailwind, TensorFlow.js.', type: 'output' },
          { text: '   - Link: https://github.com/abhinay/neuralviz', type: 'output' },
          { text: '', type: 'output' },
          { text: '2. AlgoArena (Multiplayer Algorithmic Battleground)', type: 'output' },
          { text: '   - Description: Real-time multiplayer competitive coding platform.', type: 'output' },
          { text: '   - Stack: Next.js, WebSockets, Go, Redis, Docker.', type: 'output' },
          { text: '   - Link: https://github.com/abhinay/algoarena', type: 'output' },
          { text: '', type: 'output' },
          { text: '3. RetroKernel (Web Operating System Environment)', type: 'output' },
          { text: '   - Description: Web-based simulated operating system and shell console.', type: 'output' },
          { text: '   - Stack: TypeScript, React, Tailwind, WebAssembly.', type: 'output' },
          { text: '   - Link: https://github.com/abhinay/retrokernel', type: 'output' },
        ];
        break;

      case 'timeline':
        resultLines = [
          { text: '=== PROFESSIONAL CHRONOLOGY ===', type: 'success' },
          { text: '[2024 - Present] Senior Software Engineer @ DevSystems', type: 'output' },
          { text: '  - Architecting high-performance web applications and automated microservice pipelines.', type: 'output' },
          { text: '  - Tech Stack: React, Next.js, TypeScript, Go, AWS, Docker.', type: 'output' },
          { text: '', type: 'output' },
          { text: '[2022 - 2024] Software Developer @ TechStudio', type: 'output' },
          { text: '  - Optimized database schemas and queries, increasing throughput by 40%. Built and maintained interactive dashboards.', type: 'output' },
          { text: '  - Tech Stack: Node.js, Express, PostgreSQL, React, Tailwind CSS.', type: 'output' },
          { text: '', type: 'output' },
          { text: '[2018 - 2022] B.Tech in Computer Science & Engineering', type: 'output' },
          { text: '  - Focused on Data Structures, Analysis of Algorithms, Database Systems, and Compiler Design.', type: 'output' },
          { text: '  - Achieved Top 1% ranking on multiple global competitive programming platforms.', type: 'output' },
        ];
        break;

      case 'contact':
        if (onTriggerContact) {
          onTriggerContact();
          resultLines = [
            { text: 'Launching Contact Modal...', type: 'success' },
            { text: 'Overlay contact submission form is now open. Please complete the form fields.', type: 'output' },
          ];
        } else {
          resultLines = [
            { text: 'Contact Information:', type: 'success' },
            { text: '  Email: abhinay@developer.io', type: 'output' },
            { text: '  GitHub: github.com/abhinay', type: 'output' },
            { text: '  LinkedIn: linkedin.com/in/abhinay', type: 'output' },
            { text: 'Note: System contact modal triggers were not configured on this context.', type: 'error' },
          ];
        }
        break;

      case 'download-resume':
        resultLines = [
          { text: 'Preparing resume download...', type: 'success' },
          { text: 'Connecting to host filesystems...', type: 'output' },
          { text: 'Initiating download for "Abhinay_Resume.pdf"...', type: 'output' },
        ];
        // Simulate real resume download trigger
        setTimeout(() => {
          try {
            const link = document.createElement('a');
            link.href = '/resume.pdf';
            link.setAttribute('download', 'Abhinay_Resume.pdf');
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } catch (e) {
            console.error('Download trigger error:', e);
          }
        }, 800);
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        resultLines = [
          { text: `Command not found: "${trimmed}".`, type: 'error' },
          { text: 'Type "help" to list all available system operations.', type: 'output' },
        ];
        break;
    }

    setHistory((prev) => [...prev, promptLine, ...resultLines]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;

      const newIndex = historyIndex === -1 ? cmdHistory.length - 1 : Math.max(0, historyIndex - 1);
      if (historyIndex === -1) {
        setTempInput(input);
      }
      setHistoryIndex(newIndex);
      setInput(cmdHistory[newIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex === -1) return;

      const newIndex = historyIndex + 1;
      if (newIndex >= cmdHistory.length) {
        setHistoryIndex(-1);
        setInput(tempInput);
        setTempInput('');
      } else {
        setHistoryIndex(newIndex);
        setInput(cmdHistory[newIndex]);
      }
    }
  };

  return (
    <div
      onClick={focusInput}
      className={`w-full max-w-4xl mx-auto rounded-xl p-4 border font-mono select-none cursor-text transition-all duration-300 ${theme.bezel} ${theme.glow}`}
    >
      {/* React 19 / 18 friendly style embedding */}
      <style>{`
        @keyframes terminal-flicker {
          0% { opacity: 0.98; }
          50% { opacity: 1; }
          100% { opacity: 0.99; }
        }
        @keyframes terminal-blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .retro-scanline {
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%,
            rgba(0, 0, 0, 0.25) 50%
          ), linear-gradient(
            90deg,
            rgba(255, 0, 0, 0.05),
            rgba(0, 255, 0, 0.02),
            rgba(0, 0, 255, 0.05)
          );
          background-size: 100% 4px, 6px 100%;
        }
        .terminal-glow-text {
          text-shadow: 0 0 4px currentColor;
        }
      `}</style>

      {/* Terminal Title Bar */}
      <div className={`flex items-center justify-between border-b pb-2 mb-3 ${theme.headerBg}`}>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <div className={`text-xs font-semibold tracking-wider ${theme.headerText} terminal-glow-text`}>
          SYSTEM CONSOLE : {dimension.toUpperCase()}
        </div>
        <div className="text-xs text-zinc-600">tty1</div>
      </div>

      {/* CRT Monitor Screen */}
      <div
        className={`relative overflow-hidden rounded-lg p-4 min-h-[380px] max-h-[500px] overflow-y-auto border transition-colors duration-300 ${theme.bg} ${theme.border} terminal-flicker`}
        style={{ animation: 'terminal-flicker 0.2s infinite' }}
      >
        {/* CRT Scanline Overlay */}
        <div className={`absolute inset-0 pointer-events-none retro-scanline ${theme.scanlineOpacity} z-10`} />

        {/* Content History */}
        <div className="relative z-0 space-y-1.5 pb-6">
          {history.map((line, idx) => {
            if (line.type === 'ascii') {
              return (
                <pre
                  key={idx}
                  className={`text-[8px] sm:text-xs leading-none whitespace-pre overflow-x-auto ${theme.text} terminal-glow-text font-bold mb-4`}
                >
                  {line.text}
                </pre>
              );
            }
            if (line.type === 'input') {
              return (
                <div key={idx} className="flex items-start">
                  <span className={`${theme.prompt} font-bold mr-2 terminal-glow-text`}>
                    abhinay@sys-terminal:~$
                  </span>
                  <span className="text-zinc-200 break-all">{line.text.replace('abhinay@sys-terminal:~$ ', '')}</span>
                </div>
              );
            }

            let textClass = theme.text;
            if (line.type === 'error') textClass = theme.error;
            if (line.type === 'success') textClass = theme.success;

            return (
              <div
                key={idx}
                className={`${textClass} whitespace-pre-wrap break-words leading-relaxed terminal-glow-text`}
              >
                {line.text}
              </div>
            );
          })}
          <div ref={terminalEndRef} />
        </div>

        {/* Current Prompt Input */}
        <div className="absolute bottom-2 left-4 right-4 flex items-center bg-transparent z-20">
          <span className={`${theme.prompt} font-bold mr-2 terminal-glow-text shrink-0`}>
            abhinay@sys-terminal:~$
          </span>
          <div className="relative flex-1 flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`w-full bg-transparent border-none outline-none font-mono text-zinc-100 ${theme.text} caret-transparent select-text`}
              autoFocus
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            {/* Custom blinking block cursor */}
            <div
              className={`absolute top-0 bottom-0 w-2 h-4.5 my-auto pointer-events-none rounded-[1px] ${theme.cursor}`}
              style={{
                left: `${input.length * 9.6}px`, // approximate monospace character width in pixels
                animation: 'terminal-blink 1s infinite',
                maxWidth: '100%',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
