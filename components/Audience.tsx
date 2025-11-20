import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { User, GraduationCap, Smile } from 'lucide-react';

const data = [
  { name: 'طلاب الجامعات', value: 40, color: '#FDBA74' }, // brand-accent
  { name: 'حديثو التخرج', value: 35, color: '#8E3A59' }, // brand-light
  { name: 'الأنشطة الطلابية', value: 25, color: '#2D0F1B' }, // brand-dark
];

const Audience: React.FC = () => {
  return (
    <div className="py-24 bg-gradient-to-b from-brand-primary to-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="text-right">
            <h2 className="text-4xl font-bold mb-8 text-white">العميل المستهدف</h2>
            <div className="space-y-8">
              
              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center group-hover:bg-brand-accent transition-colors">
                  <User className="text-brand-accent group-hover:text-brand-dark w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-accent mb-2">طلاب الجامعات</h3>
                  <ul className="text-brand-muted space-y-1 text-sm">
                    <li>• يبحثون عن فرص تعليمية وتدريبية</li>
                    <li>• يحتاجون إلى مصادر تعليمية موثوقة</li>
                    <li>• باحثون عن فرص تطوير مهاراتهم</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-light/20 flex items-center justify-center group-hover:bg-brand-light transition-colors">
                  <GraduationCap className="text-brand-light group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-light mb-2">حديثو التخرج</h3>
                  <ul className="text-brand-muted space-y-1 text-sm">
                    <li>• خريجون يبحثون عن وظائف وفرص عمل</li>
                    <li>• محتاجون للتوجيه المهني</li>
                    <li>• يرغبون في بناء شبكة علاقات</li>
                  </ul>
                </div>
              </div>

              <div className="flex gap-4 group">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-dark border border-brand-light/30 flex items-center justify-center group-hover:border-brand-accent transition-colors">
                  <Smile className="text-gray-300 group-hover:text-brand-accent w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-200 mb-2">الأنشطة الطلابية</h3>
                  <ul className="text-brand-muted space-y-1 text-sm">
                    <li>• نوادي طلابية تحتاج للدعم</li>
                    <li>• فعاليات جامعية تبحث عن رعاية</li>
                    <li>• فرق تطوعية تحتاج للتنظيم</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>

          {/* Chart */}
          <div className="h-[400px] w-full bg-white/5 rounded-3xl p-4 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={140}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                    contentStyle={{ backgroundColor: '#2D0F1B', border: 'none', borderRadius: '8px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Text Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
               <div className="text-center">
                   <p className="text-3xl font-bold text-white">Target</p>
                   <p className="text-sm text-brand-accent">Market</p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Audience;