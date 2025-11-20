import React from 'react';
import { Handshake, Target, ArrowRightCircle } from 'lucide-react';

const Conclusion: React.FC = () => {
  return (
    <div className="py-24 bg-brand-primary relative overflow-hidden">
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
       
       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
         <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">الخاتمة والدعوة إلى التنفيذ</h2>
         
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
               <Target className="w-12 h-12 text-brand-accent mx-auto mb-4" />
               <h3 className="text-xl font-bold text-white mb-2">الهدف من المشروع</h3>
               <p className="text-brand-muted">بناء مجتمع متكامل يدعم الطلاب والخريجين في مسيرتهم.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors transform scale-105 shadow-xl z-10">
               <Handshake className="w-12 h-12 text-brand-accent mx-auto mb-4" />
               <h3 className="text-xl font-bold text-white mb-2">دعوة للشراكة</h3>
               <p className="text-brand-muted">ندعوكم للاستثمار ودعم تنفيذ المشروع لتحقيق أهدافه السامية.</p>
            </div>

            <div className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
               <ArrowRightCircle className="w-12 h-12 text-brand-accent mx-auto mb-4" />
               <h3 className="text-xl font-bold text-white mb-2">الخطوات القادمة</h3>
               <p className="text-brand-muted">جاهزون لتوضيح خطة العمل التنفيذية والبدء فوراً.</p>
            </div>
         </div>

         <div className="inline-block">
           <button className="bg-brand-accent text-brand-primary px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-brand-accent/50 transition-shadow hover:scale-105 transform duration-200 flex items-center gap-2">
              <span>تواصل معنا الآن</span>
              <Handshake className="w-5 h-5" />
           </button>
         </div>
       </div>
    </div>
  );
};

export default Conclusion;