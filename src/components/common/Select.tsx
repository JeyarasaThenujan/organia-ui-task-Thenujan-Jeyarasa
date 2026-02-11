import React, { SelectHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    containerClassName?: string;
    placeholder?: string;
    options: { label: string; value: string | number }[];
    requiredMark?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, containerClassName, placeholder, options, requiredMark, ...props }, ref) => {
        return (
            <div className={cn("flex flex-col gap-1.5 w-full", containerClassName)}>
                {label && (
                    <label className="text-sm font-medium text-gray-700 flex">
                        {label}
                        {requiredMark && <span className="text-red-500 ml-0.5">*</span>}
                    </label>
                )}
                <div className="relative">
                    <select
                        className={cn(
                            "flex h-10 w-full appearance-none rounded-full border border-gray-300 bg-white px-4 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all shadow-sm invalid:text-gray-400",
                            error && "border-red-500 focus:ring-red-500/20 focus:border-red-500",
                            className
                        )}
                        ref={ref}
                        {...props}
                    >
                        <option value="" disabled hidden>
                            {placeholder || "Select an option"}
                        </option>
                        {options.map((opt) => (
                            <option key={opt.value} value={opt.value} className="text-gray-900">
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <ChevronDown
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                        size={16}
                    />
                </div>
                {error && <span className="text-xs text-red-500">{error}</span>}
            </div>
        );
    }
);
Select.displayName = "Select";
