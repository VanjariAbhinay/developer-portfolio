'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Reset form states on modal close
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setName('');
        setEmail('');
        setMessage('');
        setStatus('idle');
        setErrorMessage('');
      }, 300); // Wait for transition out
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validation
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please fill in all input fields.');
      setStatus('error');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Simulate mock API submission
    setTimeout(() => {
      // Mock successful transmission
      setStatus('success');
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-lg overflow-hidden bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl z-10"
          >
            {/* Retro Bezel Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800 bg-zinc-950">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-sm font-semibold tracking-wider text-zinc-300 font-mono">
                  TRANSMIT_SECURE_PACKET.EXE
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-zinc-300 transition-colors text-xl font-bold font-mono outline-none"
              >
                &times;
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {status === 'success' ? (
                /* Success State Screen */
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-8 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border-2 border-emerald-500 flex items-center justify-center text-emerald-400 mb-5 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2 font-mono">
                    TRANSMISSION SUCCESSFUL
                  </h4>
                  <p className="text-sm text-zinc-400 max-w-xs mb-8 leading-relaxed">
                    Packet payload dispatched. Your message has been routed to Abhinay's console terminal.
                  </p>
                  <button
                    onClick={onClose}
                    className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-mono text-sm font-semibold shadow-[0_0_15px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all"
                  >
                    DISMISS CONSOLE
                  </button>
                </motion.div>
              ) : (
                /* Default Form State Screen */
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold font-mono mb-1.5">
                      Name / Identification
                    </label>
                    <input
                      type="text"
                      disabled={status === 'submitting'}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Admiral Hopper"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-100 text-sm placeholder-zinc-700 focus:outline-none focus:border-zinc-700 transition-colors disabled:opacity-50"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold font-mono mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      disabled={status === 'submitting'}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. grace@navy.mil"
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-100 text-sm placeholder-zinc-700 focus:outline-none focus:border-zinc-700 transition-colors disabled:opacity-50"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-500 font-semibold font-mono mb-1.5">
                      Secure Message Body
                    </label>
                    <textarea
                      rows={4}
                      disabled={status === 'submitting'}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message payload..."
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg py-2.5 px-4 text-zinc-100 text-sm placeholder-zinc-700 focus:outline-none focus:border-zinc-700 transition-colors resize-none disabled:opacity-50"
                      required
                    />
                  </div>

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-500 font-mono flex items-center space-x-1"
                    >
                      <span>⚠</span>
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="relative w-full overflow-hidden py-3 px-4 bg-zinc-100 hover:bg-white text-zinc-950 rounded-lg font-mono text-sm font-semibold transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
                    >
                      {status === 'submitting' ? (
                        <div className="flex items-center space-x-2">
                          {/* Modern Loading Ring */}
                          <svg
                            className="animate-spin h-4 w-4 text-zinc-950"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          <span>DISPATCHING PACKETS...</span>
                        </div>
                      ) : (
                        <span>TRANSMIT MESSAGE</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
