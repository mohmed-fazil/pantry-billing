import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Settings, FileText, BarChart3, Coffee } from 'lucide-react';

const Layout = () => {
    const navItems = [
        { name: 'Make Bill', path: '/make-bill', icon: FileText },
        { name: 'Pantry Config', path: '/pantry-config', icon: Settings },
        { name: 'Summary & Reports', path: '/summary-reports', icon: BarChart3 },
    ];

    return (
        <div className="flex h-screen bg-ios-bg dark:bg-ios-darkbg text-ios-text dark:text-ios-darktext">
            {/* Sidebar sidebar */}
            <aside className="w-64 flex-shrink-0 bg-ios-card dark:bg-ios-darkcard border-r border-ios-gray-300 dark:border-ios-darkgray-500 hidden md:flex flex-col">
                <div className="p-6 flex items-center space-x-3">
                    <div className="bg-gradient-to-br from-ios-blue to-ios-purple p-2 rounded-xl text-white shadow-ios-sm">
                        <Coffee size={24} />
                    </div>
                    <h1 className="text-xl font-bold tracking-tight">Office Pantry</h1>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive
                                    ? 'bg-ios-blue text-white shadow-ios-sm font-semibold'
                                    : 'text-ios-gray-200 dark:text-ios-darkgray-200 hover:bg-ios-gray-600 dark:hover:bg-ios-darkgray-400 font-medium'
                                }`
                            }
                        >
                            <item.icon size={20} />
                            <span>{item.name}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <Outlet />
            </main>

            {/* Mobile Bottom Tab Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-ios-card dark:bg-ios-darkcard border-t border-ios-gray-300 dark:border-ios-darkgray-500 pb-safe shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-50">
                <div className="flex justify-around items-center px-2 py-3">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center p-2 rounded-xl min-w-[4rem] transition-colors ${isActive
                                    ? 'text-ios-blue'
                                    : 'text-ios-gray-200 dark:text-ios-darkgray-200'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon size={24} className={isActive ? 'mb-1 stroke-[2.5px]' : 'mb-1'} />
                                    <span className="text-[10px] font-medium">{item.name}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>
            </nav>
        </div>
    );
};

export default Layout;
