import { Facebook, Twitter, Youtube, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-pearl-white dark:bg-midnight-navy border-t border-royal-gold/30">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Family Info */}
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-xl font-serif font-bold text-royal-gold mb-4">Nana Pokua Family</h3>
                        <p className="text-charcoal-gray dark:text-gray-300 italic mb-4">
                            "Preserving Heritage, Empowering Generations."
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Nana Pokua Family Secretariat<br />
                            Kumasi, Ghana<br />
                            +233-XXX-XXX-XXX<br />
                            support@nanapokuafamily.com
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-bold text-charcoal-gray dark:text-soft-white uppercase tracking-wider mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-base text-gray-500 dark:text-gray-400 hover:text-royal-gold">About Us</Link></li>
                            <li><Link to="/privacy" className="text-base text-gray-500 dark:text-gray-400 hover:text-royal-gold">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="text-base text-gray-500 dark:text-gray-400 hover:text-royal-gold">Terms of Service</Link></li>
                            <li><Link to="/contact" className="text-base text-gray-500 dark:text-gray-400 hover:text-royal-gold">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Social Media */}
                    <div>
                        <h4 className="text-sm font-bold text-charcoal-gray dark:text-soft-white uppercase tracking-wider mb-4">
                            Connect With Us
                        </h4>
                        <div className="flex space-x-6">
                            <a href="#" className="text-gray-500 hover:text-royal-gold"><Facebook className="h-6 w-6" /></a>
                            <a href="#" className="text-gray-500 hover:text-royal-gold"><Twitter className="h-6 w-6" /></a>
                            <a href="#" className="text-gray-500 hover:text-royal-gold"><Youtube className="h-6 w-6" /></a>
                            <a href="#" className="text-gray-500 hover:text-royal-gold"><Instagram className="h-6 w-6" /></a>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-8 flex justify-between items-center text-sm text-gray-400">
                    <p>&copy; 2025 Nana Pokua Family Heritage Portal. All Rights Reserved.</p>
                    <p>Version 1.0.0</p>
                </div>
            </div>
        </footer>
    );
}
