"use client";

import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail, Send, Twitter, Check } from "lucide-react";
import { SectionHeader } from "./section-divider";

const EMAIL = "abhisheksingh4928@gmail.com";

const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/abhishek-singh88",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhishek-singh-9645a628b",
  },
  {
    icon: Twitter,
    label: "Twitter",
    href: "https://x.com/Abhishekdotsol",
  },
  {
    icon: Mail,
    label: "Email",
    href: `mailto:${EMAIL}`,
  },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Portfolio inquiry from ${name}` : "Portfolio inquiry"
    );
    const body = encodeURIComponent(
      `Name: ${name || "N/A"}\nEmail: ${email || "N/A"}\n\n${message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact" className="scroll-mt-16 screen-line-after">
      <SectionHeader
        title="Get In Touch"
        subtitle="Let's discuss your next backend or blockchain project"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--edge)]">
        {/* Left: Message Form */}
        <div className="px-4 sm:px-6 py-5 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-[var(--fg)]">
              Send a Message
            </h3>
            <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
              Fill out the form below and I&rsquo;ll get back to you as soon as
              possible.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              className="w-full rounded-md border border-[var(--edge)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--edge-strong)] focus:outline-none"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your Email"
              className="w-full rounded-md border border-[var(--edge)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--edge-strong)] focus:outline-none"
            />
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Your Message"
              className="w-full resize-none rounded-md border border-[var(--edge)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--fg)] placeholder:text-[var(--fg-subtle)] focus:border-[var(--edge-strong)] focus:outline-none"
            />

            <button
              type="submit"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[var(--fg)] px-4 py-2 font-mono text-xs font-medium text-[var(--bg)] hover:opacity-90 transition-opacity"
            >
              {sent ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Opening mail client...
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right: Social Grid + Availability Note */}
        <div className="px-4 sm:px-6 py-5 space-y-5">
          <div>
            <h3 className="text-base font-semibold text-[var(--fg)] mb-3">
              Connect With Me
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="flex items-center gap-2.5 rounded-md border border-[var(--edge)] bg-[var(--surface)] px-3 py-2.5 font-mono text-xs text-[var(--fg)] hover:border-[var(--edge-strong)] hover:bg-[var(--surface-hover)] transition-colors"
                >
                  <Icon className="h-4 w-4 shrink-0 text-[var(--fg-muted)]" />
                  <span>{label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[var(--edge)] bg-[var(--surface)] p-4 space-y-2">
            <h4 className="text-sm font-semibold text-[var(--fg)]">
              Let&rsquo;s Build Together
            </h4>
            <p className="font-mono text-xs leading-relaxed text-[var(--fg-muted)]">
              Always interested in discussing new opportunities, hackathons, and
              collaborations in Web3 &amp; backend engineering.
            </p>
            <ul className="space-y-1 pt-1 font-mono text-xs text-[var(--fg-muted)]">
              <li>• Backend &amp; Scalable Systems</li>
              <li>• Solana &amp; Anchor Programs</li>
              <li>• Solidity &amp; EVM Smart Contracts</li>
              <li>• Full-Stack Web3 Applications</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
