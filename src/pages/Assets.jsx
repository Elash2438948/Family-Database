import { MapPin, Home, Building, Ruler } from 'lucide-react';
import familyBg from '/Images/Family.jpg'; // Reusing placeholder, ideally use specific property images

export default function Assets() {
    const properties = [
        { title: "Ancestral Home (Abusua Fie)", type: "Residential", location: "Kumasi, Ashanti Region", status: "Active Heritage", size: "2 Plots" },
        { title: "Cocoa Farms", type: "Agricultural", location: "Sunyani, Brong Ahafo", status: "Operational", size: "50 Acres" },
        { title: "Accra Commercial Complex", type: "Commercial", location: "East Legon, Acca", status: "Leased", size: "4 Storeys" },
        { title: "Koda Heights Lands", type: "Land Bank", location: "Aburi, Eastern Region", status: "Development Phase", size: "10 Acres" },
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg pb-20">
            <div className="bg-charcoal-gray text-white py-12 border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-serif font-bold">Asset Tracking</h1>
                        <p className="opacity-70 mt-1">Monitoring our legacy and global footprint.</p>
                    </div>
                    <div className="mt-4 md:mt-0 flex space-x-4">
                        <button className="px-5 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition-colors text-sm font-bold">View World Map</button>
                        <button className="px-5 py-2 bg-royal-gold text-white rounded-lg hover:bg-deep-gold transition-colors text-sm font-bold">Register New Asset</button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((prop, idx) => (
                        <div key={idx} className="bg-white dark:bg-charcoal-gray rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 dark:border-gray-800">
                            {/* Image Area */}
                            <div className="h-48 bg-gray-200 relative overflow-hidden">
                                <img src={familyBg} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    {prop.status}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="flex items-center text-xs font-bold text-royal-gold uppercase tracking-widest mb-2">
                                    {prop.type === 'Residential' ? <Home size={14} className="mr-1" /> :
                                        prop.type === 'Commercial' ? <Building size={14} className="mr-1" /> :
                                            <Ruler size={14} className="mr-1" />}
                                    {prop.type}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{prop.title}</h3>

                                <div className="flex items-start text-gray-500 dark:text-gray-400 text-sm mb-6">
                                    <MapPin size={16} className="mr-1 mt-0.5 flex-shrink-0" />
                                    {prop.location}
                                </div>

                                <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-600 dark:text-gray-300">Size: {prop.size}</span>
                                    <button className="text-royal-gold font-bold text-sm hover:underline">View Details</button>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* New Asset Card */}
                    <div className="bg-gray-100 dark:bg-midnight-navy/50 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-700 flex flex-col items-center justify-center p-8 text-center min-h-[400px] hover:bg-gray-200 dark:hover:bg-midnight-navy transition-colors cursor-pointer group">
                        <div className="w-16 h-16 bg-white dark:bg-charcoal-gray rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
                            <div className="text-4xl text-gray-400 font-light">+</div>
                        </div>
                        <h3 className="text-lg font-bold text-gray-600 dark:text-gray-300">Add Property</h3>
                        <p className="text-sm text-gray-500 max-w-xs mt-2">Register a new land, building, or business entity to the family database.</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
