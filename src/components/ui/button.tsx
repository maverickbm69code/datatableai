import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "onNavy" | "ghostOnNavy";

const base =
  "group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md px-6 py-3 text-[16.5px] font-semibold leading-tight transition-[background-color,transform,box-shadow,border-color] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  primary: "bg-indigo text-white shadow-card hover:-translate-y-0.5 hover:bg-indigo-deep hover:shadow-lift motion-reduce:hover:translate-y-0",
  secondary: "border border-navy/25 bg-paper text-navy hover:-translate-y-0.5 hover:border-indigo hover:text-indigo motion-reduce:hover:translate-y-0",
  onNavy: "bg-white text-navy hover:-translate-y-0.5 hover:bg-indigo-pale motion-reduce:hover:translate-y-0",
  ghostOnNavy: "border border-white/35 bg-white/5 text-white hover:-translate-y-0.5 hover:border-white hover:bg-white/10 motion-reduce:hover:translate-y-0",
};

type Common = { variant?: Variant; className?: string };

export const Button = forwardRef<HTMLButtonElement, Common & ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = "primary", className, ...props }, ref) => (
    <button ref={ref} className={cn(base, variants[variant], className)} {...props} />
  ),
);
Button.displayName = "Button";

export const ButtonLink = forwardRef<HTMLAnchorElement, Common & AnchorHTMLAttributes<HTMLAnchorElement>>(
  ({ variant = "primary", className, ...props }, ref) => (
    <a ref={ref} className={cn(base, variants[variant], className)} {...props} />
  ),
);
ButtonLink.displayName = "ButtonLink";
