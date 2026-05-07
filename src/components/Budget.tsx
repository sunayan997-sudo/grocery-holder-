import { useState } from 'react';
import { 
  PieChart as PieChartIcon, 
  TrendingDown, 
  TrendingUp, 
  CreditCard,
  Calendar,
  Wallet,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import GlassCard from '@/src/components/GlassCard';
import { formatCurrency } from '@/src/lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from 'recharts';

export default function BudgetPage() {
  // Mock data for initial view - real data would come from Firestore
  const [monthlyLimit, setMonthlyLimit] = useState(15000);
  const spentValue = 8450;
  
  const data = [
    { name: 'Week 1', spent: 2100 },
    { name: 'Week 2', spent: 3400 },
    { name: 'Week 3', spent: 2950 },
    { name: 'Week 4', spent: 0 },
  ];

  const categoryData = [
    { name: 'Vegetables', value: 1200, color: '#10b981' },
    { name: 'Dairy', value: 2400, color: '#3b82f6' },
    { name: 'Meat', value: 3100, color: '#f43f5e' },
    { name: 'Snacks', value: 1750, color: '#f59e0b' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-3">
            <Wallet className="w-8 h-8 text-green-500" />
            Budget Tracker
          </h1>
          <p className="text-slate-500">Analyze your spending and optimize your grocery budget.</p>
        </div>
        <GlassCard className="p-1 px-4 flex items-center gap-3 border-slate-100 dark:border-slate-800" hoverEffect={false}>
          <Calendar className="w-4 h-4 text-slate-400" />
          <select className="bg-transparent border-none outline-none text-sm font-bold py-2 pr-2 cursor-pointer">
            <option>May 2026</option>
            <option>April 2026</option>
            <option>March 2026</option>
          </select>
        </GlassCard>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6 relative overflow-hidden group">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-all font-bold" />
          <span className="text-[10px] font-bold text-green-600 dark:text-green-400 uppercase tracking-widest mb-2 block">Monthly Budget</span>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white">{formatCurrency(monthlyLimit)}</h2>
            <button className="text-[10px] text-green-600 font-bold hover:underline">Adjust</button>
          </div>
          <div className="mt-6 flex items-center justify-between text-xs">
            <span className="text-slate-500">Remaining</span>
            <span className="font-bold text-green-600 font-black">{formatCurrency(monthlyLimit - spentValue)}</span>
          </div>
          <div className="mt-2 w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="bg-green-500 h-full w-[56%] transition-all duration-1000 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
          </div>
        </GlassCard>

        <GlassCard className="p-6 relative overflow-hidden group">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all font-bold" />
          <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2 block">Total Spent</span>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white">{formatCurrency(spentValue)}</h2>
            <span className="text-[10px] font-bold text-emerald-600 flex items-center">
              <TrendingDown className="w-3 h-3 mr-1" />
              -12% vs last month
            </span>
          </div>
          <div className="mt-8 flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-slate-400" />
            <p className="text-xs text-slate-500">8 total shopping trips</p>
          </div>
        </GlassCard>

        <GlassCard className="p-6 relative overflow-hidden group">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all font-bold" />
          <span className="text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-widest mb-2 block">Avg. Per Trip</span>
          <div className="flex items-baseline gap-2">
            <h2 className="text-3xl font-black text-slate-800 dark:text-white">{formatCurrency(1056)}</h2>
            <span className="text-[10px] font-bold text-rose-500 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +5% 
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-8">Most expensive category: Meat</p>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold tracking-tight">Weekly Spending</h3>
            <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700">
              <ResponsiveContainer width={40} height={20}>
                <BarChart data={data}>
                  <Bar dataKey="spent" fill="#34d399" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 600 }}
                  tickFormatter={(val) => `₹${val}`}
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(34, 197, 94, 0.05)' }}
                  contentStyle={{ 
                    borderRadius: '20px', 
                    border: 'none', 
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
                    fontSize: '12px',
                    fontWeight: '800',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)'
                  }}
                />
                <Bar dataKey="spent" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-8">
          <h3 className="text-xl font-bold mb-8">Spending by Category</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8">
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={8}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4 font-bold uppercase tracking-widest text-[10px]">
              {categoryData.map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.1)]" style={{ backgroundColor: cat.color }} />
                    <span className="text-slate-500 group-hover:text-slate-800 transition-colors uppercase tracking-widest text-[10px]">{cat.name}</span>
                  </div>
                  <span className="text-slate-900 dark:text-white font-black">{formatCurrency(cat.value)}</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>

      <GlassCard className="p-8 bg-slate-900 text-white dark:bg-slate-900 border-none relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[100px] -z-10 group-hover:bg-green-500/20 transition-all" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="space-y-4 max-w-xl text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 rounded-full border border-green-500/20 text-[10px] font-black uppercase tracking-widest shadow-[0_0_15px_rgba(34,197,94,0.3)]">
              <Sparkles className="w-3 h-3" />
              AI Budget Optimization
            </div>
            <h3 className="text-2xl md:text-3xl font-black tracking-tight">You could save ₹1,450 more next month</h3>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              Our AI detected that you frequently buy individual beverage bottles. 
              Switching to 2L multipacks and planning chicken dinners for Tuesdays (when prices drop at BigBasket) 
              would reduce your monthly spend by 12%.
            </p>
          </div>
          <button className="whitespace-nowrap px-10 py-5 bg-white text-slate-950 rounded-2xl font-black text-sm flex items-center gap-3 hover:scale-[1.05] active:scale-95 transition-all shadow-2xl shadow-green-500/20 uppercase tracking-widest">
            Apply Strategy
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
      </GlassCard>
    </div>
  );
}
