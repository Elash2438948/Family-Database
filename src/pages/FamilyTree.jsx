import { useState } from 'react';
import { familyData } from '../data/familyData';
import TreeChart from '../components/TreeChart';
import MemberModal from '../components/MemberModal';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';

export default function FamilyTree() {
    const [selectedMember, setSelectedMember] = useState(null);

    const handleNodeClick = (nodeDatum) => {
        setSelectedMember(nodeDatum);
    };

    const handleCloseModal = () => {
        setSelectedMember(null);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-dark-bg py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-serif font-bold text-charcoal-gray dark:text-soft-white">
                        Family Lineage
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                        Explore the generations of the Nana Pokua Family. Click on any member to view their details.
                    </p>
                </div>

                <div className="relative">
                    {/* Controls Overlay (Visual only for now as d3-tree handles zoom internally, but we can add external controls later) */}
                    <div className="absolute top-4 right-4 z-10 flex flex-col space-y-2">
                        <button className="p-2 bg-white dark:bg-charcoal-gray text-gray-700 dark:text-gray-200 rounded-md shadow-md hover:bg-gray-50 dark:hover:bg-midnight-navy border border-gray-200 dark:border-gray-700">
                            <ZoomIn size={20} />
                        </button>
                        <button className="p-2 bg-white dark:bg-charcoal-gray text-gray-700 dark:text-gray-200 rounded-md shadow-md hover:bg-gray-50 dark:hover:bg-midnight-navy border border-gray-200 dark:border-gray-700">
                            <ZoomOut size={20} />
                        </button>
                        <button className="p-2 bg-white dark:bg-charcoal-gray text-gray-700 dark:text-gray-200 rounded-md shadow-md hover:bg-gray-50 dark:hover:bg-midnight-navy border border-gray-200 dark:border-gray-700">
                            <Maximize size={20} />
                        </button>
                    </div>

                    <TreeChart data={familyData} onNodeClick={handleNodeClick} />
                </div>

                {/* Legend */}
                <div className="mt-8 flex justify-center space-x-8">
                    <div className="flex items-center">
                        <div className="w-4 h-4 rounded-full bg-royal-gold mr-2"></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">Female</span>
                    </div>
                    <div className="flex items-center">
                        <div className="w-4 h-4 rounded-full bg-charcoal-gray mr-2 border border-gray-300 dark:border-gray-500"></div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">Male</span>
                    </div>
                </div>

                <MemberModal member={selectedMember} onClose={handleCloseModal} />
            </div>
        </div>
    );
}
