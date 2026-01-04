import { useAuth } from '../context/AuthContext';
import { TrendingUp, Users, MapPin, DollarSign, Activity, Calendar } from 'lucide-react';

export default function Dashboard() {
    const { user } = useAuth();

    const stats = [
        { title: 'Total Assets', value: '124', icon: MapPin, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
        { title: 'Family Members', value: '1,240', icon: Users, color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
        { title: 'Total Revenue', value: '$840k', icon: DollarSign, color: 'text-royal-gold', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
        { title: 'Active Projects', value: '12', icon: Activity, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    ];

    const activities = [
        { user: 'Kwame Mensah', action: 'added a new property', time: '2 hours ago' },
        { user: 'Abena Osei', action: 'posted a job opportunity', time: '5 hours ago' },
        { user: 'System', action: 'monthly financial report generated', time: '1 day ago' },
        { user: 'Kofi Annan', action: 'updated family tree', time: '2 days ago' },
    ];

    return (
        <div className="bg-gray-50 dark:bg-dark-bg min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Welcome Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-serif font-bold text-charcoal-gray dark:text-soft-white">
                        Dashboard
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Welcome back, <span className="font-bold text-royal-gold">{user?.name}</span>. Here's what's happening today.
                    </p>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white dark:bg-charcoal-gray rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                                    <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-full ${stat.bg} ${stat.color}`}>
                                    <stat.icon size={24} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Chart Area (Placeholder) */}
                    <div className="lg:col-span-2 bg-white dark:bg-charcoal-gray rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <h3 className="text-lg font-bold text-charcoal-gray dark:text-soft-white mb-6 flex items-center">
                            <TrendingUp className="mr-2 text-royal-gold" size={20} />
                            Financial Overview
                        </h3>
                        <div className="h-64 bg-gray-50 dark:bg-midnight-navy/50 rounded-lg flex items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 dark:border-gray-700">
                            Chart Visualization Placeholder
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white dark:bg-charcoal-gray rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                        <h3 className="text-lg font-bold text-charcoal-gray dark:text-soft-white mb-6 flex items-center">
                            <Calendar className="mr-2 text-royal-gold" size={20} />
                            Recent Activity
                        </h3>
                        <div className="space-y-6">
                            {activities.map((item, index) => (
                                <div key={index} className="flex items-start space-x-3 border-b border-gray-100 dark:border-gray-800 pb-4 last:border-0 last:pb-0">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-royal-gold flex-shrink-0"></div>
                                    <div>
                                        <p className="text-sm text-gray-800 dark:text-gray-200">
                                            <span className="font-semibold">{item.user}</span> {item.action}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
