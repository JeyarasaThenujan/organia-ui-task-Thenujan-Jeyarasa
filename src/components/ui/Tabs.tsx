"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/common/Button';

interface Tab {
    id: string;
    label: string;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onTabChange: (id: string) => void;
    onAddTab?: () => void;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onTabChange, onAddTab }) => {
    return (
        <div className="flex items-center justify-between bg-white px-4 pt-2 border-b border-gray-200">
            <div className="flex gap-1 overflow-x-auto no-scrollbar">
                {tabs.map((tab) => {
                    const isActive = activeTab === tab.id;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={cn(
                                "px-8 py-3 rounded-t-xl text-sm font-semibold transition-all relative min-w-[100px]",
                                isActive
                                    ? "bg-blue-950 text-white shadow-sm z-10"
                                    : "bg-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                            )}
                        >
                            {tab.label}
                            {/* Optional: Add close icon if tabs are dynamic */}
                        </button>
                    );
                })}
            </div>

            {onAddTab && (
                <div className="pb-2 pl-4">
                    <Button variant="primary" size="sm" onClick={onAddTab} className="bg-blue-900 rounded-full px-6 shadow-lg shadow-blue-900/20">
                        Add T
                    </Button>
                </div>
            )}
        </div>
    );
};
