
import React from 'react';

interface CtaButtonProps {
    text: string;
    subtext: string;
    href: string;
}

const CtaButton: React.FC<CtaButtonProps> = ({ text, subtext, href }) => {
    return (
        <a 
            href={href} 
            className="inline-block group"
        >
            <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold rounded-lg p-1 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(45,212,191,0.5)]">
                <div className="bg-slate-900/80 backdrop-blur-sm rounded-md px-8 py-4 transition-colors duration-300 group-hover:bg-transparent">
                     <span className="text-xl md:text-2xl tracking-wider">{text}</span>
                     <span className="block text-xs uppercase text-green-300 font-semibold tracking-widest mt-1">{subtext}</span>
                </div>
            </div>
        </a>
    );
};

export default CtaButton;
