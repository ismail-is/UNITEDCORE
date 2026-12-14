import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export type ButtonVariant = "amber" | "dark" | "outline-dark" | "outline-light";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  showArrow?: boolean;
  icon?: ReactNode;
}

type LinkButtonProps = BaseProps & {
  to: string;
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
  ariaLabel?: string;
};

type ExternalButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  to?: never;
  onClick?: () => void;
  type?: never;
  disabled?: never;
  ariaLabel?: string;
};

type ActionButtonProps = BaseProps & {
  to?: never;
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
};

const variantClasses: Record<
  ButtonVariant,
  { base: string; borderRing: string; sweep: string; hoverText: string }
> = {
  amber: {
    base: "bg-core-amber text-core-black shadow-sm",
    borderRing: "bg-core-amber group-hover:bg-core-black",
    sweep: "bg-core-black",
    hoverText: "group-hover:text-core-white",
  },
  dark: {
    base: "bg-core-black text-core-white shadow-sm",
    borderRing: "bg-core-black group-hover:bg-core-amber",
    sweep: "bg-core-amber",
    hoverText: "group-hover:text-core-black",
  },
  "outline-dark": {
    base: "bg-core-white text-core-black",
    borderRing: "bg-core-black/35 group-hover:bg-core-amber",
    sweep: "bg-core-amber",
    hoverText: "group-hover:text-core-black",
  },
  "outline-light": {
    base: "bg-core-black/45 text-core-white backdrop-blur-sm",
    borderRing: "bg-core-white/40 group-hover:bg-core-amber",
    sweep: "bg-core-amber",
    hoverText: "group-hover:text-core-black",
  },
};

export function AngledButton({
  children,
  variant = "amber",
  className = "",
  showArrow = true,
  icon,
  to,
  href,
  external,
  onClick,
  type = "button",
  disabled = false,
  ariaLabel,
}: LinkButtonProps | ExternalButtonProps | ActionButtonProps) {
  const styles = variantClasses[variant];
  const shared = `group relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden pl-6 pr-8 py-3 text-sm font-bold uppercase tracking-wider whitespace-nowrap shrink-0 clip-angle-btn transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[1px] hover:shadow-md active:translate-y-0 active:scale-[0.975] ${styles.base} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-x-2 inset-y-0 -translate-x-full skew-x-[-18deg] transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:translate-x-0 group-hover:skew-x-0 ${styles.sweep}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 clip-angle-btn-border transition-colors duration-300 ${styles.borderRing}`}
      />
      <span
        className={`relative z-10 inline-flex items-center gap-2.5 transition-colors duration-250 ease-out ${styles.hoverText}`}
      >
        {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
        <span>{children}</span>
        {showArrow && (
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
            aria-hidden="true"
          />
        )}
      </span>
    </>
  );

  if (to !== undefined) {
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={shared}>
        {inner}
      </Link>
    );
  }

  if (href !== undefined) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={shared}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={`${shared} disabled:pointer-events-none disabled:opacity-50`}
    >
      {inner}
    </button>
  );
}
