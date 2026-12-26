import type { ReactNode } from "react";
import Image from "next/image";
import logo from "../../public/images/brand/neocloudz-logo.png";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1280px] px-5 sm:px-10 ${className}`}>{children}</div>;
}

/** Section index label, e.g. "02 — Specifications". */
export function Kicker({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-4 font-mono text-[0.72rem] uppercase tracking-[0.22em] text-ash">
      <span className="tabular text-green">{index}</span>
      <span aria-hidden className="h-px w-10 bg-gradient-to-r from-green/60 to-transparent" />
      {children}
    </p>
  );
}

/** Large heading with an optional accent phrase. */
export function Heading({
  id,
  children,
  as: Tag = "h2",
  className = "",
}: {
  id?: string;
  children: ReactNode;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <Tag
      id={id}
      className={`text-[2.4rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-pearl sm:text-[3.4rem] ${className}`}
    >
      {children}
    </Tag>
  );
}

export function Accent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <em className={`not-italic text-green ${className}`}>{children}</em>;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const external = href.startsWith("http");
  const styles = {
    primary:
      "bg-green text-ink shadow-[0_20px_50px_-20px_rgb(45_255_122/0.55)] hover:bg-green-deep",
    ghost: "border border-hair-strong text-pearl hover:border-pearl/40 hover:bg-white/[0.04]",
  }[variant];
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex h-12 items-center justify-center gap-3 rounded-full pl-6 pr-2 text-[0.95rem] font-extrabold tracking-[-0.01em] transition-all duration-500 ${styles} ${className}`}
    >
      {children}
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-500 group-hover:translate-x-0.5 ${
          variant === "primary" ? "bg-ink text-green" : "bg-white/[0.08] text-pearl"
        }`}
      >
        <Arrow className="h-3.5 w-3.5" />
      </span>
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden className={className}>
      <path d="M3.5 8.5 8.5 3.5M4 3.5h4.5V8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={className}>
      <path d="m3 8.5 3.2 3L13 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Icon({ name, className = "" }: { name: "server" | "pin" | "calendar"; className?: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };
  if (name === "server")
    return (
      <svg {...common}>
        <rect x="4" y="3.5" width="16" height="17" rx="2" />
        <path d="M4 9h16M4 14.5h16M7 6.3h5M7 11.8h5M7 17.3h5" />
      </svg>
    );
  if (name === "pin")
    return (
      <svg {...common}>
        <path d="M12 20.5s6-5.4 6-10.5a6 6 0 1 0-12 0c0 5.1 6 10.5 6 10.5Z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </svg>
  );
}

/** Official NeoCloudz logo (white "Neo", green "Cloudz", for dark backgrounds). */
export function Wordmark({
  className = "h-7 w-auto",
  alt = "NeoCloudz",
  eager = false,
}: {
  className?: string;
  alt?: string;
  eager?: boolean;
}) {
  return <Image src={logo} alt={alt} className={className} sizes="160px" loading={eager ? "eager" : "lazy"} />;
}

/** Small status badge, as used for "Beta" on neocloudz.com. */
export function Badge({ children }: { children: string }) {
  return (
    <span className="rounded-[4px] border border-green/35 bg-green/15 px-[7px] py-[2px] text-[9px] font-extrabold uppercase tracking-[0.08em] text-green">
      {children}
    </span>
  );
}
