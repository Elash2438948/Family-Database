import familyBg from '/Images/Family.jpg';

export default function About() {
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg pb-20">
            {/* Hero */}
            <div className="relative h-[400px] flex items-center justify-center text-center text-white">
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${familyBg})` }}
                >
                    <div className="absolute inset-0 bg-black/60"></div>
                </div>
                <div className="relative z-10 max-w-4xl px-4">
                    <span className="text-royal-gold uppercase tracking-widest font-bold text-sm mb-4 block">Who We Are</span>
                    <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Honoring Our Past, Building Our Future</h1>
                    <p className="text-xl opacity-90 font-light max-w-2xl mx-auto">
                        The Nana Pokua Family Heritage Portal is dedicated to preserving the rich history of our lineage while empowering current and future generations.
                    </p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20">
                <div className="bg-white dark:bg-charcoal-gray rounded-xl shadow-xl p-10 border border-gray-100 dark:border-gray-800 text-center">
                    <h2 className="text-3xl font-serif font-bold text-charcoal-gray dark:text-soft-white mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                        To unite the Nana Pokua family across the globe, fostering a community rooted in love, respect, and mutual support. We aim to leverage our collective strength to provide educational opportunities, financial security, and cultural preservation for all members.
                    </p>
                    <div className="w-24 h-1 bg-royal-gold mx-auto mt-8"></div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-charcoal-gray dark:text-soft-white mb-4">A Legacy of Leadership</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                            Tracing our roots back to the Ashanti Kingdom, our ancestors have always been pillars of their community. From Opanyin Kofi Agyeman to the matriarchs who established our three main branches, leadership and service are in our blood.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            Today, we continue this tradition through modern governance, ensuring that every voice is heard and every member represents the values of the Nana Pokua family with dignity.
                        </p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gray-200 dark:bg-midnight-navy h-48 rounded-lg"></div>
                        <div className="bg-gray-200 dark:bg-midnight-navy h-48 rounded-lg mt-8"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
