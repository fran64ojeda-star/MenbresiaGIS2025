
import React, { useState } from 'react';

const StickyBanner: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    return (
        <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-3 z-50 shadow-lg animate-fade-in-down">
            <div className="container mx-auto flex items-center justify-between gap-4 px-6">
                <p className="text-sm sm:text-base font-semibold text-center flex-grow">
                    <span className="hidden md:inline">🔥 ¡Oferta de Cierre de Año!</span> Accede a Todo por solo <span className="font-extrabold">$117 USD</span>. ¡Termina pronto!
                </p>
                <a href="#compra" className="hidden sm:inline-block bg-white text-green-600 text-sm font-bold px-4 py-2 rounded-md hover:bg-gray-200 transition-colors">
                    Unirme Ahora
                </a>
                <button onClick={() => setIsVisible(false)} className="text-white hover:bg-white/20 rounded-full p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
             <style>{`
                @keyframes fade-in-down {
                    0% {
                        opacity: 0;
                        transform: translateY(-100%);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in-down {
                    animation: fade-in-down 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default StickyBanner;
