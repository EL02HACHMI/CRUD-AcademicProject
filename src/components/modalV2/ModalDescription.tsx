import { cva, type VariantProps } from "class-variance-authority";
import React, { ReactNode } from "react";

const modalDescriptionVariants = cva(
    "text-sm",
    {
        variants: {
            variant: {
                default: "text-gray-700",
                 secondary: "text-gray-500"
            },
              size: {
             default: "h-10 px-4 py-2",
               sm: "h-9 rounded-md px-3",
             lg: "h-11 rounded-md px-8",
            }
        },
         defaultVariants: {
            variant: "default",
            size: "default"
        },
    }
);

type ModalDescriptionProps = {
    children: ReactNode
} & VariantProps<typeof modalDescriptionVariants>;
export const ModalDescription : React.FC<ModalDescriptionProps> = ({children, variant, size, className}) => {
    return <p className={modalDescriptionVariants({variant, size, className})}>{children}</p>;
}