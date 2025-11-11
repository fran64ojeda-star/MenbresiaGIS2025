
import React from 'react';
import Header from './components/Header';
import FomoSection from './components/FomoSection';
import BenefitsSection from './components/BenefitsSection';
import CoursesSection from './components/CoursesSection';
import TestimonialsSection from './components/TestimonialsSection';
import GuaranteeSection from './components/GuaranteeSection';
import FinalCtaSection from './components/FinalCtaSection';
import StickyBanner from './components/StickyBanner';
import Footer from './components/Footer';

const App: React.FC = () => {
    return (
        <div className="bg-slate-900 overflow-x-hidden">
            <StickyBanner />
            <Header />
            <main>
                <FomoSection />
                <BenefitsSection />
                <CoursesSection />
                <TestimonialsSection />
                <GuaranteeSection />
                <FinalCtaSection />
            </main>
            <Footer />
        </div>
    );
};

export default App;
