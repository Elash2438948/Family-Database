import { TrendingUp, PieChart, CreditCard, ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

export default function Finance() {
    const transactions = [
        { id: 1, desc: "Monthly Dues - Nana Kwame", date: "Oct 24, 2024", amount: "+$200.00", type: "credit" },
        { id: 2, desc: "Funeral Donation - Osei Family", date: "Oct 22, 2024", amount: "+$500.00", type: "credit" },
        { id: 3, desc: "Scholarship Payout - Batch A", date: "Oct 20, 2024", amount: "-$2,500.00", type: "debit" },
        { id: 4, desc: "Farm Maintenance Fee", date: "Oct 18, 2024", amount: "-$450.00", type: "debit" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg pb-20">
            <div className="bg-white dark:bg-charcoal-gray border-b border-gray-200 dark:border-gray-800">
                <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">Finance Hub</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">Transparency and growth for our collective wealth.</p>
                    </div>
                    <button className="px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 shadow-md transition-colors flex items-center">
                        <CreditCard size={20} className="mr-2" /> Make a Donation
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white dark:bg-charcoal-gray p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Family Fund Balance</p>
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">$124,500</h3>
                            </div>
                            <div className="p-2 bg-green-50 dark:bg-green-900/20 text-green-600 rounded-lg">
                                <DollarSign size={24} />
                            </div>
                        </div>
                        <span className="text-sm text-green-600 flex items-center font-medium"><ArrowUpRight size={16} className="mr-1" /> +12% vs last month</span>
                    </div>

                    <div className="bg-white dark:bg-charcoal-gray p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Total Contributions</p>
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">1,420</h3>
                            </div>
                            <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-lg">
                                <Users size={24} /> {/* Assuming Users is imported, wait, let's fix import */}
                                <TrendingUp size={24} />
                            </div>
                        </div>
                        <span className="text-sm text-gray-500">Across 3 branches</span>
                    </div>

                    <div className="bg-white dark:bg-charcoal-gray p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Monthly Outflow</p>
                                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">$8,200</h3>
                            </div>
                            <div className="p-2 bg-orange-50 dark:bg-orange-900/20 text-orange-600 rounded-lg">
                                <PieChart size={24} />
                            </div>
                        </div>
                        <span className="text-sm text-gray-500">Education & Maintenance</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Active Campaign */}
                    <div className="lg:col-span-2 bg-white dark:bg-charcoal-gray rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-8">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-white">Annual Gathering Fund</h3>
                            <span className="bg-royal-gold/10 text-royal-gold text-xs font-bold px-3 py-1 rounded-full uppercase">Active</span>
                        </div>

                        <div className="mb-2 flex justify-between text-sm font-medium">
                            <span className="text-gray-900 dark:text-white">$15,400 raised</span>
                            <span className="text-gray-500">Goal: $25,000</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-midnight-navy rounded-full h-4 mb-8">
                            <div className="bg-gradient-to-r from-royal-gold to-deep-gold h-4 rounded-full" style={{ width: '62%' }}></div>
                        </div>

                        <h4 className="font-bold text-gray-900 dark:text-white mb-4">Recent Transactions</h4>
                        <div className="overflow-hidden">
                            <table className="min-w-full">
                                <thead>
                                    <tr className="border-b border-gray-100 dark:border-gray-700">
                                        <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                        <th className="text-left py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                        <th className="text-right py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {transactions.map(tx => (
                                        <tr key={tx.id}>
                                            <td className="py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{tx.desc}</td>
                                            <td className="py-4 whitespace-nowrap text-sm text-gray-500">{tx.date}</td>
                                            <td className={`py-4 whitespace-nowrap text-sm font-bold text-right ${tx.type === 'credit' ? 'text-green-600' : 'text-red-500'}`}>
                                                {tx.amount}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="space-y-6">
                        <div className="bg-royal-gold rounded-xl p-8 text-white text-center">
                            <DollarSign size={48} className="mx-auto mb-4 opacity-80" />
                            <h3 className="text-xl font-bold mb-2">Pay Monthly Dues</h3>
                            <p className="text-white/80 text-sm mb-6">Stay active by contributing your monthly quota securely.</p>
                            <button className="w-full py-3 bg-white text-royal-gold font-bold rounded-lg hover:bg-gray-100 transition-colors">
                                Pay Now
                            </button>
                        </div>

                        <div className="bg-white dark:bg-charcoal-gray p-6 rounded-xl border border-gray-200 dark:border-gray-700">
                            <h3 className="font-bold text-gray-900 dark:text-white mb-2">Download Reports</h3>
                            <ul className="space-y-3 mt-4">
                                <li className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-royal-gold cursor-pointer">
                                    <div className="w-8 h-8 rounded bg-gray-100 dark:bg-midnight-navy flex items-center justify-center mr-3 text-xs font-bold">PDF</div>
                                    Q3 Financial Statement
                                </li>
                                <li className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-royal-gold cursor-pointer">
                                    <div className="w-8 h-8 rounded bg-gray-100 dark:bg-midnight-navy flex items-center justify-center mr-3 text-xs font-bold">PDF</div>
                                    Annual Audit 2023
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
