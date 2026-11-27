"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Code2, Copy, Mail, MapPin, ArrowUpRight } from "lucide-react";

const EMAIL = "abhisheksingh4928@gmail.com";

export default function Hero() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section>
      {/* Dot-matrix cover banner */}
      <div className="relative flex h-44 sm:h-52 items-center justify-center bg-dot-grid screen-line-after">
        <div className="select-none font-mono text-4xl sm:text-5xl font-bold tracking-tighter text-[var(--fg)]">
          AS
        </div>

        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 inline-flex items-center gap-2 rounded-full border border-[var(--edge)] bg-[var(--bg)]/90 px-2.5 py-1 font-mono text-[11px] text-[var(--fg-muted)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          Open to opportunities
        </div>
      </div>

      {/* Split avatar + name header */}
      <div className="grid grid-cols-[116px_1fr] sm:grid-cols-[164px_1fr] screen-line-after">
        <div className="flex items-center justify-center border-r border-[var(--edge)] p-3 sm:p-4">
          <div className="relative h-24 w-24 sm:h-32 sm:w-32 overflow-hidden rounded-full border border-[var(--edge-strong)] bg-[var(--surface)]">
            <Image
              src="/avatar.png"
              alt="Abhishek Singh"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="flex flex-col">
          <div className="flex flex-1 items-end px-4 pb-1.5 pt-3">
            <span className="font-mono text-[11px] text-[var(--fg-subtle)] select-none">
              text-3xl font-semibold tracking-tight
            </span>
          </div>

          <div className="border-t border-[var(--edge)] px-4 py-2.5">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
                Abhishek Singh
              </h1>
              <span
                title="Software & Blockchain Developer"
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/15 text-sky-400"
              >
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
            </div>
          </div>

          <div className="border-t border-[var(--edge)] px-4 py-2">
            <p className="font-mono text-xs sm:text-sm text-[var(--fg-muted)]">
              Software &amp; Blockchain Developer
            </p>
          </div>
        </div>
      </div>

      {/* Hatch band between profile header and quick info */}
      <div
        aria-hidden="true"
        className="h-8 w-full bg-hatch screen-line-after"
      />

      {/* Quick Info / Metadata Grid */}
      <div className="px-4 sm:px-6 py-4 space-y-3 screen-line-after">
        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)]">
            <Code2 className="h-3.5 w-3.5" />
          </span>
          <span className="font-mono text-xs sm:text-sm text-[var(--fg)]">
            Backend, System Design &amp; Web3 Developer
          </span>
          <span className="rounded border border-[var(--edge)] bg-[var(--surface)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
            Solana &amp; EVM
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)]">
              <MapPin className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs sm:text-sm text-[var(--fg-muted)]">
              India · Remote
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[var(--edge)] bg-[var(--surface)] text-[var(--fg-muted)]">
              <Mail className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs sm:text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              title="Copy email address"
            >
              <span className="truncate">{EMAIL}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
              ) : (
                <Copy className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-md bg-[var(--fg)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
          >
            View Projects
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--edge)] bg-[var(--surface)] px-3 py-1.5 font-mono text-xs text-[var(--fg)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-hover)] transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
