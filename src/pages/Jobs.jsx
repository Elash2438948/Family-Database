import { Briefcase, Users, Search, ArrowRight } from 'lucide-react';

export default function Jobs() {
    const jobs = [
        { title: "Senior Architect", company: "Koda Construction (Family Owned)", location: "Accra, Ghana", type: "Full-time" },
        { title: "Investment Analyst Intern", company: "Gold Coast Securities", location: "Remote", type: "Internship" },
        { title: "Farm Manager", company: "Nyarko Agro Ventures", location: "Kumasi, Ghana", type: "Contract" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg pb-20">
            {/* Hero */}
            <div className="bg-charcoal-gray text-white py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-royal-gold/10"></div>
                <div className="relative max-w-7xl mx-auto px-4 z-10">
                    <Briefcase size={64} className="mx-auto mb-6 text-royal-gold" />
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Job & Career Hub</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-80 font-light">
                        Connecting family talent with opportunities. Discover roles, find mentors, and grow your career.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Job Board */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-serif font-bold text-charcoal-gray dark:text-soft-white">Latest Opportunities</h2>
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search roles..."
                                    className="pl-10 pr-4 py-2 rounded-full border border-gray-300 dark:border-gray-600 dark:bg-midnight-navy text-sm focus:ring-2 focus:ring-royal-gold outline-none"
                                />
                                <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                            </div>
                        </div>

                        <div className="space-y-4">
                            {jobs.map((job, idx) => (
                                <div key={idx} className="bg-white dark:bg-charcoal-gray p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-royal-gold/50 transition-colors group">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-royal-gold transition-colors">{job.title}</h3>
                                            <p className="text-gray-600 dark:text-gray-400 font-medium mt-1">{job.company}</p>
                                            <div className="flex space-x-4 mt-3 text-sm text-gray-500">
                                                <span>{job.location}</span>
                                                <span className="w-1 h-1 rounded-full bg-gray-300 mt-2"></span>
                                                <span>{job.type}</span>
                                            </div>
                                        </div>
                                        <button className="px-4 py-2 bg-gray-100 dark:bg-midnight-navy text-gray-700 dark:text-gray-300 font-bold rounded-lg text-sm hover:bg-royal-gold hover:text-white transition-colors">
                                            View details
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full py-4 text-center text-royal-gold font-bold uppercase tracking-widest hover:bg-royal-gold/5 rounded-xl transition-colors border border-dashed border-royal-gold/30">
                            View All 12 Openings
                        </button>
                    </div>

                    {/* Mentorship Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white dark:bg-charcoal-gray p-8 rounded-xl shadow-lg border-t-4 border-royal-gold">
                            <div className="flex items-center mb-6">
                                <Users size={32} className="text-royal-gold mr-3" />
                                <h3 className="text-xl font-serif font-bold text-charcoal-gray dark:text-soft-white">Mentorship Program</h3>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                Unlock your potential by connecting with experienced family leaders in your field.
                            </p>

                            <div className="space-y-3">
                                <button className="w-full py-3 bg-royal-gold text-white font-bold rounded-lg hover:bg-deep-gold shadow-md transition-colors">
                                    Find a Mentor
                                </button>
                                <button className="w-full py-3 bg-transparent border-2 border-charcoal-gray dark:border-gray-500 text-charcoal-gray dark:text-white font-bold rounded-lg hover:bg-gray-50 dark:hover:bg-midnight-navy transition-colors">
                                    Become a Mentor
                                </button>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-royal-gold to-deep-gold rounded-xl p-8 text-white text-center">
                            <h3 className="text-xl font-bold mb-2">Post a Job</h3>
                            <p className="text-white/80 text-sm mb-6">Looking for trusted talent? Hire from within the family.</p>
                            <button className="px-6 py-2 bg-white text-royal-gold font-bold rounded-full hover:bg-gray-100 transition-colors inline-flex items-center">
                                Post Opportunity <ArrowRight size={16} className="ml-2" />
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
}
