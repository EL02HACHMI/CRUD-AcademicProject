import React, { ReactNode } from 'react';

type ModalFooterProps = {
    children: ReactNode;
};

export const ModalFooter: React.FC<ModalFooterProps> = ({ children }) => {
    return <div className="flex justify-end mt-4 space-x-2">{children}</div>;
};