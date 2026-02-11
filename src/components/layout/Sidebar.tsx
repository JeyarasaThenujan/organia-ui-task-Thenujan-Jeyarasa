"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    Menu,
    ShoppingCart,
    Users,
    Settings,
    List,
    Truck,
    Box,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

interface SidebarProps {
    isCollapsed: boolean;
    toggleSidebar: () => void;
}

const navItems = [
    { name: "Home", href: "/", icon: LayoutDashboard },
    { name: "Menu 2", href: "/menu2", icon: List },
    { name: "Menu 3", href: "/menu3", icon: Truck },
    { name: "Menu 4", href: "/menu4", icon: Users },
    { name: "Menu 5", href: "/menu5", icon: Box },
    { name: "Menu 6", href: "/menu6", icon: ShoppingCart },
    { name: "Menu 7", href: "/menu7", icon: Settings },
    { name: "Menu 8", href: "/menu8", icon: Menu },
];

export const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, toggleSidebar }) => {
    const pathname = usePathname();

    return (
        <aside
            className={cn(
                "h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-300 relative z-20",
                isCollapsed ? "w-20" : "w-64"
            )}
        >
            {/* Logo Area */}
            <div className="h-16 flex items-center justify-center border-b border-gray-200">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-blue-900 rounded-md flex items-center justify-center">
                        <div className="grid grid-cols-2 gap-0.5">
                            <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
                            <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
                            <div className="w-2.5 h-2.5 bg-white rounded-sm"></div>
                            <div className="w-2.5 h-2.5 bg-white opacity-50 rounded-sm"></div>
                        </div>
                    </div>
                    {!isCollapsed && <span className="font-bold text-xl text-gray-800">Logo</span>}
                </div>
            </div>

            {/* Toggle Button (Desktop) */}
            <button
                onClick={toggleSidebar}
                className="absolute -right-3 top-20 bg-white border border-gray-200 rounded-full p-1 shadow-sm hover:bg-gray-50 hidden md:flex"
            >
                {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </button>

            {/* Navigation Links */}
            <nav className="flex-1 overflow-y-auto py-4">
                <ul className="space-y-1 px-2">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.href}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-3 rounded-lg transition-colors group relative",
                                        isActive
                                            ? "bg-blue-50 text-blue-700"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                                        isCollapsed && "justify-center"
                                    )}
                                >
                                    <item.icon
                                        size={22}
                                        className={cn(isActive ? "text-blue-700" : "text-gray-500 group-hover:text-gray-700")}
                                    />
                                    {!isCollapsed && <span className="font-medium text-sm">{item.name}</span>}

                                    {/* Tooltip for collapsed state */}
                                    {isCollapsed && (
                                        <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50 pointer-events-none transition-opacity">
                                            {item.name}
                                        </div>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Footer / User (Optional) */}
            <div className="p-4 border-t border-gray-200">
                {/* Content here if needed */}
            </div>
        </aside>
    );
};
