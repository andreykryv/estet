import type { SVGProps } from "react";

export function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M6.7 3.8 9.2 8l-1.7 1.7c1.1 2.3 3 4.2 5.3 5.3l1.7-1.7 4.2 2.5-.5 3.4c-.1.8-.8 1.4-1.6 1.4C9.2 20.6 3.4 14.8 3.4 7.4c0-.8.6-1.5 1.4-1.6l1.9-.3Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function UploadIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SunIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ProcessIcon({ step, ...props }: SVGProps<SVGSVGElement> & { step: number }) {
  const id = `process-icon-${step}`;

  return (
    <svg viewBox="0 0 132 100" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--process-icon-light)" />
          <stop offset="0.48" stopColor="var(--process-icon-mid)" />
          <stop offset="1" stopColor="var(--process-icon-dark)" />
        </linearGradient>
        <linearGradient id={`${id}-metal-reverse`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--process-icon-light)" />
          <stop offset="0.55" stopColor="var(--process-icon-mid)" />
          <stop offset="1" stopColor="var(--process-icon-dark)" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--process-icon-glass-hi)" />
          <stop offset="1" stopColor="var(--process-icon-deep)" />
        </linearGradient>
        <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--process-icon-paper)" />
          <stop offset="1" stopColor="var(--process-icon-paper-shadow)" />
        </linearGradient>
        <radialGradient id={`${id}-shine`} cx="34%" cy="24%" r="75%">
          <stop offset="0" stopColor="var(--process-icon-light)" stopOpacity=".95" />
          <stop offset=".5" stopColor="var(--process-icon-mid)" stopOpacity=".7" />
          <stop offset="1" stopColor="var(--process-icon-dark)" stopOpacity=".95" />
        </radialGradient>
      </defs>

      <ellipse cx="66" cy="89" rx="46" ry="6" fill="var(--process-icon-shadow)" />

      {step === 1 && (
        <>
          <g transform="translate(2 1) rotate(-7 55 50)">
            <rect x="29" y="10" width="52" height="76" rx="10" fill={`url(#${id}-metal)`} stroke="var(--process-icon-edge)" strokeWidth="1.2" />
            <rect x="34" y="16" width="42" height="61" rx="6" fill={`url(#${id}-glass)`} stroke="var(--process-icon-edge)" strokeWidth=".8" />
            <rect x="48" y="12.5" width="14" height="2" rx="1" fill="var(--process-icon-deep)" opacity=".8" />
            <circle cx="55" cy="81" r="2.2" fill="var(--process-icon-deep)" opacity=".75" />
            <rect x="38" y="22" width="34" height="27" rx="3" fill="var(--process-icon-dark)" />
            <path d="M39.5 45 48 35l6 6 5-5 11.5 10" fill="none" stroke="var(--process-icon-light)" strokeOpacity=".82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="63.5" cy="29" r="3" fill="var(--process-icon-light)" opacity=".85" />
            <rect x="39" y="54" width="23" height="2.4" rx="1.2" fill="var(--process-icon-mid)" opacity=".75" />
            <rect x="39" y="60" width="31" height="2.4" rx="1.2" fill="var(--process-icon-mid)" opacity=".42" />
            <rect x="39" y="66" width="18" height="2.4" rx="1.2" fill="var(--process-icon-mid)" opacity=".42" />
          </g>
          <g transform="translate(75 31) rotate(10 17 23)">
            <rect x="0" y="0" width="34" height="46" rx="4" fill={`url(#${id}-paper)`} stroke="var(--process-icon-edge)" strokeWidth="1" />
            <rect x="4" y="5" width="26" height="20" rx="2" fill="var(--process-icon-dark)" />
            <path d="m5 23 7-8 5 5 4-4 8 8" fill="none" stroke="var(--process-icon-light)" strokeOpacity=".75" strokeWidth="1.6" strokeLinejoin="round" />
            <rect x="5" y="30" width="21" height="2.2" rx="1.1" fill="var(--process-icon-mid)" />
            <rect x="5" y="36" width="16" height="2.2" rx="1.1" fill="var(--process-icon-mid)" opacity=".55" />
          </g>
          <g transform="translate(89 18)">
            <circle cx="10" cy="10" r="10" fill="var(--surface-2)" stroke="var(--process-icon-edge)" />
            <path d="m6 10 2.6 2.7L14.5 7" fill="none" stroke="var(--process-icon-light)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      )}

      {step === 2 && (
        <>
          <g transform="translate(5 7)">
            <path d="M17 55 25 35c1.4-3.6 4.8-6 8.7-6h38.6c3.9 0 7.6 1.7 10 4.7L94 48l13 5.5v15H14V58.5l3-3.5Z" fill={`url(#${id}-metal)`} stroke="var(--process-icon-edge)" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="m34 31 10-15h28l13 16" fill={`url(#${id}-glass)`} stroke="var(--process-icon-edge)" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M47 17v15M72 17l10 15" fill="none" stroke="var(--process-icon-edge)" strokeWidth="1" />
            <path d="M20 52h72M29 42h9M80 42h9" fill="none" stroke="var(--process-icon-light)" strokeOpacity=".72" strokeWidth="2" strokeLinecap="round" />
            <path d="M14 59h15l5 9H14M107 59H93l-5 9h19" fill="var(--process-icon-deep)" opacity=".9" />
            <circle cx="34" cy="68" r="10" fill="var(--process-icon-deep)" stroke="var(--process-icon-edge)" strokeWidth="1.2" />
            <circle cx="34" cy="68" r="4.2" fill="var(--process-icon-mid)" />
            <circle cx="87" cy="68" r="10" fill="var(--process-icon-deep)" stroke="var(--process-icon-edge)" strokeWidth="1.2" />
            <circle cx="87" cy="68" r="4.2" fill="var(--process-icon-mid)" />
          </g>
          <g transform="translate(82 54)">
            <circle cx="17" cy="17" r="14" fill="var(--surface-2)" stroke="var(--process-icon-light)" strokeOpacity=".75" strokeWidth="2" />
            <circle cx="17" cy="17" r="8" fill="none" stroke="var(--process-icon-mid)" strokeWidth="1.4" strokeDasharray="2.5 2.5" />
            <path d="m27.5 27.5 10 10" fill="none" stroke="var(--process-icon-light)" strokeWidth="4" strokeLinecap="round" />
            <path d="M12 17h10M17 12v10" fill="none" stroke="var(--process-icon-light)" strokeOpacity=".85" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <path d="M23 15h13M29.5 8.5v13" fill="none" stroke="var(--process-icon-mid)" strokeWidth="1.3" strokeLinecap="round" opacity=".65" />
        </>
      )}

      {step === 3 && (
        <>
          <g transform="translate(14 6) rotate(-9 50 42)">
            <rect x="20" y="12" width="61" height="68" rx="6" fill="var(--process-icon-dark)" stroke="var(--process-icon-edge)" strokeWidth="1.1" />
            <rect x="25" y="17" width="51" height="58" rx="4" fill={`url(#${id}-paper)`} />
            <rect x="31" y="25" width="25" height="5" rx="2.5" fill="var(--process-icon-deep)" opacity=".72" />
            <rect x="31" y="37" width="37" height="2.8" rx="1.4" fill="var(--process-icon-mid)" />
            <rect x="31" y="45" width="31" height="2.8" rx="1.4" fill="var(--process-icon-mid)" opacity=".58" />
            <rect x="31" y="53" width="35" height="2.8" rx="1.4" fill="var(--process-icon-mid)" opacity=".58" />
            <rect x="31" y="64" width="17" height="5" rx="2.5" fill="var(--process-icon-deep)" opacity=".82" />
          </g>
          <g transform="translate(64 18) rotate(7 24 31)">
            <rect x="0" y="0" width="48" height="62" rx="6" fill={`url(#${id}-paper)`} stroke="var(--process-icon-edge)" strokeWidth="1.1" />
            <path d="M0 14h48" fill="none" stroke="var(--process-icon-mid)" strokeWidth="1.2" />
            <rect x="8" y="6" width="5" height="10" rx="2.5" fill="var(--process-icon-dark)" />
            <rect x="35" y="6" width="5" height="10" rx="2.5" fill="var(--process-icon-dark)" />
            <text x="24" y="39" textAnchor="middle" fill="var(--process-icon-deep)" fontSize="18" fontWeight="800" fontFamily="Arial, sans-serif">₽</text>
            <rect x="9" y="47" width="30" height="3" rx="1.5" fill="var(--process-icon-mid)" />
            <rect x="14" y="54" width="20" height="3" rx="1.5" fill="var(--process-icon-mid)" opacity=".55" />
          </g>
          <path d="M104 20h10M109 15v10" fill="none" stroke="var(--process-icon-light)" strokeWidth="1.5" strokeLinecap="round" opacity=".75" />
        </>
      )}

      {step === 4 && (
        <>
          <g transform="translate(13 9)">
            <path d="M20 53 31 32c2-4 6-6 11-6h39c5 0 10 2 13 6l9 12 10 6v16H15V57l5-4Z" fill={`url(#${id}-shine)`} stroke="var(--process-icon-edge)" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M39 27 49 13h28l12 16" fill={`url(#${id}-glass)`} stroke="var(--process-icon-edge)" strokeWidth="1.1" />
            <path d="M50 14v14M76 14l10 15" fill="none" stroke="var(--process-icon-edge)" />
            <circle cx="37" cy="66" r="9" fill="var(--process-icon-deep)" stroke="var(--process-icon-edge)" />
            <circle cx="37" cy="66" r="3.8" fill="var(--process-icon-mid)" />
            <circle cx="91" cy="66" r="9" fill="var(--process-icon-deep)" stroke="var(--process-icon-edge)" />
            <circle cx="91" cy="66" r="3.8" fill="var(--process-icon-mid)" />
            <path d="M22 49h17M90 48h14" fill="none" stroke="var(--process-icon-light)" strokeOpacity=".75" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g transform="translate(14 12) rotate(-18 24 24)">
            <path d="M14 14h27l6 7-6 7H28l-8 16H9l8-18-8-6 5-6Z" fill={`url(#${id}-metal-reverse)`} stroke="var(--process-icon-edge)" strokeWidth="1.1" strokeLinejoin="round" />
            <rect x="1" y="18" width="16" height="7" rx="3.5" fill="var(--process-icon-dark)" />
            <path d="M45 21h10" fill="none" stroke="var(--process-icon-light)" strokeWidth="2" strokeLinecap="round" />
          </g>
          <g fill="var(--process-icon-light)">
            <circle cx="72" cy="17" r="1.5" opacity=".95" />
            <circle cx="79" cy="11" r="1.1" opacity=".75" />
            <circle cx="83" cy="21" r="1.2" opacity=".62" />
            <circle cx="90" cy="15" r=".9" opacity=".5" />
          </g>
        </>
      )}

      {step === 5 && (
        <>
          <g transform="translate(12 19) rotate(-8 31 31)">
            <rect x="0" y="0" width="62" height="58" rx="6" fill={`url(#${id}-paper)`} stroke="var(--process-icon-edge)" strokeWidth="1.1" />
            <rect x="8" y="9" width="28" height="5" rx="2.5" fill="var(--process-icon-deep)" opacity=".78" />
            <rect x="8" y="22" width="43" height="2.8" rx="1.4" fill="var(--process-icon-mid)" />
            <rect x="8" y="30" width="37" height="2.8" rx="1.4" fill="var(--process-icon-mid)" opacity=".58" />
            <rect x="8" y="38" width="40" height="2.8" rx="1.4" fill="var(--process-icon-mid)" opacity=".58" />
            <circle cx="45" cy="47" r="7" fill="none" stroke="var(--process-icon-deep)" strokeWidth="1.7" />
            <path d="m42 47 2 2 4-5" fill="none" stroke="var(--process-icon-deep)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <g transform="translate(57 6)">
            <path d="M35 4 62 14v22c0 19-11 34-27 43C19 70 8 55 8 36V14L35 4Z" fill={`url(#${id}-metal)`} stroke="var(--process-icon-edge)" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M35 12 54 19v17c0 13-7 24-19 32-12-8-19-19-19-32V19l19-7Z" fill="var(--process-icon-deep)" opacity=".72" />
            <path d="m24 38 8 8 15-18" fill="none" stroke="var(--process-icon-light)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20 19c11-5 21-5 31 0" fill="none" stroke="var(--process-icon-light)" strokeOpacity=".38" strokeWidth="1.2" />
          </g>
          <path d="M112 20h10M117 15v10" fill="none" stroke="var(--process-icon-light)" strokeWidth="1.5" strokeLinecap="round" opacity=".72" />
        </>
      )}
    </svg>
  );
}
