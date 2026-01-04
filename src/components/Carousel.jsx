import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import familyBg from '/Images/Family.jpg';

const slides = [
    {
        image: familyBg,
        title: "Preserving Heritage, Empowering Generations",
        subtitle: "Honoring generations of strength, unity, and legacy.",
        cta: "Explore Lineage"
    },
    {
        image: familyBg, // Using same image for now, can be swapped later
        title: "Building a Prosperous Future",
        subtitle: "Connecting family assets and opportunities globally.",
        cta: "View Assets"
    },
    {
        image: familyBg,
        title: "Unity is Strength",
        subtitle: "Together we achieve more through education and support.",
        cta: "Join the Hub"
    }
];

export default function Carousel() {
    const [current, setCurrent] = useState(0);

    const prev = () => setCurrent((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
    const next = () => setCurrent((curr) => (curr === slides.length - 1 ? 0 : curr + 1));

    useEffect(() => {
        const slideInterval = setInterval(next, 6000);
        return () => clearInterval(slideInterval);
    }, []);

    return (
        <div className="relative w-full h-[600px] overflow-hidden group">
            {/* Slides */}
            <div
                className="flex transition-transform duration-700 ease-in-out h-full"
                style={{ transform: `translateX(-${current * 100}%)` }}
            >
                {slides.map((slide, index) => (
                    <div key={index} className="w-full flex-shrink-0 relative h-full">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 transform scale-105"
                            style={{ backgroundImage: `url(${slide.image})` }}
                        >
                            <div className="absolute inset-0 bg-black/40 dark:bg-black/60"></div>
                        </div>

                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                            <div className="max-w-4xl opacity-0 animate-fade-in-up"
                                style={{ animationDelay: '0.3s', animationFillMode: 'forwards' }}>
                                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white drop-shadow-xl mb-6 tracking-wide">
                                    {slide.title}
                                </h2>
                                <p className="text-xl md:text-2xl text-gray-200 mb-8 font-light max-w-2xl mx-auto">
                                    {slide.subtitle}
                                </p>
                                <button className="px-8 py-3 bg-royal-gold hover:bg-white text-white hover:text-royal-gold font-bold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                                    {slide.cta}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Controls */}
            <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronLeft size={32} />
            </button>
            <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
            >
                <ChevronRight size={32} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${current === i ? "bg-royal-gold w-8" : "bg-white/50 hover:bg-white"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
