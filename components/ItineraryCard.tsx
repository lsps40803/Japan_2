
import React, { useState } from 'react';
import { ItineraryItem, ActivityType, GuideResponse } from '../types';
import { MapPin, Utensils, ShoppingBag, Bus, Info, Sparkles, Navigation, X } from 'lucide-react';
import { getGuideInfo } from '../services/geminiService';

interface Props {
  item: ItineraryItem;
}

const ItineraryCard: React.FC<Props> = ({ item }) => {
  const [guideInfo, setGuideInfo] = useState<GuideResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const getIcon = () => {
    switch (item.type) {
      case ActivityType.Food: return <Utensils className="w-5 h-5 text-orange-500" />;
      case ActivityType.Shopping: return <ShoppingBag className="w-5 h-5 text-pink-500" />;
      case ActivityType.Transport: return <Bus className="w-5 h-5 text-blue-500" />;
      default: return <MapPin className="w-5 h-5 text-indigo-500" />;
    }
  };

  const handleNavigate = () => {
    const query = encodeURIComponent(item.location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const fetchGuideInfo = async () => {
    if (guideInfo) {
      setExpanded(!expanded);
      return;
    }
    setLoading(true);
    setExpanded(true);
    const data = await getGuideInfo(item.location);
    setGuideInfo(data);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col gap-3 transition-all">
      <div className="flex items-start justify-between">
        <div className="flex gap-3">
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-gray-400 font-mono">{item.time}</span>
            <div className="h-full w-0.5 bg-gray-100 mt-1 rounded-full"></div>
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg leading-tight">{item.title}</h3>
            <p className="text-gray-500 text-sm mt-1">{item.location}</p>
            {item.description && (
              <p className="text-gray-600 text-sm mt-2 leading-relaxed bg-washi p-2 rounded-lg">
                {item.description}
              </p>
            )}
            {item.notes && (
               <div className="flex flex-wrap gap-2 mt-2">
                 {item.notes.map((note, idx) => (
                   <span key={idx} className="text-xs bg-yellow-50 text-yellow-700 px-2 py-1 rounded-full border border-yellow-100 font-medium">
                     ★ {note}
                   </span>
                 ))}
               </div>
            )}
          </div>
        </div>
        <div className="bg-gray-50 p-2 rounded-full shrink-0">
          {getIcon()}
        </div>
      </div>

      <div className="flex gap-2 mt-2">
        <button 
          onClick={handleNavigate}
          className="flex-1 flex items-center justify-center gap-2 bg-indigo-japan text-white py-2 rounded-xl text-sm font-medium active:scale-95 transition-transform"
        >
          <Navigation className="w-4 h-4" />
          導航
        </button>
        {item.type !== ActivityType.Transport && item.type !== ActivityType.Accommodation && (
            <button 
            onClick={fetchGuideInfo}
            className="flex-1 flex items-center justify-center gap-2 bg-sakura text-rose-600 py-2 rounded-xl text-sm font-medium active:scale-95 transition-transform border border-pink-100"
            >
            {loading ? (
                <span className="animate-spin text-lg">⟳</span>
            ) : (
                <Sparkles className="w-4 h-4" />
            )}
            AI 導遊
            </button>
        )}
      </div>

      {/* AI Content Area */}
      {expanded && (
        <div className="mt-2 bg-gradient-to-br from-indigo-50 to-white p-4 rounded-xl border border-indigo-100 relative animate-in fade-in slide-in-from-top-4 duration-300">
            <button onClick={() => setExpanded(false)} className="absolute top-2 right-2 text-gray-400 p-1"><X className="w-4 h-4"/></button>
            
            {loading ? (
                <div className="flex flex-col gap-2 animate-pulse">
                    <div className="h-4 bg-indigo-200 rounded w-3/4"></div>
                    <div className="h-4 bg-indigo-200 rounded w-1/2"></div>
                    <div className="h-20 bg-indigo-100 rounded w-full mt-2"></div>
                </div>
            ) : guideInfo ? (
                <div className="space-y-3 text-sm">
                    <div>
                        <h4 className="font-bold text-indigo-900 text-xs uppercase tracking-wider mb-1">景點小故事</h4>
                        <p className="text-slate-700 leading-relaxed">{guideInfo.story}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white/60 p-2 rounded-lg">
                             <h4 className="font-bold text-orange-700 text-xs mb-1">必吃美食</h4>
                             <ul className="list-disc list-inside text-gray-600 text-xs">
                                {guideInfo.mustEat.map((f, i) => <li key={i}>{f}</li>)}
                             </ul>
                        </div>
                        <div className="bg-white/60 p-2 rounded-lg">
                             <h4 className="font-bold text-pink-700 text-xs mb-1">必買伴手禮</h4>
                             <ul className="list-disc list-inside text-gray-600 text-xs">
                                {guideInfo.mustBuy.map((b, i) => <li key={i}>{b}</li>)}
                             </ul>
                        </div>
                    </div>
                    
                    <div className="bg-green-50 p-2 rounded-lg border border-green-100 flex gap-2 items-start">
                        <Info className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                        <p className="text-green-800 text-xs italic">{guideInfo.tips}</p>
                    </div>
                </div>
            ) : (
                <p className="text-red-400 text-sm">無法載入導覽資訊。</p>
            )}
        </div>
      )}
    </div>
  );
};

export default ItineraryCard;
