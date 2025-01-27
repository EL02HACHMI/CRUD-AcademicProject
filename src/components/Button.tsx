import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
          default: "bg-[#2563eb] text-[#ffffff] hover:bg-[#2563eb]/90", // Couleur du texte blanche et couleur du fond bleu
        outline:
          "border border-input bg-background hover:bg-[#60a5fa] hover:text-[#0f172a]", // Couleur d'accent au hover
          secondary: "bg-[#f0f9ff] text-[#64748b] hover:bg-[#f0f9ff]/80", // Couleur bleu très claire
        ghost: "hover:bg-[#60a5fa] hover:text-[#0f172a]", // Couleur d'accent au hover pour le fantôme
        link: "text-[#2563eb] underline-offset-4 hover:underline", // Couleur d'accent
         success: "bg-[#22c55e] text-white hover:bg-[#22c55e]/90", // Vert succès
        warning: "bg-[#f97316] text-white hover:bg-[#f97316]/90",
         error: "bg-[#ef4444] text-white hover:bg-[#ef4444]/90", 
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

export const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  className,
  children,
  ...props
}) => {
  return (
    <button className={buttonVariants({ variant, size, className })} {...props}>
      {children}
    </button>
  );
};