import type { AnchorHTMLAttributes, ReactNode } from "react";

const base =
  "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[5px] px-6 text-base font-semibold transition-[background-color,border-color,color,transform] duration-300 active:translate-y-px";

export const buttonStyles = {
  primary: `${base} bg-volt text-white hover:bg-[#4a72ff]`,
  outline: `${base} border border-line text-paper hover:border-fog hover:bg-slate`,
};

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: keyof typeof buttonStyles;
  children: ReactNode;
}

export function ButtonLink({ variant = "primary", children, className = "", ...rest }: Props) {
  return (
    <a className={`${buttonStyles[variant]} ${className}`} {...rest}>
      {children}
    </a>
  );
}
