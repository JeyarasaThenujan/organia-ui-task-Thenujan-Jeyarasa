import React from 'react';
import { Bell, User } from 'lucide-react';

export const Header = () => {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-10 w-full">
            {/* Breadcrumbs & Title */}
            <div className="flex flex-col justify-center">
                <h1 className="text-lg font-bold text-gray-900 leading-tight">Main Title</h1>
                <div className="flex items-center text-xs text-gray-500 mt-0.5">
                    <span>Main</span>
                    <span className="mx-1 text-gray-300">&gt;</span>
                    <span className="text-gray-900 font-medium">Sub</span>
                </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
                <div className="h-6 w-[1px] bg-gray-200"></div>

                <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-8 h-8 rounded-full bg-blue-900 flex items-center justify-center text-white shadow-sm ring-2 ring-gray-100">
                        <User size={16} />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 hidden sm:block">John Smith</span>
                </div>
            </div>
        </header>
    );
};
