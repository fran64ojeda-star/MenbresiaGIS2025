
import React, { useState, useEffect } from 'react';

const FomoSection: React.FC = () => {
    const calculateTimeLeft = () => {
        const year = new Date().getFullYear();
        const difference = +new Date(`${year}-12-31T23:59:59`) - +new Date();
        let timeLeft: { [key: string]: number } = {};

        if (difference > 0) {
            timeLeft = {
                días: Math.floor(difference / (1000 * 60 * 60 * 24)),
                horas: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutos: Math.floor((difference / 1000 / 60) % 60),
                segundos: Math.floor((difference / 1000) % 60),
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
    const [viewers, setViewers] = useState(27);
    const [members, setMembers] = useState(142);

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    useEffect(() => {
        const interval = setInterval(() => {
            setViewers(prev => Math.max(20, prev + Math.floor(Math.random() * 5) - 2));
            setMembers(prev => prev + (Math.random() > 0.8 ? 1 : 0));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    const timerComponents = Object.keys(timeLeft).map((interval, i) => {
        if (!timeLeft[interval] && timeLeft[interval] !== 0) {
            return null;
        }
        return (
            <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white bg-white/10 rounded-lg p-3">
                    {String(timeLeft[interval]).padStart(2, '0')}
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">{interval}</div>
            </div>
        );
    });

    return (
        <section className="bg-slate-900/50 py-12">
            <div className="container mx-auto px-6">
                <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="flex-1 text-center lg:text-left">
                        <h3 className="text-2xl font-bold text-green-400">¡La oferta termina pronto!</h3>
                        <p className="text-slate-300">Válida solo hasta agotar cupos o cierre del año.</p>
                    </div>
                    <div className="flex gap-3 items-center">
                        {timerComponents.length ? timerComponents : <span>¡La oferta ha terminado!</span>}
                    </div>
                    <div className="flex-1 flex flex-col md:flex-row gap-4 justify-center lg:justify-end text-center lg:text-right">
                        <div className="bg-slate-700/50 p-3 rounded-lg text-sm">
                            <span className="font-bold text-white">👥 {viewers} personas</span> están viendo esta oferta.
                        </div>
                        <div className="bg-slate-700/50 p-3 rounded-lg text-sm">
                            <span className="font-bold text-white">✅ {members} miembros</span> ya se unieron.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FomoSection;
