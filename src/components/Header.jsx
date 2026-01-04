import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, Search, User, Sun, Moon, LogOut } from 'lucide-react';
import logo from '/Images/Logo.png';

const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Dashboard', href: '/dashboard' }, // Protected
    { name: 'Family Tree', href: '/family-tree' },
    { name: 'Education Hub', href: '/education' },
    { name: 'Job Hub', href: '/jobs' },
    { name: 'Finance Hub', href: '/finance' },
    { name: 'Assets', href: '/assets' },
    { name: 'Contact Us', href: '/contact' },
];

export default function Header({ theme, toggleTheme }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const confirmLogout = () => {
        logout();
        setShowLogoutConfirm(false);
        navigate('/');
    };

    return (
        <>
            <header className="relative z-50 shadow-md">
                {/* Background Overlay */}
                <div className="absolute inset-0 z-0 bg-family-overlay opacity-30 pointer-events-none"></div>

                {/* Main Header Content */}
                <div className="relative z-10 bg-white/90 dark:bg-charcoal-gray/95 backdrop-blur-sm transition-colors duration-300">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center h-20">
                            {/* Logo */}
                            <Link to="/" className="flex-shrink-0 flex items-center">
                                <img className="h-12 w-12 rounded-full border-2 border-royal-gold" src={logo} alt="Nana Pokua Family" />
                                <span className="ml-3 font-serif font-bold text-xl text-charcoal-gray dark:text-soft-white hidden lg:block">
                                    Nana Pokua Family
                                </span>
                            </Link>

                            {/* Desktop Navigation */}
                            <nav className="hidden md:flex space-x-6">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className="text-sm font-medium text-charcoal-gray dark:text-soft-white hover:text-royal-gold dark:hover:text-royal-gold transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                ))}
                            </nav>

                            {/* Utilities */}
                            <div className="hidden md:flex items-center space-x-4">
                                <button className="text-charcoal-gray dark:text-soft-white hover:text-royal-gold transition-colors">
                                    <Search className="h-5 w-5" />
                                </button>
                                <button onClick={toggleTheme} className="text-charcoal-gray dark:text-soft-white hover:text-royal-gold transition-colors">
                                    {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                                </button>

                                {user ? (
                                    <>
                                        <button className="text-charcoal-gray dark:text-soft-white hover:text-royal-gold transition-colors">
                                            <Bell className="h-5 w-5" />
                                        </button>
                                        <div className="flex items-center space-x-2 border-l border-gray-300 dark:border-gray-600 pl-4">
                                            <span className="text-sm font-bold text-royal-gold">{user.name}</span>
                                            <button
                                                onClick={() => setShowLogoutConfirm(true)}
                                                className="text-charcoal-gray dark:text-soft-white hover:text-red-500 transition-colors"
                                                title="Logout"
                                            >
                                                <LogOut className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex items-center space-x-2 border-l border-gray-300 dark:border-gray-600 pl-4">
                                        <Link to="/login" className="text-sm font-medium text-charcoal-gray dark:text-soft-white hover:text-royal-gold">
                                            Login
                                        </Link>
                                        <Link to="/register" className="px-4 py-2 bg-royal-gold text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-deep-gold transition-colors shadow-md">
                                            Sign Up
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Mobile menu button */}
                            <div className="flex items-center md:hidden space-x-4">
                                <button onClick={toggleTheme} className="text-charcoal-gray dark:text-soft-white hover:text-royal-gold transition-colors">
                                    {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                                </button>
                                <button
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="text-charcoal-gray dark:text-soft-white hover:text-royal-gold focus:outline-none"
                                >
                                    {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    {mobileMenuOpen && (
                        <div className="md:hidden bg-white dark:bg-charcoal-gray border-t border-gray-200 dark:border-gray-700">
                            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.href}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-charcoal-gray dark:text-soft-white hover:text-royal-gold dark:hover:text-royal-gold hover:bg-gray-50 dark:hover:bg-midnight-navy"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {item.name}
                                    </Link>
                                ))}

                                {!user ? (
                                    <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex flex-col space-y-2 px-3">
                                        <Link to="/login" className="w-full text-center py-2 border border-royal-gold text-royal-gold rounded-lg font-bold" onClick={() => setMobileMenuOpen(false)}>
                                            Login
                                        </Link>
                                        <Link to="/register" className="w-full text-center py-2 bg-royal-gold text-white rounded-lg font-bold" onClick={() => setMobileMenuOpen(false)}>
                                            Sign Up
                                        </Link>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => {
                                            setMobileMenuOpen(false);
                                            setShowLogoutConfirm(true);
                                        }}
                                        className="w-full text-left px-3 py-2 text-red-500 font-bold hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md"
                                    >
                                        Logout
                                    </button>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </header>

            {/* Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white dark:bg-charcoal-gray rounded-2xl shadow-2xl max-w-sm w-full p-6 border border-gray-200 dark:border-gray-700 transform scale-100 transition-all">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20 mb-6">
                            <LogOut className="h-8 w-8 text-red-600 dark:text-red-400" />
                        </div>
                        <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-2">
                            Confirm Logout
                        </h3>
                        <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
                            Are you sure you want to end your session? You will need to login again to access family hubs.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setShowLogoutConfirm(false)}
                                className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-white font-bold rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmLogout}
                                className="w-full py-3 bg-red-500 text-white font-bold rounded-lg hover:bg-red-600 shadow-md transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
