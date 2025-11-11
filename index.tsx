import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { Clock, Users, CheckCircle, Award, Sparkles, Shield, Zap, Globe, Star, TrendingUp, ArrowRight } from 'lucide-react';

function LandingPage() {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [viewersCount, setViewersCount] = useState(27);
  const [membersCount] = useState(142);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    let countdownEndTime = localStorage.getItem('countdownEndTime');
    if (!countdownEndTime || +countdownEndTime < new Date().getTime()) {
      countdownEndTime = String(new Date().getTime() + 24 * 60 * 60 * 1000);
      localStorage.setItem('countdownEndTime', countdownEndTime);
    }

    const calculateTimeLeft = () => {
        const difference = +countdownEndTime - new Date().getTime();
        if (difference > 0) {
            return {
                hours: Math.floor(difference / (1000 * 60 * 60)),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        }
        return { hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);

    const viewerTimer = setInterval(() => {
      setViewersCount(prev => Math.max(15, Math.min(45, prev + Math.floor(Math.random() * 7) - 3)));
    }, 4500);

    const popupTimer = setTimeout(() => {
      setShowPopup(true);
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(viewerTimer);
      clearTimeout(popupTimer);
    };
  }, []);

  const courses = [
    { name: 'ArcGIS Pro', value: 73, icon: '🗺️', level: 'Avanzado' },
    { name: 'QGIS', value: 47, icon: '🌍', level: 'Avanzado' },
    { name: 'SIG con IA + ChatGPT Plus', value: 99, icon: '🤖', level: 'Avanzado', featured: true },
    { name: 'Google Earth Engine', value: 47, icon: '🛰️', level: 'Avanzado' },
    { name: 'Google Colab Geoespacial', value: 44, icon: '📊', level: 'Avanzado' }
  ];

  const benefits = [
    { icon: <Zap className="w-6 h-6" />, title: 'Mentorías VIP Semanales', desc: 'Sesiones en vivo con expertos' },
    { icon: <Users className="w-6 h-6" />, title: 'Comunidad Exclusiva', desc: 'Networking con profesionales' },
    { icon: <Award className="w-6 h-6" />, title: 'Certificación Internacional', desc: 'Por cada curso completado' },
    { icon: <TrendingUp className="w-6 h-6" />, title: 'Acceso Vitalicio', desc: 'Contenido actualizado siempre' }
  ];

  const testimonials = [
    { name: 'Carlos Valenzuela', role: 'Ingeniero Geógrafo', text: 'La mejor inversión de mi carrera. El curso de IA con SIG me abrió puertas que no imaginaba.', rating: 5 },
    { name: 'Mariana Rojas', role: 'Bióloga y Analista GIS', text: 'Pasé de cero a procesar imágenes satelitales en semanas. La comunidad es increíblemente activa.', rating: 5 },
    { name: 'Javier Fernández', role: 'Estudiante de Doctorado', text: 'El acceso vitalicio es un tesoro. Vuelvo a las clases constantemente para repasar conceptos.', rating: 5 }
  ];

  const handleCTA = () => {
    window.open('https://pay.hotmart.com/W101912418N?off=x4asccy2', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      {showPopup && (
        <div className="fixed top-20 right-4 bg-gradient-to-r from-amber-500 to-orange-600 p-4 rounded-lg shadow-2xl z-50 animate-bounce max-w-xs">
          <button onClick={() => setShowPopup(false)} className="absolute top-1 right-2 text-white font-bold">×</button>
          <p className="text-sm font-bold">🔥 ¡Última oportunidad!</p>
          <p className="text-xs mt-1">¡La oferta termina en {timeLeft.hours}h {timeLeft.minutes}m!</p>
        </div>
      )}

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="inline-block bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-6 animate-pulse">
            🔥 OFERTA ÚNICA DE CIERRE DE AÑO 🔥
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Domina los <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Sistemas de Información Geográfica</span> e <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Inteligencia Artificial</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-4 text-gray-300">
            Accede a 5 Cursos Completos + Mentorías VIP + Comunidad Exclusiva
          </p>
          
          <div className="flex items-center justify-center gap-4 mb-8 flex-wrap">
            <div className="bg-red-600/90 px-4 py-2 rounded-lg font-bold line-through text-gray-300">
              $800+ USD
            </div>
            <ArrowRight className="w-6 h-6" />
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3 rounded-lg text-3xl font-bold shadow-xl">
              $97 USD
            </div>
            <div className="bg-amber-500 text-black px-3 py-1 rounded-full text-sm font-bold">
              ¡AHORRA 85%!
            </div>
          </div>
          
          <button onClick={handleCTA} className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-4 rounded-full text-xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300 mb-8">
            ¡Quiero Unirme Ahora! <Sparkles className="inline ml-2 group-hover:rotate-12 transition-transform" />
          </button>
          
          <div className="flex items-center justify-center gap-6 text-sm flex-wrap">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur">
              <Users className="w-5 h-5 text-green-400" />
              <span>👥 <strong>{viewersCount}</strong> personas viendo ahora</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur">
              <CheckCircle className="w-5 h-5 text-green-400" />
              <span>✅ <strong>{membersCount}</strong> miembros ya se unieron</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-red-600 to-orange-600 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-4">
            <Clock className="w-8 h-8 inline mr-2" />
            <span className="text-2xl font-bold">⏰ ¡La Oferta Termina en Menos de 24 Horas!</span>
          </div>
          <div className="flex justify-center gap-4 flex-wrap">
            {[{ label: 'Horas', value: timeLeft.hours }, { label: 'Minutos', value: timeLeft.minutes }, { label: 'Segundos', value: timeLeft.seconds }].map((item) => (
              <div key={item.label} className="bg-white/20 backdrop-blur rounded-lg p-4 min-w-[80px] text-center">
                <div className="text-4xl font-bold">{String(item.value).padStart(2, '0')}</div>
                <div className="text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>
          <p className="text-center mt-4 text-lg font-semibold">
            ⚠️ Oferta válida hasta agotar cupos o que el contador llegue a cero.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">
            🎓 5 Cursos Avanzados Incluidos
          </h2>
          <p className="text-center text-gray-400 mb-12 text-lg">
            Valor total: <span className="line-through">$800+ USD</span> → <span className="text-green-400 font-bold">¡INCLUIDO en tu membresía!</span>
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.name} className={`bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 border-2 ${course.featured ? 'border-amber-500 shadow-2xl shadow-amber-500/50' : 'border-slate-600'} hover:scale-105 transition-transform duration-300`}>
                {course.featured && <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-3 py-1 rounded-full text-xs font-bold inline-block mb-3">⭐ DESTACADO</div>}
                <div className="text-5xl mb-4">{course.icon}</div>
                <h3 className="text-xl font-bold mb-2">{course.name}</h3>
                <div className="flex items-center justify-between mb-3"><span className="bg-blue-600/30 px-3 py-1 rounded text-sm">{course.level}</span><span className="text-gray-400 line-through">${course.value} USD</span></div>
                <div className="bg-green-600/20 border border-green-500 rounded-lg px-3 py-2 text-green-400 font-semibold text-center">✅ Incluido en Membresía</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">💎 Beneficios Exclusivos</h2>
          <p className="text-center text-gray-400 mb-12 text-lg">Más allá de los cursos, obtén acceso premium a:</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="bg-gradient-to-br from-blue-900/50 to-purple-900/50 rounded-xl p-6 text-center hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-300 border border-blue-500/30">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">{benefit.icon}</div>
                <h3 className="font-bold text-lg mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-slate-800 to-slate-900">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">⭐ Lo Que Dicen Nuestros Miembros</h2>
          <p className="text-center text-gray-400 mb-12">Únete a cientos de profesionales que ya transformaron su carrera</p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="bg-slate-800 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-colors">
                <div className="flex mb-3">{[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />)}</div>
                <p className="text-gray-300 mb-4 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center font-bold text-xl">{testimonial.name.charAt(0)}</div>
                  <div><div className="font-bold">{testimonial.name}</div><div className="text-sm text-gray-400">{testimonial.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-emerald-900/50 to-green-900/50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Shield className="w-20 h-20 mx-auto mb-6 text-green-400" />
          <h2 className="text-3xl font-bold mb-4">🛡️ Garantía de Satisfacción Total</h2>
          <p className="text-xl text-gray-300 mb-4">Tienes <span className="text-green-400 font-bold">7 días completos</span> para probar la membresía</p>
          <p className="text-gray-400">Si no estás 100% satisfecho, te devolvemos tu dinero sin preguntas. Es nuestra forma de demostrarte que confiamos en la calidad de nuestro contenido.</p>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">🎯 No Dejes Pasar Esta Oportunidad Única</h2>
          <p className="text-xl text-gray-300 mb-8">Por primera y última vez este año, accede a TODO por solo $97 USD</p>
          <p className="text-amber-400 font-semibold text-lg mb-8 max-w-3xl mx-auto bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
            IMPORTANTE: El precio de la membresía subirá el próximo año. ¡Esta es tu última oportunidad para asegurar acceso vitalicio a este precio único!
          </p>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-8 mb-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-4">✅ Incluye Todo Esto:</h3>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              {['5 Cursos Profesionales Completos', 'Mentorías VIP Semanales en Vivo', 'Acceso a ChatGPT Plus ($20/mes valor)', 'Comunidad Exclusiva GIS + IA', 'Certificación Internacional por Curso', 'Actualizaciones Constantes', 'Acceso Vitalicio', 'Garantía de 7 Días'].map((item) => (
                <div key={item} className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" /><span>{item}</span></div>
              ))}
            </div>
          </div>
          <button onClick={handleCTA} className="group bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-12 py-6 rounded-full text-2xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300 mb-4">
            Únete Ahora por Solo $97 USD
            <ArrowRight className="inline ml-2 group-hover:translate-x-2 transition-transform" />
          </button>
          <p className="text-sm text-gray-400">🔒 Pago seguro | ⚡ Acceso inmediato | 🛡️ Garantía de 7 días</p>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-400">
          <div className="mb-4"><Globe className="w-8 h-8 inline mr-2" /><span className="text-xl font-bold text-white">GeoSpace Academy</span></div>
          <div className="flex justify-center gap-6 mb-4 text-sm flex-wrap">
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
          <p className="text-sm">© 2025 GeoSpace Academy. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <LandingPage />
  </React.StrictMode>
);