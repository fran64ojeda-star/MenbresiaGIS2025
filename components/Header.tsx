
import React from 'react';
import CtaButton from './CtaButton';

const Header: React.FC = () => {
    return (
        <header className="relative overflow-hidden pt-24 pb-20 sm:pt-32 sm:pb-28 text-center bg-gray-900/50">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-slate-900 to-green-900/30 animate-[gradient-xy_20s_ease_infinite]"></div>
             <style>{`
                @keyframes gradient-xy {
                    0%, 100% {
                        background-size: 400% 400%;
                        background-position: 0% 50%;
                    }
                    50% {
                        background-size: 200% 200%;
                        background-position: 100% 50%;
                    }
                }
            `}</style>
            <div className="relative z-10 container mx-auto px-6">
                <div className="bg-green-400/10 border border-green-400/30 text-green-300 text-sm font-semibold rounded-full px-4 py-2 inline-block mb-4">
                    OFERTA DE CIERRE DE AÑO
                </div>
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 max-w-4xl mx-auto">
                    <span className="text-green-400">🔥 ¡Última Oportunidad del Año!</span> Accede a la Membresía GIS + IA con Todos los Cursos
                </h1>
                <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                    Por primera y última vez, obtén acceso <span className="font-bold text-white">vitalicio</span> a TODO por un pago único. Ahorra más del 80% y transforma tu carrera profesional hoy.
                </p>
                <div className="mt-10">
                    <CtaButton 
                        text="¡QUIERO UNIRME AHORA!"
                        subtext="PAGO ÚNICO DE $117 USD"
                        href="#compra"
                    />
                </div>
                <p className="mt-4 text-sm text-slate-400">Garantía de 7 días de satisfacción total.</p>
            </div>
        </header>
    );
};

export default Header;
