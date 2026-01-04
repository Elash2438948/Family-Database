import { BookOpen, Briefcase, TrendingUp, MapPin } from 'lucide-react';
import Carousel from '../components/Carousel';
import HubCard from '../components/HubCard';

export default function Home() {
    return (
        <>
            <Carousel />

            {/* About / Heritage Section */}
            <section className="relative py-24 bg-gradient-to-b from-white to-cream-beige dark:from-dark-bg dark:to-midnight-navy overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-5 pointer-events-none">
                    <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-royal-gold blur-3xl"></div>
                    <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-royal-gold blur-3xl"></div>
                </div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="inline-block py-1 px-3 border border-royal-gold/30 rounded-full text-royal-gold uppercase tracking-widest font-bold text-xs mb-4 bg-white/50 dark:bg-black/50 backdrop-blur-sm">
                        Our Legacy
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mt-2 mb-8 text-charcoal-gray dark:text-soft-white">
                        A Legacy of <span className="text-royal-gold">Unity</span> and <span className="text-royal-gold">Progress</span>
                    </h2>
                    <div className="max-w-4xl mx-auto bg-white/60 dark:bg-midnight-navy/60 backdrop-blur-md p-8 rounded-2xl border border-white/20 dark:border-white/10 shadow-xl">
                        <p className="text-xl text-gray-700 dark:text-gray-200 font-light leading-relaxed mb-8">
                            "The Nana Pokua Family Heritage Portal is a luxurious, secure, and intelligent digital ecosystem designed to preserve our history, manage global assets, and foster the growth of future generations."
                        </p>
                        <div className="flex justify-center items-center space-x-2">
                            <div className="h-[1px] w-12 bg-royal-gold"></div>
                            <div className="w-2 h-2 rounded-full bg-royal-gold"></div>
                            <div className="h-[1px] w-12 bg-royal-gold"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hubs Grid */}
            <section className="py-24 bg-white dark:bg-dark-bg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-serif font-bold text-charcoal-gray dark:text-soft-white">
                            Explore the Ecosystem
                        </h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-4">
                            Access tools and resources to empower your journey.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <HubCard
                            title="Education Hub"
                            description="Access scholarships, learning materials, and research to fuel your academic growth."
                            icon={BookOpen}
                            to="/education"
                        />
                        <HubCard
                            title="Job Hub"
                            description="Find career opportunities, internships, and professional development resources."
                            icon={Briefcase}
                            to="/jobs"
                        />
                        <HubCard
                            title="Finance Hub"
                            description="Monitor family contributions, donations, and financial analytics in real-time."
                            icon={TrendingUp}
                            to="/finance"
                        />
                        <HubCard
                            title="Asset Tracking"
                            description="View global family properties, lands, and investments on an interactive map."
                            icon={MapPin}
                            to="/assets"
                        />
                    </div>
                </div>
            </section>
        </>
    );
}
