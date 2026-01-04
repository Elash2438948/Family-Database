import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
    return (
        <div className="bg-gray-50 dark:bg-dark-bg min-h-screen py-16 px-4">
            <div className="max-w-4xl mx-auto bg-white dark:bg-charcoal-gray rounded-2xl shadow-xl overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                    {/* Info Section */}
                    <div className="p-10 bg-royal-gold text-white">
                        <h2 className="text-3xl font-serif font-bold mb-6">Get in Touch</h2>
                        <p className="mb-8 opacity-90">
                            Have questions about family history, events, or the portal? Reach out to the secretariat.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <Mail size={24} />
                                <span>support@nanapokuafamily.com</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <Phone size={24} />
                                <span>+233-XXX-XXX-XXX</span>
                            </div>
                            <div className="flex items-center space-x-4">
                                <MapPin size={24} />
                                <span>Nana Pokua Family Secretariat,<br />Kumasi, Ghana</span>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <div className="p-10">
                        <form className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                                <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy focus:ring-2 focus:ring-royal-gold outline-none" placeholder="Your Name" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
                                <input type="email" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy focus:ring-2 focus:ring-royal-gold outline-none" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
                                <textarea rows="4" className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy focus:ring-2 focus:ring-royal-gold outline-none" placeholder="How can we help?"></textarea>
                            </div>
                            <button type="button" className="w-full py-3 bg-charcoal-gray dark:bg-white text-white dark:text-charcoal-gray font-bold rounded-lg hover:opacity-90 transition-opacity">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
