
import React from 'react';

const courses = [
    {
        name: 'Curso de ArcGIS Pro',
        value: '73 USD',
        image: 'https://picsum.photos/seed/arcgis/600/400'
    },
    {
        name: 'Curso de QGIS Profesional',
        value: '47 USD',
        image: 'https://picsum.photos/seed/qgis/600/400'
    },
    {
        name: 'Curso de SIG con Inteligencia Artificial',
        value: 'Invaluable',
        image: 'https://picsum.photos/seed/ai/600/400'
    },
    {
        name: 'Curso de Google Earth Engine',
        value: '47 USD',
        image: 'https://picsum.photos/seed/gee/600/400'
    },
    {
        name: 'Curso de Google Colab para Análisis Geoespacial',
        value: '44 USD',
        image: 'https://picsum.photos/seed/colab/600/400'
    },
    {
        name: '¡Y Todos los Futuros Cursos!',
        value: 'Gratis',
        image: 'https://picsum.photos/seed/future/600/400'
    }
];

const CoursesSection: React.FC = () => {
    return (
        <section className="py-20 sm:py-28 bg-slate-900/60">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold">Acceso Completo a la Biblioteca de Cursos <span className="text-green-400">(+800 USD en Valor)</span></h2>
                    <p className="mt-4 text-lg text-slate-300">Recibes acceso inmediato y vitalicio a toda nuestra suite de especialización profesional.</p>
                </div>
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course) => (
                        <div key={course.name} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 group transition-all duration-300 hover:shadow-2xl hover:shadow-green-500/10">
                            <div className="relative">
                                <img src={course.image} alt={course.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                                <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                                    INCLUIDO
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-lg font-bold text-white">{course.name}</h3>
                                <p className="text-sm text-slate-400 mt-2">Valor individual: <span className="line-through">{course.value}</span></p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CoursesSection;

