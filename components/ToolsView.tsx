
import React, { useState } from 'react';
import { FLIGHTS } from '../constants';
import { Plane, Wallet, Phone, Copy } from 'lucide-react';
import { Expense } from '../types';

const ToolsView: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [newExpense, setNewExpense] = useState({ item: '', amount: '', category: 'Food' });
  const [activeTab, setActiveTab] = useState<'info' | 'budget'>('info');

  const addExpense = () => {
    if (!newExpense.item || !newExpense.amount) return;
    const expense: Expense = {
      id: Date.now().toString(),
      item: newExpense.item,
      amount: parseFloat(newExpense.amount),
      category: newExpense.category as any,
    };
    setExpenses([expense, ...expenses]);
    setNewExpense({ item: '', amount: '', category: 'Food' });
  };

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const FlightCard = ({ title, data }: { title: string, data: typeof FLIGHTS.outbound }) => (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>
      <div className="relative z-10">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">{title}</h3>
        <div className="flex justify-between items-center mb-2">
            <span className="text-2xl font-bold text-slate-800">{data.route.split('→')[0].trim()}</span>
            <Plane className="text-blue-500 w-5 h-5 mx-2" />
            <span className="text-2xl font-bold text-slate-800">{data.route.split('→')[1].trim()}</span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm mt-4">
            <div>
                <p className="text-gray-400 text-xs">日期</p>
                <p className="font-semibold text-slate-700">{data.date}</p>
            </div>
            <div>
                <p className="text-gray-400 text-xs">航班</p>
                <p className="font-semibold text-slate-700">{data.airline} {data.flightNumber}</p>
            </div>
            <div>
                <p className="text-gray-400 text-xs">時間</p>
                <p className="font-semibold text-slate-700">{data.time}</p>
            </div>
            <div>
                <p className="text-gray-400 text-xs">航廈</p>
                <p className="font-semibold text-slate-700">{data.terminal || '-'}</p>
            </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="pb-24 pt-4 px-4">
        
      <div className="flex gap-2 mb-6 bg-gray-200 p-1 rounded-xl">
        <button 
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'info' ? 'bg-white text-slate-800 shadow-sm' : 'text-gray-500'}`}
        >
            資訊
        </button>
        <button 
            onClick={() => setActiveTab('budget')}
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === 'budget' ? 'bg-white text-slate-800 shadow-sm' : 'text-gray-500'}`}
        >
            記帳
        </button>
      </div>

      {activeTab === 'info' ? (
        <div className="space-y-4">
            <FlightCard title="去程" data={FLIGHTS.outbound} />
            <FlightCard title="回程" data={FLIGHTS.inbound} />
            
            <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100 mt-4">
                <h3 className="text-rose-800 font-bold flex items-center gap-2 mb-3">
                    <Phone className="w-5 h-5" /> 緊急聯絡
                </h3>
                <div className="space-y-2 text-sm text-rose-900">
                    <div className="flex justify-between border-b border-rose-200 pb-2">
                        <span>警察局</span>
                        <span className="font-mono font-bold">110</span>
                    </div>
                    <div className="flex justify-between border-b border-rose-200 pb-2">
                        <span>救護車/消防</span>
                        <span className="font-mono font-bold">119</span>
                    </div>
                    <div className="pt-1">
                        <span className="block text-xs opacity-70 mb-1">旅遊保險單號</span>
                        <span className="font-mono font-bold">#JP-8829-TRAVEL</span>
                    </div>
                </div>
            </div>
        </div>
      ) : (
        <div className="space-y-6">
            <div className="bg-indigo-japan text-white p-6 rounded-2xl shadow-lg">
                <p className="text-indigo-200 text-sm mb-1">總支出</p>
                <h2 className="text-4xl font-bold font-mono">¥{totalSpent.toLocaleString()}</h2>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="font-bold text-slate-700 mb-3 text-sm">新增消費</h3>
                <div className="flex flex-col gap-3">
                    <input 
                        type="text" 
                        placeholder="項目 (如: 拉麵)" 
                        className="p-3 bg-gray-50 rounded-xl text-sm border-none focus:ring-2 focus:ring-indigo-100 outline-none"
                        value={newExpense.item}
                        onChange={(e) => setNewExpense({...newExpense, item: e.target.value})}
                    />
                    <div className="flex gap-2">
                        <input 
                            type="number" 
                            placeholder="金額 (¥)" 
                            className="p-3 bg-gray-50 rounded-xl text-sm border-none focus:ring-2 focus:ring-indigo-100 outline-none flex-1"
                            value={newExpense.amount}
                            onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                        />
                         <select 
                            className="p-3 bg-gray-50 rounded-xl text-sm border-none outline-none text-gray-600"
                            value={newExpense.category}
                            onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
                         >
                            <option value="Food">餐飲</option>
                            <option value="Transport">交通</option>
                            <option value="Shopping">購物</option>
                            <option value="Hotel">住宿</option>
                            <option value="Other">其他</option>
                        </select>
                    </div>
                    <button 
                        onClick={addExpense}
                        className="w-full bg-slate-800 text-white py-3 rounded-xl font-medium active:scale-95 transition-transform"
                    >
                        新增紀錄
                    </button>
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="font-bold text-gray-400 text-xs uppercase tracking-widest pl-2">消費紀錄</h3>
                {expenses.length === 0 ? (
                    <p className="text-center text-gray-400 text-sm py-4">尚無消費紀錄</p>
                ) : (
                    expenses.map(exp => (
                        <div key={exp.id} className="bg-white p-4 rounded-xl border border-gray-50 flex justify-between items-center">
                            <div>
                                <p className="font-bold text-slate-700">{exp.item}</p>
                                <p className="text-xs text-gray-400">
                                  {exp.category === 'Food' && '餐飲'}
                                  {exp.category === 'Transport' && '交通'}
                                  {exp.category === 'Shopping' && '購物'}
                                  {exp.category === 'Hotel' && '住宿'}
                                  {exp.category === 'Other' && '其他'}
                                </p>
                            </div>
                            <span className="font-mono font-bold text-slate-800">-¥{exp.amount.toLocaleString()}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
      )}
    </div>
  );
};

export default ToolsView;
