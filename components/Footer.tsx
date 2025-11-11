
import React from 'react';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-950/50 border-t border-slate-800 py-8">
            <div className="container mx-auto px-6 text-center text-slate-400 text-sm">
                <p>&copy; {currentYear} Geo-Innovate Academy. Todos los derechos reservados.</p>
                <div className="mt-4 flex justify-center gap-6">
                    <a href="#politicas" className="hover:text-white transition-colors">Políticas de Privacidad</a>
                    <a href="#terminos" className="hover:text-white transition-colors">Términos de Servicio</a>
                    <a href="#contacto" className="hover:text-white transition-colors">Contacto</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
