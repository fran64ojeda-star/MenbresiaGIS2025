
import React from 'react';
import { AcademicCapIcon, ArrowPathIcon, CertificateIcon, ChatBubbleLeftRightIcon, SparklesIcon, UsersIcon } from './icons';


const benefits = [
    {
        icon: <AcademicCapIcon className="h-8 w-8 text-green-400" />,
        title: 'Acceso Vitalicio a Cursos',
        description: 'Aprende a tu ritmo con acceso para siempre a todas las clases grabadas y materiales.'
    },
    {
        icon: <SparklesIcon className="h-8 w-8 text-green-400" />,
        title: 'Mentorías VIP Semanales',
        description: 'Resuelve tus dudas en vivo con expertos y acelera tu aprendizaje cada semana.'
    },
    {
        icon: <UsersIcon className="h-8 w-8 text-green-400" />,
        title: 'Comunidad Exclusiva GIS + IA',
        description: 'Conecta con profesionales, comparte proyectos y colabora en nuestra red privada.'
    },
    {
        icon: <CertificateIcon className="h-8 w-8 text-green-400" />,
        title: 'Certificación Internacional',
        description: 'Obtén un certificado con validez internacional por cada curso que completes.'
    },
    {
        icon: <ChatBubbleLeftRightIcon className="h-8 w-8 text-green-400" />,
        title: 'Incluye ChatGPT Plus',
        description: 'Acceso a la herramienta de IA más potente como parte del curso de SIG con IA.'
    },
    {
        icon: <ArrowPathIcon className="h-8 w-8 text-green-400" />,
        title: 'Actualizaciones Constantes',
        description: 'Recibe todas las nuevas clases, cursos y herramientas que agreguemos sin costo adicional.'
    }
];

const BenefitsSection: React.FC = () => {
    return (
        <section className="py-20 sm:py-28">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold">Todo lo que necesitas para ser un <span className="text-green-400">Experto Geoespacial</span></h2>
                    <p className="mt-4 text-lg text-slate-300">No solo son cursos, es un ecosistema completo de aprendizaje y crecimiento profesional.</p>
                </div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700 hover:border-green-400/50 hover:-translate-y-1 transition-all duration-300">
                            <div className="flex items-center justify-center bg-slate-700/50 h-16 w-16 rounded-full">
                                {benefit.icon}
                            </div>
                            <h3 className="mt-6 text-xl font-bold text-white">{benefit.title}</h3>
                            <p className="mt-2 text-slate-400">{benefit.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BenefitsSection;
