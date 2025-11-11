
import React from 'react';
import { ShieldCheckIcon } from './icons';

const GuaranteeSection: React.FC = () => {
    return (
        <section className="py-16 bg-slate-900/60">
            <div className="container mx-auto px-6">
                <div className="bg-slate-800 border-2 border-dashed border-slate-600 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-shrink-0">
                        <ShieldCheckIcon className="h-24 w-24 text-green-400"/>
                    </div>
                    <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-white">Tu Inversión está 100% Segura</h3>
                        <p className="mt-2 text-lg text-slate-300">
                            Prueba la membresía sin riesgo alguno. Si en los primeros <span className="font-bold text-green-400">7 días</span> sientes que no es para ti, te devolvemos el 100% de tu dinero sin hacer preguntas. Tu satisfacción es nuestra máxima prioridad.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GuaranteeSection;
