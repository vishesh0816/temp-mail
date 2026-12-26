import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Copy, Mail, RefreshCw } from 'lucide-react';
import {
  DOMAINS,
  InboxMessage,
  TempMailDomain,
  createSampleIncomingMessage,
} from '../data/content';
import { EASE_OUT_EXPO } from './MotionPrimitives';
import { ToastTone } from './Toast';
import { cn } from '../utils/cn';

const INITIAL_SECONDS = 15 * 60;
const MAX_SECONDS = 60 * 60;

interface HeroProps {
  alias: string;
  domain: TempMailDomain;
  onAliasChange: (alias: string) => void;
  onDomainChange: (domain: TempMailDomain) => void;
  onRegenerate: () => string;
  focusSignal: number;
  onNotify: (text: string, tone?: ToastTone) => void;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const Hero: React.FC<HeroProps> = ({
  alias,
  domain,
  onAliasChange,
  onDomainChange,
  onRegenerate,
  focusSignal,
  onNotify,
}) => {
  const fullAddress = `${alias}@${domain}`;
  const [copied, setCopied] = useState(false);
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);
  const [spinCount, setSpinCount] = useState(0);
  const [editing, setEditing] = useState(false);
  const [draftAlias, setDraftAlias] = useState(alias);
  const [draftDomain, setDraftDomain] = useState<TempMailDomain>(domain);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [messages, setMessages] = useState<InboxMessage[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [sendingSample, setSendingSample] = useState(false);
  const [sampleStep, setSampleStep] = useState(0);
  const [highlightPulse, setHighlightPulse] = useState(false);

  const prevAddressRef = useRef(fullAddress);
  const prevSignalRef = useRef(focusSignal);

  useEffect(() => {
    setDraftAlias(alias);
    setDraftDomain(domain);
    if (prevAddressRef.current !== fullAddress) {
      prevAddressRef.current = fullAddress;
      setSpinCount((c) => c + 1);
      setSecondsLeft(INITIAL_SECONDS);
      setMessages([]);
      setExpandedId(null);
    }
  }, [alias, domain, fullAddress]);

  useEffect(() => {
    if (prevSignalRef.current === focusSignal) return;
    prevSignalRef.current = focusSignal;
    setHighlightPulse(true);
    const t = window.setTimeout(() => setHighlightPulse(false), 950);
    return () => window.clearTimeout(t);
  }, [focusSignal]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const copyText = useCallback(async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  }, []);

  const handleCopyAddress = async () => {
    await copyText(fullAddress);
    setCopied(true);
    onNotify('Email address copied', 'success');
    window.setTimeout(() => setCopied(false), 1800);
  };

  const handleRefresh = () => {
    setEditing(false);
    const fresh = onRegenerate();
    onNotify(`New address: ${fresh}@${domain}`, 'info');
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftAlias
      .toLowerCase()
      .replace(/[^a-z0-9._-]/g, '')
      .replace(/^\.+|\.+$/g, '')
      .slice(0, 24);
    if (cleaned.length < 3) {
      onNotify('Please enter at least 3 characters.', 'info');
      return;
    }
    onAliasChange(cleaned);
    onDomainChange(draftDomain);
    setEditing(false);
    onNotify(`Updated to ${cleaned}@${draftDomain}`, 'success');
  };

  const handleExtend = () => {
    if (secondsLeft >= MAX_SECONDS) {
      onNotify('This inbox is already at the 60-minute max.', 'info');
      return;
    }
    setSecondsLeft((prev) => Math.min(prev + 15 * 60, MAX_SECONDS));
    onNotify('Added 15 more minutes', 'success');
  };

  const handleSendSample = () => {
    if (sendingSample) return;
    setSendingSample(true);
    window.setTimeout(() => {
      const incoming = createSampleIncomingMessage(sampleStep, fullAddress);
      setSampleStep((s) => s + 1);
      setMessages((prev) => [incoming, ...prev].slice(0, 3));
      setExpandedId(incoming.id);
      setSendingSample(false);
      onNotify(`New message from ${incoming.sender}`, 'mail');
    }, 450);
  };

  const handleCopyCode = async (e: React.MouseEvent, msg: InboxMessage) => {
    e.stopPropagation();
    if (!msg.code) return;
    await copyText(msg.code.replace(/\s+/g, ''));
    setCopiedCodeId(msg.id);
    onNotify(`Copied ${msg.code}`, 'success');
    window.setTimeout(() => setCopiedCodeId(null), 1600);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Gentle ambient glow */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,78,216,0.08)_0%,rgba(59,130,246,0.02)_48%,transparent_72%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, ease: EASE_OUT_EXPO }}
            className="text-[38px] leading-[1.08] font-extrabold tracking-[-0.036em] text-[#0C1220] sm:text-[54px] lg:text-[60px]"
          >
            Keep your real email{' '}
            <span className="bg-gradient-to-r from-[#0C1220] via-[#1D4ED8] to-[#2563EB] bg-clip-text text-transparent">
              private.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-5 max-w-lg text-[16.5px] leading-[1.6] text-slate-600 sm:text-[18px]"
          >
            Copy a free temporary address below, receive your code, and leave the spam behind. No sign-up needed.
          </motion.p>
        </div>

        {/* Simple, Calm Temporary Email Card */}
        <motion.div
          id="generator"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
          className={cn(
            'shadow-hero-console mt-10 overflow-hidden rounded-3xl bg-white transition-all duration-300 sm:mt-12',
            highlightPulse && 'ring-2 ring-[#1D4ED8]/50 ring-offset-4 ring-offset-[#FAFAF8]'
          )}
        >
          {/* Address Row */}
          <div className="p-5 sm:p-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={handleCopyAddress}
                title="Click to copy"
                className="flex min-w-0 flex-1 cursor-pointer items-center rounded-2xl border border-slate-900/[0.09] bg-[#FAFAF8] px-4 py-3.5 text-left transition-colors hover:border-[#1D4ED8]/35"
              >
                <span className="truncate font-mono text-[16px] font-medium text-[#0C1220] sm:text-[18px]">
                  {alias}
                  <span className="text-[#1D4ED8]">@{domain}</span>
                </span>
              </button>

              <div className="flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleCopyAddress}
                  className={cn(
                    'inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-[14px] font-semibold transition-colors sm:flex-none',
                    copied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#0C1220] text-white hover:bg-[#1D4ED8]'
                  )}
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={handleRefresh}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-slate-900/[0.1] bg-white px-4 py-3.5 text-[14px] font-semibold text-slate-700 transition-colors hover:bg-[#FAFAF8] hover:text-[#0C1220]"
                >
                  <motion.span
                    animate={{ rotate: spinCount * 360 }}
                    transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                    className="inline-flex"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                  </motion.span>
                  <span>New</span>
                </motion.button>
              </div>
            </div>

            {/* Quiet Helper Line */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-0.5 text-[13px] text-slate-500">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>Active for</span>
                  <span className="tabular-nums font-medium text-slate-700">
                    {formatTime(secondsLeft)}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={handleExtend}
                  className="cursor-pointer font-medium text-[#1D4ED8] hover:underline"
                >
                  +15m
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDraftAlias(alias);
                  setDraftDomain(domain);
                  setEditing((v) => !v);
                }}
                className="cursor-pointer font-medium text-slate-500 transition-colors hover:text-[#0C1220]"
              >
                {editing ? 'Cancel' : 'Change name'}
              </button>
            </div>

            {/* Optional Compact Name Editor */}
            <AnimatePresence initial={false}>
              {editing && (
                <motion.form
                  onSubmit={handleApplyCustom}
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-2 rounded-2xl bg-[#FAFAF8] p-3 sm:flex-row sm:items-center">
                    <label htmlFor="custom-alias" className="sr-only">
                      Custom email name
                    </label>
                    <input
                      id="custom-alias"
                      type="text"
                      value={draftAlias}
                      onChange={(e) => setDraftAlias(e.target.value)}
                      placeholder="your.name"
                      maxLength={24}
                      className="min-w-0 flex-1 rounded-xl border border-slate-900/12 bg-white px-3 py-2 font-mono text-[13.5px] text-[#0C1220] focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <label htmlFor="domain-select" className="sr-only">
                      Domain
                    </label>
                    <select
                      id="domain-select"
                      value={draftDomain}
                      onChange={(e) => setDraftDomain(e.target.value as TempMailDomain)}
                      className="cursor-pointer rounded-xl border border-slate-900/12 bg-white px-3 py-2 font-mono text-[13.5px] text-[#0C1220] focus:border-[#1D4ED8] focus:outline-none"
                    >
                      {DOMAINS.map((d) => (
                        <option key={d} value={d}>
                          @{d}
                        </option>
                      ))}
                    </select>
                    <button
                      type="submit"
                      className="cursor-pointer rounded-xl bg-[#1D4ED8] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                    >
                      Save
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Clean Inbox Area */}
          <div className="border-t border-slate-900/[0.06] bg-[#FAFAF8]/70">
            <div className="flex items-center justify-between px-5 py-3 text-[12.5px] font-medium text-slate-500 sm:px-7">
              <span>Inbox{messages.length > 0 ? ` (${messages.length})` : ''}</span>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleSendSample}
                  disabled={sendingSample}
                  className="cursor-pointer font-medium text-[#1D4ED8] hover:underline disabled:opacity-50"
                >
                  {sendingSample ? 'Sending…' : 'Send another test'}
                </button>
              )}
            </div>

            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center border-t border-slate-900/[0.05] px-6 py-11 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-400 shadow-xs ring-1 ring-slate-900/[0.06]">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <p className="mt-3 text-[14.5px] font-medium text-slate-700">
                  Waiting for incoming emails…
                </p>
                <button
                  type="button"
                  onClick={handleSendSample}
                  disabled={sendingSample}
                  className="mt-2 cursor-pointer text-[13.5px] font-semibold text-[#1D4ED8] hover:underline disabled:opacity-50"
                >
                  {sendingSample ? 'Delivering test email…' : 'Send a test email'}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-900/[0.06] border-t border-slate-900/[0.05]">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => {
                    const isOpen = expandedId === msg.id;
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                        className={cn(
                          'transition-colors',
                          isOpen ? 'bg-white' : 'hover:bg-white/75'
                        )}
                      >
                        <div
                          role="button"
                          tabIndex={0}
                          aria-expanded={isOpen}
                          onClick={() => {
                            setExpandedId(isOpen ? null : msg.id);
                            if (msg.unread) {
                              setMessages((prev) =>
                                prev.map((m) => (m.id === msg.id ? { ...m, unread: false } : m))
                              );
                            }
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setExpandedId(isOpen ? null : msg.id);
                            }
                          }}
                          className="flex cursor-pointer items-center justify-between gap-3 px-5 py-3.5 sm:px-7"
                        >
                          <div className="min-w-0 flex-1 text-left">
                            <div className="flex items-center gap-2">
                              {msg.unread && (
                                <span
                                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                                  aria-label="Unread"
                                />
                              )}
                              <span className="truncate text-[14px] font-semibold text-[#0C1220]">
                                {msg.sender}
                              </span>
                            </div>
                            <p className="truncate text-[13.5px] text-slate-600">{msg.subject}</p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2.5">
                            {msg.code && (
                              <button
                                type="button"
                                onClick={(e) => handleCopyCode(e, msg)}
                                className={cn(
                                  'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[12.5px] font-semibold transition-colors',
                                  copiedCodeId === msg.id
                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700'
                                    : 'border-[#1D4ED8]/20 bg-[#EFF6FF] text-[#1D4ED8] hover:border-[#1D4ED8]/45'
                                )}
                              >
                                {copiedCodeId === msg.id ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                <span>{msg.code}</span>
                              </button>
                            )}
                            <ChevronDown
                              className={cn(
                                'h-4 w-4 text-slate-400 transition-transform duration-200',
                                isOpen && 'rotate-180 text-slate-700'
                              )}
                              aria-hidden="true"
                            />
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                              className="overflow-hidden"
                            >
                              <p className="px-5 pt-0.5 pb-4 text-left text-[14px] leading-relaxed text-slate-600 sm:px-7">
                                {msg.body}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-5 text-center text-[13px] text-slate-500"
        >
          100% free forever · No account required · Deletes automatically
        </motion.p>
      </div>
    </section>
  );
};
