"use client";

import { ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";

const dockLinks = [
  {
    icon: Twitter,
    label: "X (Twitter)",
    href: "https://x.com/Abhishekdotsol",
  },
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
    icon: Mail,
    label: "Email",
    href: "mailto:abhisheksingh4928@gmail.com",
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="px-4 sm:px-6 pt-6 pb-8 text-center">
      <p className="font-mono text-xs text-[var(--fg-muted)]">
        &copy; {new Date().getFullYear()} Abhishek Singh. Built with Next.js &amp;
        Tailwind CSS.
      </p>

      <div className="mt-4 inline-flex items-center divide-x divide-[var(--edge)] rounded-md border border-[var(--edge)] bg-[var(--surface)]">
        {dockLinks.map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto:") ? undefined : "_blank"}
            rel={
              href.startsWith("mailto:") ? undefined : "noopener noreferrer"
            }
            aria-label={label}
            title={label}
            className="inline-flex h-8 w-9 items-center justify-center text-[var(--fg-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--fg)] transition-colors"
          >
            <Icon className="h-3.5 w-3.5" />
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Back to top"
        className="fixed bottom-4 right-4 z-30 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[var(--edge)] bg-[var(--surface)]/90 text-[var(--fg-muted)] backdrop-blur hover:border-[var(--edge-strong)] hover:text-[var(--fg)] transition-colors"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </footer>
  );
}
