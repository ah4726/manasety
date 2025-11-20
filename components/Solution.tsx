import React from 'react';
import { BookOpen, Coins, Users, Handshake } from 'lucide-react';

const Solution: React.FC = () => {
  const solutions = [
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "إتاحة محتوى تعليمي موثوق",
      subtitle: "من قبل طلاب متفوقين",
      desc: "توفير مصادر تعليمية عالية الجودة بأسعار مناسبة ومراجعة أكاديمية."
    },
    {
      icon: <Coins className="w-8 h-8" />,
      title: "دعم مالي للطلاب",
      subtitle: "من خلال تقديم شروحات مدفوعة",
      desc: "إتاحة فرص كسب للطلاب المتفوقين عبر مشاركة معرفتهم."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "تطوير الأنشطة الطلابية",
      subtitle: "بالتعاون مع الجامعات",
      desc: "دعم وتنظيم الفعاليات والأنشطة الطلابية بشكل احترافي."
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "توفير فرص عمل وتدريب",
      subtitle: "لحديثي التخرج والطلاب",
      desc: "ربط الطلاب المتميزين بسوق العمل مباشرة."
    }
  ];

  return (
    <div className="py-24 bg-brand-primary relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-accent font-semibold tracking-wider uppercase">القيمة المضافة</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">الحل المقترح</h2>
          <p className="max-w-3xl mx-auto text-xl text-brand-muted">
            إنشاء منصة متكاملة تجمع بين التعليم، الأنشطة الطلابية، وفرص التدريب والتوظيف في مكان واحد.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((item, index) => (
            <div 
              key={index} 
              className="bg-brand-dark/40 border border-brand-light/20 rounded-xl p-6 hover:bg-brand-light/20 transition-all duration-300 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-brand-primary rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-accent group-hover:text-brand-primary transition-colors shadow-lg">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
              <h4 className="text-sm font-medium text-brand-accent mb-3">{item.subtitle}</h4>
              <p className="text-brand-muted text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mockup Representation */}
        <div className="mt-20 bg-brand-dark rounded-3xl p-4 md:p-10 border border-brand-light/20 shadow-2xl max-w-5xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Sidebar Mockup */}
                <div className="bg-brand-primary/50 rounded-xl p-4 hidden md:block">
                    <div className="w-full h-8 bg-brand-light/30 rounded mb-4"></div>
                    <div className="space-y-2">
                        <div className="w-3/4 h-4 bg-brand-light/20 rounded"></div>
                        <div className="w-full h-4 bg-brand-light/20 rounded"></div>
                        <div className="w-5/6 h-4 bg-brand-light/20 rounded"></div>
                    </div>
                </div>
                {/* Main Content Mockup */}
                <div className="col-span-2 bg-brand-primary/50 rounded-xl p-6 flex flex-col items-center justify-center text-center min-h-[200px]">
                    <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center mb-4">
                        <Users className="text-brand-accent" />
                    </div>
                    <h3 className="text-lg font-bold">مرحباً بك في منصة المستقبل</h3>
                    <p className="text-sm text-brand-muted mt-2">بوابتك نحو التفوق الأكاديمي والمهني</p>
                    <div className="mt-6 flex gap-3">
                        <div className="h-8 w-24 bg-brand-accent rounded-md"></div>
                        <div className="h-8 w-24 bg-brand-light/40 rounded-md"></div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Solution;