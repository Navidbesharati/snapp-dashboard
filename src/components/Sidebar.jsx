import { LayoutDashboard, LogOut, Menu, Settings, Users } from "lucide-react";
import { useState } from "react";


export default function Sidebar({ activeTab, setActiveTab, onLogout }) {
    const [isOpen, setIsOpen] = useState(true);

    const menuItems = [
        { id: 'dashboard', label: 'داشبورد', icon: LayoutDashboard },
        { id: 'promoters', label: 'بازاریابان', icon: Users },
        { id: 'settings', label: 'تنظیمات', icon: Settings },
    ];

    return (
        <aside
            className={`${isOpen ? 'w-64' : 'w-20'} bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 transition-all duration-300 flex flex-col h-full`}
        >
            <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                {isOpen && <span className="font-bold text-xl text-blue-600">پنل مدیریت</span>}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"
                >
                    <Menu size={20} />
                </button>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;

                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive
                                ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                                }`}
                        >
                            <Icon size={20} />
                            {isOpen && <span>{item.label}</span>}
                        </button>
                    );
                })}
            </nav>


            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                    <LogOut size={20} />
                    {isOpen && <span>خروج</span>}
                </button>
            </div>
        </aside>
    );
}