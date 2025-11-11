
import React from 'react';
import CtaButton from './CtaButton';

const FinalCtaSection: React.FC = () => {
    return (
        <section className="py-20 sm:py-28">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-slate-400 max-w-4xl mx-auto">
                    🎯 No dejes pasar esta <span className="text-green-400">oportunidad única</span> del año
                </h2>
                <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-2xl mx-auto">
                    El precio volverá a subir y esta oferta no se repetirá. Asegura tu acceso vitalicio ahora y comienza a construir el futuro profesional que deseas.
                </p>
                <div className="mt-10">
                    <CtaButton 
                        text="ÚNETE AHORA POR SOLO 117 USD"
                        subtext="Incluye todos los cursos, mentorías y comunidad"
                        href="#compra"
                    />
                </div>
                 <p className="mt-4 text-sm text-slate-400">Acceso inmediato tras el pago. Garantía de 7 días.</p>
            </div>
        </section>
    );
};

export default FinalCtaSection;
