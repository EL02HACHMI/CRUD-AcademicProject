import { cva, type VariantProps } from "class-variance-authority"
import React, { ReactNode } from "react";

const modalTitleVariants = cva(
    "text-xl font-bold",
    {
        variants: {
            variant: {
                default: "text-primary",
                underline: "underline",
            },
          size: {
             default: "h-10 px-4 py-2",
               sm: "h-9 rounded-md px-3",
             lg: "h-11 rounded-md px-8",
             icon: "h-10 w-10",
             xl: "text-2xl"
          },
        },
        defaultVariants: {
            variant: "default",
            size: "default"
        },
    }
);

type ModalTitleProps = {
    children: ReactNode
} & VariantProps<typeof modalTitleVariants>
export const ModalTitle : React.FC<ModalTitleProps> = ({children, variant, size, className}) => {
    return <h1 className={modalTitleVariants({variant, size, className})}>{children}</h1>
}