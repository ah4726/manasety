import React, { useState } from 'react';
import { Check, Shuffle, Save } from 'lucide-react';

const SKIN_TONES = ['#FCD3C1', '#E0AC69', '#C68642', '#8D5524', '#513428'];
const CLOTH_COLORS = ['#4a1428', '#8E3A59', '#FDBA74', '#1F2937', '#2563EB'];
const HAIR_COLORS = ['#09090b', '#451a03', '#b45309', '#fcd34d', '#e5e5e5'];

const ROLES = [
  { id: 'tech', label: 'المبتكر التقني', desc: 'شغوف بالتكنولوجيا والبرمجة، يسعى لبناء حلول ذكية.' },
  { id: 'art', label: 'المبدع الفني', desc: 'يرى العالم بألوان مختلفة، متخصص في التصميم والفنون.' },
  { id: 'biz', label: 'رائد الأعمال', desc: 'يفكر خارج الصندوق، يبحث عن فرص تجارية وقيادة الفرق.' },
  { id: 'science', label: 'الباحث العلمي', desc: 'دقيق الملاحظة، يهتم بالدراسات والتحليل المنطقي.' }
];

const CharacterCreator: React.FC = () => {
  const [name, setName] = useState('');
  const [skinTone, setSkinTone] = useState(SKIN_TONES[1]);
  const [clothColor, setClothColor] = useState(CLOTH_COLORS[0]);
  const [hairColor, setHairColor] = useState(HAIR_COLORS[0]);
  const [hairStyle, setHairStyle] = useState(0); // 0: Short, 1: Long, 2: Hijab, 3: Spiky
  const [role, setRole] = useState(ROLES[0].id);
  const [isSaved, setIsSaved] = useState(false);

  const handleRandomize = () => {
    setSkinTone(SKIN_TONES[Math.floor(Math.random() * SKIN_TONES.length)]);
    setClothColor(CLOTH_COLORS[Math.floor(Math.random() * CLOTH_COLORS.length)]);
    setHairColor(HAIR_COLORS[Math.floor(Math.random() * HAIR_COLORS.length)]);
    setHairStyle(Math.floor(Math.random() * 4));
    setRole(ROLES[Math.floor(Math.random() * ROLES.length)].id);
    setIsSaved(false);
  };

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <div className="py-24 bg-brand-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-brand-primary mb-4">صمم شخصيتك</h2>
          <p className="text-brand-light text-lg">ابدأ رحلتك في المنصة بإنشاء هويتك الرقمية الفريدة</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl p-6 md:p-8 text-right" dir="rtl">
            
            {/* Name Input */}
            <div className="mb-8">
              <label className="block text-sm font-bold text-brand-primary mb-2">اسم الشخصية</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسمك..."
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-accent focus:ring-2 focus:ring-brand-accent/20 outline-none transition-all text-brand-dark"
              />
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Skin Tone */}
              <div>
                <label className="block text-sm font-bold text-brand-primary mb-3">لون البشرة</label>
                <div className="flex flex-wrap gap-3">
                  {SKIN_TONES.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSkinTone(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${skinTone === color ? 'border-brand-accent ring-2 ring-brand-accent/30' : 'border-transparent'}`}
                      style={{ backgroundColor: color }}
                      aria-label={`Select skin tone ${color}`}
                    />
                  ))}
                </div>
              </div>

              {/* Hair Color */}
              <div>
                 <label className="block text-sm font-bold text-brand-primary mb-3">لون الشعر</label>
                 <div className="flex flex-wrap gap-3">
                  {HAIR_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setHairColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${hairColor === color ? 'border-brand-accent ring-2 ring-brand-accent/30' : 'border-transparent'}`}
                      style={{ backgroundColor: color }}
                      aria-label={`Select hair color ${color}`}
                    />
                  ))}
                </div>
              </div>

              {/* Clothing Color */}
              <div>
                 <label className="block text-sm font-bold text-brand-primary mb-3">لون الملابس</label>
                 <div className="flex flex-wrap gap-3">
                  {CLOTH_COLORS.map((color) => (
                    <button
                      key={color}
                      onClick={() => setClothColor(color)}
                      className={`w-10 h-10 rounded-full border-2 transition-transform hover:scale-110 ${clothColor === color ? 'border-brand-accent ring-2 ring-brand-accent/30' : 'border-transparent'}`}
                      style={{ backgroundColor: color }}
                      aria-label={`Select clothing color ${color}`}
                    />
                  ))}
                </div>
              </div>

               {/* Hair Style */}
              <div>
                <label className="block text-sm font-bold text-brand-primary mb-3">تصفيفة الشعر</label>
                <div className="grid grid-cols-4 gap-2">
                   {['قصير', 'طويل', 'غطاء', 'سبايكي'].map((label, idx) => (
                     <button
                       key={idx}
                       onClick={() => setHairStyle(idx)}
                       className={`py-2 px-1 text-xs font-medium rounded-lg border transition-colors ${hairStyle === idx ? 'bg-brand-primary text-white border-brand-primary' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-brand-accent'}`}
                     >
                       {label}
                     </button>
                   ))}
                </div>
              </div>
            </div>

            {/* Backstory/Role Selection */}
            <div className="mb-8">
               <label className="block text-sm font-bold text-brand-primary mb-3">اختر مسارك (القصة الخلفية)</label>
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ROLES.map((r) => (
                    <div 
                      key={r.id}
                      onClick={() => setRole(r.id)}
                      className={`cursor-pointer p-4 rounded-xl border-2 transition-all text-right ${role === r.id ? 'border-brand-accent bg-brand-accent/5' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <div className="font-bold text-brand-primary mb-1">{r.label}</div>
                      <div className="text-xs text-gray-500 leading-relaxed">{r.desc}</div>
                    </div>
                  ))}
               </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-4 border-t border-gray-100">
               <button 
                 onClick={handleRandomize}
                 className="flex items-center gap-2 px-6 py-3 text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors font-medium"
               >
                 <Shuffle className="w-5 h-5" />
                 <span>عشوائي</span>
               </button>
               <button 
                 onClick={handleSave}
                 disabled={isSaved}
                 className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition-all ${isSaved ? 'bg-green-600' : 'bg-brand-accent hover:bg-brand-light text-brand-primary'}`}
               >
                 {isSaved ? (
                   <>
                     <Check className="w-5 h-5" />
                     <span>تم الحفظ!</span>
                   </>
                 ) : (
                   <>
                     <Save className="w-5 h-5" />
                     <span>حفظ الشخصية</span>
                   </>
                 )}
               </button>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-gradient-to-b from-brand-dark to-brand-primary rounded-3xl p-8 shadow-2xl text-center relative overflow-hidden">
               {/* Background Pattern */}
               <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <svg width="100%" height="100%">
                    <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1" fill="white"/>
                    </pattern>
                    <rect width="100%" height="100%" fill="url(#dots)"/>
                  </svg>
               </div>

               <h3 className="text-white/80 font-medium mb-6 relative z-10">المعاينة الحية</h3>
               
               {/* Avatar SVG */}
               <div className="w-64 h-64 mx-auto bg-white/10 rounded-full border-4 border-white/20 backdrop-blur-sm flex items-center justify-center mb-6 relative z-10 shadow-inner">
                  <svg viewBox="0 0 200 200" className="w-full h-full">
                    {/* Body/Shoulders */}
                    <path d="M50,190 Q100,220 150,190 L150,160 Q150,140 130,135 L70,135 Q50,140 50,160 Z" fill={clothColor} />
                    
                    {/* Neck */}
                    <rect x="85" y="120" width="30" height="20" fill={skinTone} />

                    {/* Head Base */}
                    <circle cx="100" cy="90" r="40" fill={skinTone} />

                    {/* Face Features */}
                    {/* Eyes */}
                    <circle cx="85" cy="85" r="4" fill="#333" />
                    <circle cx="115" cy="85" r="4" fill="#333" />
                    {/* Mouth - simple smile */}
                    <path d="M88,105 Q100,115 112,105" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />

                    {/* Hair Styles */}
                    {/* 0: Short */}
                    {hairStyle === 0 && (
                       <path d="M60,80 Q60,40 100,40 Q140,40 140,80 L140,90 L135,80 Q100,60 65,80 L60,90 Z" fill={hairColor} />
                    )}
                    {/* 1: Long */}
                    {hairStyle === 1 && (
                       <path d="M60,80 Q60,30 100,30 Q140,30 140,80 L150,140 L120,140 L130,90 Q100,60 70,90 L80,140 L50,140 Z" fill={hairColor} />
                    )}
                    {/* 2: Hijab/Covered (Approximation) */}
                    {hairStyle === 2 && (
                       <g>
                         <path d="M55,90 Q50,40 100,40 Q150,40 145,90 Q155,130 140,150 L60,150 Q45,130 55,90" fill={hairColor} />
                         <path d="M65,90 Q100,65 135,90 L130,100 Q100,80 70,100 Z" fill={skinTone} opacity="0.3" />
                       </g>
                    )}
                     {/* 3: Spiky */}
                    {hairStyle === 3 && (
                       <path d="M60,80 L65,60 L75,75 L85,50 L95,70 L105,45 L115,70 L125,55 L135,65 L140,80 Q140,90 130,85 Q100,70 70,85 Q60,90 60,80 Z" fill={hairColor} />
                    )}
                    
                  </svg>
               </div>

               {/* Character Info Card */}
               <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-right border border-white/10 relative z-10" dir="rtl">
                 <div className="flex justify-between items-end mb-2">
                   <h4 className="text-2xl font-bold text-white">{name || 'اسم الشخصية'}</h4>
                   <span className="px-2 py-1 bg-brand-accent text-brand-primary text-xs font-bold rounded">
                     {ROLES.find(r => r.id === role)?.label}
                   </span>
                 </div>
                 <div className="h-1 w-full bg-white/20 rounded-full mb-2 overflow-hidden">
                    <div className="h-full bg-brand-accent w-3/4"></div>
                 </div>
                 <p className="text-white/70 text-xs">
                   {ROLES.find(r => r.id === role)?.desc}
                 </p>
               </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CharacterCreator;