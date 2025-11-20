import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
         <div className="absolute inset-0 bg-gradient-to-r from-brand-primary via-brand-primary/90 to-transparent md:to-brand-primary/40 z-10"></div>
         <img 
           src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2000" 
           alt="Students gathering" 
           className="w-full h-full object-cover object-center"
         />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-right pt-20 md:pt-0">
          <div className="inline-block px-4 py-1 mb-4 border border-brand-accent/50 rounded-full bg-brand-dark/30 backdrop-blur-sm">
            <span className="text-brand-accent text-sm font-medium">فكرة مشروع ريادي</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-white">
            منصة متكاملة
            <br />
            <span className="text-brand-accent">للطلاب والخريجين</span>
          </h1>
          <p className="text-xl md:text-2xl text-brand-muted mb-8 font-light">
            نربط التعليم بسوق العمل، ونبني مجتمعاً تفاعلياً للنمو والتطور.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
             <button onClick={() => document.getElementById('problem')?.scrollIntoView({behavior:'smooth'})} className="px-8 py-4 bg-brand-accent text-brand-primary font-bold rounded-xl hover:bg-white transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
               اكتشف المزيد
             </button>
             <div className="flex items-center gap-2 px-4">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-accent">
                   <img src="https://ui-avatars.com/api/?name=Ahmed+Azzazy&background=random" alt="Ahmed Azzazy" />
                </div>
                <span className="text-sm font-medium text-brand-muted">by Ahmed Azzazy</span>
             </div>
          </div>
        </div>

        {/* Spacer for Image visibility on desktop */}
        <div className="w-full md:w-1/2 h-full min-h-[300px] md:min-h-screen"></div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <ArrowDown className="text-white/50 w-8 h-8" />
      </div>
    </div>
  );
};

export default Hero;