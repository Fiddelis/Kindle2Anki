export function FiddelisCredit({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-2xl font-semibold tracking-tight text-foreground">Kindle2Anki</span>
      <a
        href="https://fiddelis.dev"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-8 shrink-0 items-center gap-1.5 text-xs leading-none font-medium whitespace-nowrap text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
      >
        <svg
          aria-hidden="true"
          className="size-4 shrink-0"
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          <path d="M7 29 74 2v22L34 41v57L7 81z" />
          <path d="m43 56 22-9 18 9v18l-18-9-22 9z" />
          <path d="m74 2 20 12v21L74 24z" opacity=".58" />
        </svg>
        <span>by Fiddelis</span>
      </a>
    </div>
  );
}
