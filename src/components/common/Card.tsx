import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ className, children, ...props }) => {
    return (
        <div
            className={cn("bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden", className)}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader: React.FC<CardProps> = ({ className, children, ...props }) => {
    return (
        <div className={cn("px-6 py-4 border-b border-gray-100 bg-blue-950 text-white", className)} {...props}>
            {children}
        </div>
    );
};

export const CardContent: React.FC<CardProps> = ({ className, children, ...props }) => {
    return (
        <div className={cn("p-6", className)} {...props}>
            {children}
        </div>
    );
};

export const SectionTitle: React.FC<CardProps> = ({ className, children, ...props }) => {
    return (
        <h3 className={cn("text-lg font-semibold", className)} {...props}>
            {children}
        </h3>
    );
};
