
import React from 'react';
import { StarIcon } from './icons';


const testimonials = [
    {
        name: 'Carlos Valenzuela',
        title: 'Ingeniero Geógrafo',
        quote: 'La mejor inversión de mi carrera. El curso de IA con SIG me abrió puertas que no imaginaba. El soporte en las mentorías es de primer nivel.',
        avatar: 'https://picsum.photos/seed/carlos/100/100'
    },
    {
        name: 'Mariana Rojas',
        title: 'Bióloga y Analista GIS',
        quote: 'Pasé de cero a procesar imágenes satelitales en semanas. La comunidad es increíblemente activa y siempre hay alguien dispuesto a ayudar.',
        avatar: 'https://picsum.photos/seed/mariana/100/100'
    },
    {
        name: 'Javier Fernández',
        title: 'Estudiante de Doctorado',
        quote: 'El acceso vitalicio es un tesoro. Vuelvo a las clases constantemente para repasar conceptos. El contenido es claro, práctico y siempre actualizado.',
        avatar: 'https://picsum.photos/seed/javier/100/100'
    }
];

const TestimonialsSection: React.FC = () => {
    return (
        <section className="py-20 sm:py-28">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold">No solo lo decimos nosotros</h2>
                    <p className="mt-4 text-lg text-slate-300">Más de 140 profesionales ya están transformando sus carreras con la membresía.</p>
                </div>

                <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 flex flex-col">
                            <div className="flex text-amber-400 mb-4">
                                {[...Array(5)].map((_, i) => <StarIcon key={i} className="h-5 w-5" />)}
                            </div>
                            <p className="text-slate-300 flex-grow">"{testimonial.quote}"</p>
                            <div className="flex items-center mt-6">
                                <img src={testimonial.avatar} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
                                <div className="ml-4">
                                    <p className="font-bold text-white">{testimonial.name}</p>
                                    <p className="text-sm text-slate-400">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TestimonialsSection;
