import { GraduationCap, BookOpen, Download, ExternalLink } from 'lucide-react';

export default function Education() {
    const scholarships = [
        { title: "Nana Nyarko Excellence Grant", amount: "$5,000", deadline: "Aug 30, 2024", type: "Undergraduate" },
        { title: "STEM Future Leaders", amount: "$10,000", deadline: "Sep 15, 2024", type: "Postgraduate" },
        { title: "Heritage Arts Scholarship", amount: "$2,500", deadline: "Rolling", type: "Vocational" },
    ];

    const resources = [
        { title: "Family History Archives (PDF)", size: "4.2 MB" },
        { title: "Financial Literacy Guide 2024", size: "1.8 MB" },
        { title: "Global Networking Directory", size: "3.5 MB" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg pb-20">
            {/* Hero */}
            <div className="bg-royal-gold text-white py-16 text-center">
                <div className="max-w-7xl mx-auto px-4">
                    <GraduationCap size={64} className="mx-auto mb-6 opacity-90" />
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Education Hub</h1>
                    <p className="text-xl max-w-2xl mx-auto opacity-90 font-light">
                        Investing in the minds that will shape our future. Access scholarships, research, and learning materials.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10">

                {/* Scholarships Section */}
                <div className="bg-white dark:bg-charcoal-gray rounded-xl shadow-lg p-8 mb-12 border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-serif font-bold text-charcoal-gray dark:text-soft-white">Available Scholarships</h2>
                        <button className="text-royal-gold font-bold hover:underline">View All</button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {scholarships.map((item, idx) => (
                            <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded-lg p-6 hover:shadow-md transition-shadow dark:bg-midnight-navy/30">
                                <span className="inline-block px-3 py-1 bg-royal-gold/10 text-royal-gold text-xs font-bold rounded-full mb-4">
                                    {item.type}
                                </span>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                                <div className="flex justify-between items-center text-sm text-gray-500 dark:text-gray-400 mb-6">
                                    <span>Up to {item.amount}</span>
                                    <span>Due: {item.deadline}</span>
                                </div>
                                <button className="w-full py-2 border-2 border-royal-gold text-royal-gold font-bold rounded-lg hover:bg-royal-gold hover:text-white transition-colors">
                                    Apply Now
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Digital Library */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-white dark:bg-charcoal-gray rounded-xl shadow-lg p-8 border border-gray-100 dark:border-gray-800">
                        <h2 className="text-2xl font-serif font-bold text-charcoal-gray dark:text-soft-white mb-6 flex items-center">
                            <BookOpen className="mr-3 text-royal-gold" /> Digital Library
                        </h2>
                        <div className="space-y-4">
                            {resources.map((res, idx) => (
                                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-midnight-navy/50 rounded-lg hover:bg-gray-100 dark:hover:bg-midnight-navy transition-colors">
                                    <div className="flex items-center">
                                        <div className="p-2 bg-white dark:bg-charcoal-gray rounded-md shadow-sm mr-4 text-gray-500">
                                            <BookOpen size={20} />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900 dark:text-white">{res.title}</p>
                                            <p className="text-xs text-gray-500">{res.size}</p>
                                        </div>
                                    </div>
                                    <button className="text-gray-400 hover:text-royal-gold transition-colors">
                                        <Download size={20} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-royal-gold/10 dark:bg-royal-gold/5 rounded-xl p-8 flex flex-col justify-center items-center text-center border-2 border-dashed border-royal-gold/30">
                        <h3 className="text-2xl font-serif font-bold text-royal-gold mb-4">Submit Your Thesis</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-sm">
                            Completed a Master's or PhD? Contribute your research to the family knowledge vault.
                        </p>
                        <button className="px-6 py-3 bg-royal-gold text-white font-bold rounded-full hover:bg-deep-gold shadow-lg transition-colors flex items-center">
                            Upload Work <ExternalLink size={18} className="ml-2" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
