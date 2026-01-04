import { Construction } from 'lucide-react';

export default function PlaceholderPage({ title, description }) {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-dark-bg text-center">
            <div className="p-6 rounded-full bg-royal-gold/10 text-royal-gold mb-6 animate-pulse">
                <Construction size={64} />
            </div>
            <h1 className="text-4xl font-serif font-bold text-charcoal-gray dark:text-soft-white mb-4">
                {title}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
                {description}
            </p>
            <div className="mt-8">
                <button className="px-6 py-2 bg-royal-gold text-white rounded-full font-bold uppercase tracking-wider hover:bg-deep-gold transition-colors">
                    Get Notified
                </button>
            </div>
        </div>
    );
}
