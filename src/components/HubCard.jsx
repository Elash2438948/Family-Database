import { ArrowRight } from 'lucide-react';

export default function HubCard({ title, description, icon: Icon, to, color = "text-royal-gold" }) {
    return (
        <div className="group relative bg-white dark:bg-charcoal-gray rounded-xl shadow-lg hover:shadow-2xl hover:shadow-royal-gold/10 transition-all duration-500 p-8 flex flex-col items-center text-center border border-gray-100 dark:border-gray-800 hover:border-royal-gold cursor-pointer overflow-hidden transform hover:-translate-y-1">
            {/* Hover Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-royal-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

            <div className={`p-5 rounded-full bg-royal-gold/5 dark:bg-midnight-navy mb-6 group-hover:bg-royal-gold group-hover:text-white transition-all duration-300 ${color}`}>
                <Icon size={36} />
            </div>

            <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-soft-white mb-2 group-hover:text-royal-gold transition-colors">
                {title}
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-grow">
                {description}
            </p>

            <a
                href={to}
                className="inline-flex items-center text-sm font-semibold text-royal-gold hover:text-deep-gold tracking-wide uppercase"
            >
                Explore Hub <ArrowRight className="ml-1 w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </a>
        </div>
    );
}
