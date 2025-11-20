import React from 'react';
import { Award, TrendingUp, Briefcase, Network } from 'lucide-react';

const Experience: React.FC = () => {
  const experiences = [
    {
      icon: <Award className="w-6 h-6" />,
      title: "خبرة في إدارة وتنظيم الأنشطة الطلابية",
      desc: "تنظيم فعاليات ناجحة وإدارة فرق طلابية متنوعة."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "المشاركة في تدريبات متخصصة",
      desc: "اكتساب مهارات أساسية في التسويق، ريادة الأعمال، وإدارة المشاريع الناشئة."
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      title: "العمل في مجالات التعليم والتوظيف",
      desc: "فهم عميق لاحتياجات القطاع التعليمي ومتطلبات سوق العمل."
    },
    {
      icon: <Network className="w-6 h-6" />,
      title: "بناء علاقات مع جهات أكاديمية",
      desc: "شبكة علاقات واسعة مع شركات تدريب وجهات تعليمية تدعم تنفيذ المشروع."
    }
  ];

  return (
    <div className="py-20 bg-brand-dark border-t border-brand-light/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Image Section */}
          <div className="w-full lg:w-1/2">
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl">
               <div className="absolute inset-0 bg-brand-primary/40 z-10 hover:bg-transparent transition-colors duration-500"></div>
               <img 
                 src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000" 
                 alt="Team meeting" 
                 className="w-full h-full object-cover"
               />
               <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-brand-dark to-transparent z-20">
                  <p className="text-white font-bold text-lg">فريق عمل شغوف ومؤهل</p>
               </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-accent mb-12 leading-tight">
              الخبرات السابقة
              <br />
              <span className="text-white text-2xl md:text-3xl">المؤهلة لتأسيس المشروع</span>
            </h2>

            <div className="space-y-8">
              {experiences.map((item, index) => (
                <div key={index} className="flex gap-4 items-start">
                   <div className="flex-shrink-0 mt-1 w-10 h-10 rounded-lg bg-brand-light/20 flex items-center justify-center text-brand-accent border border-brand-light/30">
                      {item.icon}
                   </div>
                   <div>
                      <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Experience;