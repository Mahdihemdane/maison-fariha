import Link from "next/link";

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

/**
 * Logo minimaliste noir & blanc "MF — Maison Fariha" inspiré de l'identité officielle.
 */
export function BrandLogo({ compact = false, className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="Maison Fariha — Accueil"
      className={`inline-flex items-center gap-2.5 group ${className}`}
    >
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-neutral-900 bg-white text-neutral-950 transition-transform duration-300 group-hover:scale-105 dark:border-neutral-100 dark:bg-neutral-950 dark:text-neutral-50">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <text
            x="11"
            y="25"
            fontFamily="Georgia, serif"
            fontSize="17"
            fontWeight="500"
            fill="currentColor"
          >
            M
          </text>
          <text
            x="20"
            y="29"
            fontFamily="Georgia, serif"
            fontSize="16"
            fontWeight="400"
            fill="currentColor"
          >
            F
          </text>
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-[9px] uppercase tracking-[0.35em] text-neutral-500 dark:text-neutral-400">
            Maison
          </span>
          <span className="font-serif-display text-lg font-semibold tracking-[0.14em] text-neutral-950 dark:text-neutral-50">
            FARIHA
          </span>
        </span>
      )}
    </Link>
  );
}
