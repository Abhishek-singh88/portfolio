export function HatchDivider() {
  return (
    <div
      aria-hidden="true"
      className="h-8 w-full bg-hatch screen-line-before screen-line-after"
    />
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  count?: number;
}

export function SectionHeader({ title, subtitle, count }: SectionHeaderProps) {
  return (
    <div className="px-4 sm:px-6 py-4 screen-line-after">
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)]">
        {title}
        {typeof count === "number" && (
          <sup className="ml-1 font-mono text-xs font-normal text-[var(--fg-muted)]">
            ({count})
          </sup>
        )}
      </h2>
      {subtitle && (
        <p className="mt-1 font-mono text-xs sm:text-sm text-[var(--fg-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
