import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router-dom";

type Variant = "primary" | "secondary" | "ghost" | "coral" | "grape" | "honey" | "danger";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-700 shadow-[0_4px_0_0_var(--color-teal-700)]",
  secondary:
    "bg-white text-ink-900 border-2 border-cream-200 hover:border-ink-300 hover:bg-cream-50",
  ghost: "bg-transparent text-ink-700 hover:bg-cream-100",
  coral:
    "bg-coral-500 text-white hover:bg-coral-600 active:bg-coral-600 shadow-[0_4px_0_0_var(--color-coral-700)]",
  grape:
    "bg-grape-600 text-white hover:bg-grape-700 active:bg-grape-700 shadow-[0_4px_0_0_var(--color-grape-700)]",
  honey:
    "bg-honey-300 text-ink-900 hover:bg-honey-500 active:bg-honey-500 shadow-[0_4px_0_0_var(--color-honey-600)]",
  danger:
    "bg-danger-500 text-white hover:brightness-95 active:brightness-90 shadow-[0_4px_0_0_#8f2620]",
};

const SIZES: Record<Size, string> = {
  sm: "text-sm px-3.5 py-2 rounded-xl gap-1.5",
  md: "text-[0.95rem] px-5 py-2.5 rounded-2xl gap-2",
  lg: "text-base px-6 py-3.5 rounded-2xl gap-2.5",
};

const BASE =
  "inline-flex items-center justify-center font-bold leading-none transition-all duration-150 select-none " +
  "disabled:opacity-45 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0 " +
  "active:translate-y-[2px] active:shadow-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  fullWidth,
  className = "",
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

type ButtonLinkProps = CommonProps & { to: string; "aria-label"?: string };

export function ButtonLink({
  to,
  variant = "primary",
  size = "md",
  fullWidth,
  className = "",
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      to={to}
      className={`${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}
