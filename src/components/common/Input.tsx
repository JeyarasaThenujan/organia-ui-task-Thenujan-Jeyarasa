import React, { InputHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    containerClassName?: string;
    requiredMark?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, type = "text", label, error, containerClassName, requiredMark, ...props }, ref) => {
        return (
            <div className={cn("flex flex-col gap-1.5 w-full", containerClassName)}>
                {label && (
                    <label className="text-sm font-medium text-gray-700 flex">
                        {label}
                        {requiredMark && <span className="text-red-500 ml-0.5">*</span>}
                    </label>
                )}
                <input
                    type={type}
                    className={cn(
                        "flex h-10 w-full rounded-full border border-gray-300 bg-white px-4 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm",
                        error && "border-red-500 focus:ring-red-500/20 focus:border-red-500",
                        className
                    )}
                    ref={ref}
                    {...props}
                />
                {error && <span className="text-xs text-red-500">{error}</span>}
            </div>
        );
    }
);
Input.displayName = "Input";
