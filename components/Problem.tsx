import React from 'react';
import { BookX, Users, CalendarOff, Briefcase } from 'lucide-react';

const Problem: React.FC = () => {
  const problems = [
    {
      icon: <BookX className="w-6 h-6" />,
      text: "صعوبة الوصول إلى مصادر تعليمية موثوقة بأسعار مناسبة",
      description: "يعاني الطلاب من تشتت المصادر وارتفاع تكاليف الدورات التدريبية."
    },
    {
      icon: <Users className="w-6 h-6" />,
      text: "غياب بيئة تفاعلية لتبادل المعرفة بين الطلاب",
      description: "لا توجد منصة مركزية تمكن الطلاب من الاستفادة من خبرات زملائهم المتفوقين."
    },
    {
      icon: <CalendarOff className="w-6 h-6" />,
      text: "نقص الدعم والتوجيه في تنظيم الأنشطة الطلابية",
      description: "تواجه الأندية الطلابية صعوبات لوجستية وتسويقية في تنظيم فعالياتها."
    },
    {
      icon: <Briefcase className="w-6 h-6" />,
      text: "قلة الفرص المتاحة للتدريب والتوظيف",
      description: "فجوة كبيرة بين مهارات الخريجين ومتطلبات سوق العمل الحالية."
    }
  ];

  return (
    <div className="py-20 bg-brand-dark relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
               <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />
         </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-brand-accent mb-4">المشكلة</h2>
          <p className="text-brand-muted text-lg max-w-2xl mx-auto">
            التحديات التي تواجه المجتمع الطلابي وتعيق تطورهم المهني والأكاديمي
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
           {/* Pyramid Visualization */}
           <div className="flex flex-col items-center justify-center space-y-4 order-2 lg:order-1">
              {problems.map((item, index) => (
                <div 
                  key={index}
                  className={`
                    relative flex items-center justify-between px-6 py-4 
                    bg-gradient-to-l from-brand-light to-brand-primary 
                    rounded-lg shadow-lg transform transition-transform hover:scale-105
                    border border-brand-light/20
                  `}
                  style={{ width: `${100 - (index * 10)}%`, minWidth: '300px' }}
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-brand-dark/30 rounded-full text-brand-accent">
                      {item.icon}
                    </div>
                    <span className="font-medium text-sm md:text-base">{item.text}</span>
                  </div>
                </div>
              ))}
           </div>

           {/* Context Text */}
           <div className="order-1 lg:order-2 text-right">
              <div className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">
                  الفجوة الحالية
                </h3>
                <p className="text-lg text-brand-muted leading-relaxed mb-6">
                  النتيجة الحالية هي وجود <span className="text-brand-accent font-bold">فجوة عميقة</span> بين الطلاب، الأنشطة الطلابية، وسوق العمل.
                </p>
                <p className="text-lg text-brand-muted leading-relaxed">
                  هذا الانفصال يؤثر بشكل مباشر على:
                  <ul className="list-disc list-inside mt-4 space-y-2 text-base text-gray-300 pr-4">
                    <li>فرص النجاح الأكاديمي</li>
                    <li>جودة مخرجات التعليم</li>
                    <li>سرعة الاندماج في سوق العمل</li>
                  </ul>
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Problem;