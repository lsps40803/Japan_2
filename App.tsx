
import React, { useState, useEffect, useRef } from 'react';
import { ITINERARY } from './constants';
import ItineraryCard from './components/ItineraryCard';
import ToolsView from './components/ToolsView';
import { Map, Briefcase, Calendar, CloudSun, MapPin } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'itinerary' | 'tools'>('itinerary');
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentDay = ITINERARY[selectedDayIndex];

  // Scroll active day into view
  useEffect(() => {
    if (scrollRef.current) {
        const activeBtn = scrollRef.current.children[selectedDayIndex] as HTMLElement;
        if(activeBtn) {
            const containerCenter = scrollRef.current.offsetWidth / 2;
            const btnCenter = activeBtn.offsetLeft + activeBtn.offsetWidth / 2;
            scrollRef.current.scrollTo({ left: btnCenter - containerCenter, behavior: 'smooth' });
        }
    }
  }, [selectedDayIndex]);

  return (
    <div className="min-h-screen bg-washi font-sans text-slate-text max-w-md mx-auto shadow-2xl overflow-hidden relative">
      
      {/* Header */}
      <header className="bg-white sticky top-0 z-50 pt-safe-top shadow-sm">
        <div className="p-4 pb-2 flex justify-between items-end">
            <div>
                <p className="text-xs font-bold text-indigo-japan tracking-widest uppercase mb-1">日本九州</p>
                <h1 className="text-2xl font-black text-slate-800">
                    {activeTab === 'itinerary' ? '我的行程' : '旅遊工具'}
                </h1>
            </div>
            {activeTab === 'itinerary' && (
                <div className="text-right">
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                         <CloudSun className="w-4 h-4" />
                         <span>22°C</span>
                    </div>
                    <p className="text-xs text-gray-400">多雲時晴</p>
                </div>
            )}
        </div>

        {/* Date Selector */}
        {activeTab === 'itinerary' && (
            <div className="pb-3 overflow-x-auto no-scrollbar" ref={scrollRef}>
                <div className="flex px-4 gap-3 min-w-max">
                    {ITINERARY.map((day, index) => {
                        const isSelected = index === selectedDayIndex;
                        return (
                            <button
                                key={day.date}
                                onClick={() => setSelectedDayIndex(index)}
                                className={`flex flex-col items-center justify-center w-14 h-16 rounded-2xl transition-all duration-300 ${
                                    isSelected 
                                    ? 'bg-indigo-japan text-white shadow-lg shadow-indigo-200 scale-105' 
                                    : 'bg-white text-gray-400 border border-gray-100'
                                }`}
                            >
                                <span className="text-xs font-medium opacity-80">{day.dayOfWeek}</span>
                                <span className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-slate-700'}`}>{day.date.split('.')[1]}</span>
                            </button>
                        )
                    })}
                </div>
            </div>
        )}
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-160px)] relative">
        {activeTab === 'itinerary' ? (
             <div className="p-4 pb-24 space-y-6 animate-in fade-in duration-500">
                {/* Day Header */}
                <div className="flex items-center gap-2 mb-2">
                    <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full text-xs font-bold">第 {selectedDayIndex + 1} 天</span>
                    <h2 className="text-lg font-bold text-slate-700">{currentDay.title}</h2>
                </div>

                {/* Timeline */}
                <div className="space-y-4 relative">
                    {/* Vertical Line */}
                    <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-gray-200 z-0"></div>
                    
                    {currentDay.items.map((item) => (
                        <div key={item.id} className="relative z-10">
                            <ItineraryCard item={item} />
                        </div>
                    ))}
                </div>
             </div>
        ) : (
            <ToolsView />
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-md border-t border-gray-200 p-3 pb-safe-bottom z-50">
        <div className="flex justify-around items-center">
            <button 
                onClick={() => setActiveTab('itinerary')}
                className={`flex flex-col items-center gap-1 w-16 transition-colors ${activeTab === 'itinerary' ? 'text-indigo-japan' : 'text-gray-400'}`}
            >
                <div className={`p-2 rounded-full ${activeTab === 'itinerary' ? 'bg-indigo-50' : 'bg-transparent'}`}>
                    <Map className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-medium">行程</span>
            </button>

            {/* Middle Action Button (Quick Map) */}
            <div className="relative -top-5">
                <button 
                    onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=九州', '_blank')}
                    className="bg-indigo-japan text-white p-4 rounded-full shadow-xl shadow-indigo-200 active:scale-95 transition-transform"
                >
                    <MapPin className="w-6 h-6" />
                </button>
            </div>

            <button 
                onClick={() => setActiveTab('tools')}
                className={`flex flex-col items-center gap-1 w-16 transition-colors ${activeTab === 'tools' ? 'text-indigo-japan' : 'text-gray-400'}`}
            >
                 <div className={`p-2 rounded-full ${activeTab === 'tools' ? 'bg-indigo-50' : 'bg-transparent'}`}>
                    <Briefcase className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-medium">工具</span>
            </button>
        </div>
      </nav>
      
      {/* Safe Area Spacer for mobile */}
      <div className="h-6 w-full"></div>
    </div>
  );
};

export default App;
