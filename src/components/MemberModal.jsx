import { X, User, Briefcase, MapPin } from 'lucide-react';

export default function MemberModal({ member, onClose }) {
    if (!member) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-charcoal-gray rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden border border-royal-gold/30">
                <div className="relative h-32 bg-royal-gold">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 p-1 bg-black/20 text-white rounded-full hover:bg-black/40 transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="relative px-6 pb-6">
                    <div className="absolute -top-12 left-6">
                        <div className="w-24 h-24 rounded-full border-4 border-white dark:border-charcoal-gray bg-gray-200 flex items-center justify-center overflow-hidden">
                            <User size={40} className="text-gray-400" />
                        </div>
                    </div>

                    <div className="mt-14">
                        <h3 className="text-xl font-serif font-bold text-charcoal-gray dark:text-soft-white">
                            {member.name}
                        </h3>
                        <span className="inline-block px-2 py-1 mt-1 text-xs font-bold text-royal-gold bg-royal-gold/10 rounded-full uppercase tracking-wide">
                            {member.attributes?.role || 'Family Member'}
                        </span>

                        <div className="mt-6 space-y-4">
                            {member.attributes?.branch && (
                                <div className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                                    <MapPin size={16} className="mr-2 mt-0.5 text-royal-gold" />
                                    <span>{member.attributes.branch}</span>
                                </div>
                            )}
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                                <Briefcase size={16} className="mr-2 text-royal-gold" />
                                <span>Occupation Info (Placeholder)</span>
                            </div>
                        </div>

                        <div className="mt-8 pt-4 border-t border-gray-100 dark:border-gray-700">
                            <button className="w-full py-2 bg-charcoal-gray dark:bg-royal-gold/20 text-white dark:text-royal-gold font-bold rounded-lg hover:opacity-90 transition-opacity text-sm">
                                View Full Profile
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
