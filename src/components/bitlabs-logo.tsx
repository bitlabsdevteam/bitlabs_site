import type { SVGProps } from "react";

type BitLabsLogoProps = {
  compact?: boolean;
  className?: string;
};

function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 56" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M7 6C12.5 6 15.2 8.4 17.6 13.6L33 50M21.8 29.4L7 50"
        stroke="currentColor"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BitLabsLogo({ compact = false, className = "" }: BitLabsLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 text-[color:var(--ink)] ${className}`}>
      <LogoMark className="h-9 w-auto shrink-0" aria-hidden />
      {!compact ? (
        <span className="inline-flex flex-col gap-1 leading-none">
          <span className="text-[1.6rem] font-medium tracking-[-0.01em]">bitlabs</span>
          <span className="text-[0.58rem] font-normal tracking-[0.2em] text-[color:var(--muted-ink)]">
            東京 AI研究開発
          </span>
        </span>
      ) : null}
    </span>
  );
}
