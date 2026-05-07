import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Home, 
  Box, 
  PieChart, 
  Sparkles, 
  Utensils, 
  Settings, 
  LogOut, 
  Search,
  Bell,
  Menu,
  X,
  LogIn,
  ChevronRight,
  TrendingDown,
  ShoppingBasket as ShoppingListIcon,
  ShieldCheck,
  Zap,
  Users,
  User as UserIcon,
  Globe
} from 'lucide-react';
import { useAuth } from '@/src/hooks/useAuth';
import { signInWithGoogle, logout } from '@/src/lib/firebase';
import GlassCard from '@/src/components/GlassCard';
import { cn, formatCurrency } from '@/src/lib/utils';
import GroceryListPage from '@/src/components/GroceryList';
import PantryPage from '@/src/components/Pantry';
import BudgetPage from '@/src/components/Budget';
import AIAssistantPage from '@/src/components/AIAssistant';

// --- Sub Pages ---
function DashboardHome({ setPage }: { setPage: (p: string) => void }) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white">Welcome back!</h1>
          <p className="text-slate-500">Here's what's happening with your groceries today.</p>
        </div>
        <div className="flex items-center gap-3">
          <GlassCard className="p-2 px-4 flex items-center gap-2 cursor-pointer" hoverEffect={false}>
            <Search className="w-4 h-4 text-slate-400" />
            <input type="text" placeholder="Search items..." className="bg-transparent border-none outline-none text-sm w-32 md:w-48" />
          </GlassCard>
          <button className="p-3 rounded-full bg-white/50 dark:bg-slate-800/50 border border-white/20 hover:bg-white transition-colors">
            <Bell className="w-5 h-5 text-slate-600 dark:text-slate-300" />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="p-6 bg-gradient-to-br from-green-500/10 to-emerald-500/10">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-2xl bg-green-500/20 text-green-600 shadow-lg shadow-green-500/20">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-green-600">Active List</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">12 Items</h3>
          <p className="text-slate-500 text-sm mt-1 mb-4">4 items added today</p>
          <button onClick={() => setPage('grocery-lists')} className="w-full py-2 bg-green-500 text-white rounded-xl font-medium hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20">
            View List
          </button>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-blue-500/10 to-indigo-500/10">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-600">
              <Box className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-blue-600">Pantry Stock</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">85% Full</h3>
          <p className="text-slate-500 text-sm mt-1 mb-4">3 items expiring soon</p>
          <button onClick={() => setPage('pantry')} className="w-full py-2 bg-blue-500 text-white rounded-xl font-medium hover:bg-blue-600 transition-colors">
            Check Stock
          </button>
        </GlassCard>

        <GlassCard className="p-6 bg-gradient-to-br from-orange-500/10 to-rose-500/10">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 rounded-2xl bg-orange-500/20 text-orange-600">
              <PieChart className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium text-orange-600">Budget</span>
          </div>
          <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{formatCurrency(4520)}</h3>
          <p className="text-slate-500 text-sm mt-1 mb-4">Spent this month</p>
          <button onClick={() => setPage('budget')} className="w-full py-2 bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-600 transition-colors">
            View Analytics
          </button>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-6 bg-gradient-to-r from-white/80 to-green-50/80 dark:to-green-950/20 relative overflow-hidden">
          <div className="flex items-center justify-between mb-6 relative z-10">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-green-500" />
              AI Assistant Predictions
            </h2>
          </div>
          <div className="space-y-4 relative z-10">
            {[
              { name: "Whole Milk", reason: "Running low in pantry" },
              { name: "Almonds", reason: "Usually bought on Fridays" },
              { name: "Sourdough Bread", reason: "Cheaper alternative found" }
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 shadow-sm">
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.reason}</p>
                </div>
                <button className="p-2 px-4 text-xs rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-green-600 dark:text-green-400 font-semibold hover:bg-green-50 dark:hover:bg-green-900/10 transition-colors">
                  Add to List
                </button>
              </div>
            ))}
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-green-200/30 rounded-full blur-3xl" />
        </GlassCard>

        <GlassCard className="p-6 relative overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-rose-500" />
              Money-Saving Insights
            </h2>
          </div>
          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 mb-4">
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              "You spent 15% less this month compared to the last. Switching to bulk buying for staples saved you ₹450."
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Savings Target</span>
              <span className="font-semibold">{formatCurrency(1200)}</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
              <div className="bg-green-500 h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
            </div>
          </div>
          <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-200/20 rounded-full blur-3xl pointer-events-none" />
        </GlassCard>
      </div>
    </div>
  );
}

function SettingsPage({ profile }: { profile: any }) {
  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-700">
      <h1 className="text-3xl font-bold dark:text-white">Settings</h1>
      
      <GlassCard className="p-8 space-y-8">
        <section className="space-y-4">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <UserIcon className="w-4 h-4" />
            Profile Information
          </h3>
          <div className="flex items-center gap-6 p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
            <img src={profile?.photoURL} alt="" className="w-20 h-20 rounded-full border-4 border-white shadow-xl" />
            <div>
              <p className="text-xl font-bold dark:text-white">{profile?.displayName}</p>
              <p className="text-slate-500 text-sm">{profile?.email}</p>
            </div>
          </div>
        </section>

        <section className="space-y-4 pt-8 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Preferences
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div>
                <p className="font-bold text-sm dark:text-white">Language</p>
                <p className="text-xs text-slate-500">Select your preferred language</p>
              </div>
              <select className="bg-slate-100 dark:bg-slate-800 rounded-xl px-4 py-2 text-sm font-bold outline-none">
                <option value="en">English</option>
                <option value="hi">Hindi (Coming Soon)</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800">
              <div>
                <p className="font-bold text-sm dark:text-white">Currency</p>
                <p className="text-xs text-slate-500">Reports and budget prices</p>
              </div>
              <span className="font-black text-green-500">₹ (INR)</span>
            </div>
          </div>
        </section>
      </GlassCard>
    </div>
  );
}

// --- Main App Component ---
export default function App() {
  const { user, profile, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-[#f8fafc] dark:bg-black">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-12 h-12 border-4 border-green-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-slate-950 font-sans selection:bg-green-100 dark:selection:bg-green-900/30 bg-mesh">
        {/* Landing Nav */}
        <nav className="fixed top-0 w-full z-50 p-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                <ShoppingListIcon className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight dark:text-white">Grocery Holder</span>
            </div>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
              <a href="#features" className="hover:text-green-600 transition-colors">Features</a>
              <a href="#ai" className="hover:text-green-600 transition-colors">AI Assistant</a>
              <a href="#shared" className="hover:text-green-600 transition-colors">Collaborative</a>
              <button 
                onClick={signInWithGoogle}
                className="px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-black rounded-full hover:opacity-90 transition-all flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Get Started
              </button>
            </div>
            <button className="md:hidden p-2 dark:text-white">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-40 pb-20 px-6 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-1.5 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full text-xs font-bold tracking-wider uppercase mb-6 border border-green-100 dark:border-green-800">
                AI-Powered Grocery Management
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-500 dark:from-white dark:to-slate-500">
                The smart way to <br /> shop for your home.
              </h1>
              <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                Effortlessly manage lists, track your pantry, and save money with an intelligent assistant that learns your habits.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button 
                  onClick={signInWithGoogle}
                  className="w-full sm:w-auto px-10 py-5 bg-green-500 text-white rounded-2xl font-bold shadow-2xl shadow-green-500/40 hover:scale-[1.02] active:scale-95 transition-all text-lg flex items-center justify-center gap-2"
                >
                  Start Your Smart List
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </motion.div>

            {/* Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="mt-20 relative max-w-5xl mx-auto"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-[40px] opacity-20 blur-xl" />
              <GlassCard className="p-4" hoverEffect={false}>
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2000&auto=format&fit=crop" 
                  alt="Grocery App Interface" 
                  className="rounded-[28px] w-full h-[400px] object-cover grayscale-[0.2] brightness-90 shadow-inner"
                />
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 px-6 border-t border-slate-100 dark:border-slate-900">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-bold tracking-tight dark:text-white mb-4">Everything you need, automated.</h2>
              <p className="text-slate-500 max-w-xl mx-auto">Focus on what you need, let AI handle the tracking, budget, and sharing.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Sparkles, title: "AI Assistant", desc: "Predicts your needs and suggests missing essentials.", color: "text-green-500", bg: "bg-green-500/10" },
                { icon: Users, title: "Shared Lists", desc: "Real-time collaboration for families and roommates.", color: "text-blue-500", bg: "bg-blue-500/10" },
                { icon: Box, title: "Pantry Manager", desc: "Track stock and get alerts before you run out.", color: "text-emerald-500", bg: "bg-emerald-500/10" },
                { icon: PieChart, title: "Budget Tracker", desc: "Smart analytics to help you spend wisely.", color: "text-orange-500", bg: "bg-orange-500/10" },
                { icon: ShieldCheck, title: "Secure Sync", desc: "Your data is always safe and synced across devices.", color: "text-purple-500", bg: "bg-purple-500/10" },
                { icon: Zap, title: "Voice Input", desc: "Quickly add items by just speaking to the app.", color: "text-pink-500", bg: "bg-pink-500/10" }
              ].map((feature, i) => (
                <GlassCard key={i} className="p-8 group hover:border-green-500/20 transition-all">
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", feature.bg)}>
                    <feature.icon className={cn("w-7 h-7", feature.color)} />
                  </div>
                  <h3 className="text-xl font-bold dark:text-white mb-2">{feature.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 px-6 border-t border-slate-100 dark:border-slate-900 bg-white/50 dark:bg-black/50">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                  <ShoppingListIcon className="text-white w-6 h-6" />
                </div>
                <span className="text-xl font-bold tracking-tight dark:text-white">Grocery Holder</span>
              </div>
              <p className="text-slate-500 max-w-sm">The world's most advanced grocery management platform for modern homes.</p>
            </div>
            <div>
              <h4 className="font-bold dark:text-white mb-6">Product</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-green-500">Features</a></li>
                <li><a href="#" className="hover:text-green-500">AI Assistant</a></li>
                <li><a href="#" className="hover:text-green-500">PWA Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold dark:text-white mb-6">Company</h4>
              <ul className="space-y-4 text-sm text-slate-500">
                <li><a href="#" className="hover:text-green-500">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-green-500">Terms of Service</a></li>
                <li><a href="#" className="hover:text-green-500">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-slate-100 dark:border-slate-900 text-center text-slate-400 text-xs">
            © 2026 Grocery Holder. All rights reserved.
          </div>
        </footer>
      </div>
    );
  }

  // Dashboard View
  const sidebarItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'grocery-lists', icon: ShoppingBag, label: 'Grocery Lists' },
    { id: 'pantry', icon: Box, label: 'Pantry' },
    { id: 'budget', icon: PieChart, label: 'Budget' },
    { id: 'ai-assistant', icon: Sparkles, label: 'AI Assistant' },
    { id: 'settings', icon: Settings, label: 'Settings' }
  ];

  return (
    <div className="min-h-screen flex bg-[#f8fafc] dark:bg-black font-sans selection:bg-green-100 dark:selection:bg-green-900/30 bg-mesh">
      {/* Mobile Menu Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 glass border-r flex flex-col transition-transform duration-300 transform lg:relative lg:translate-x-0 no-scrollbar",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/20">
                <ShoppingListIcon className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">Grocery Holder</span>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-1 dark:text-white">
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
                  currentPage === item.id 
                    ? "bg-white dark:bg-slate-800 text-green-600 dark:text-green-400 shadow-sm border border-slate-100 dark:border-slate-700" 
                    : "text-slate-500 hover:bg-white/50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-200"
                )}
              >
                <item.icon className={cn(
                  "w-5 h-5 transition-transform group-hover:scale-110",
                  currentPage === item.id ? "text-green-600 dark:text-green-400" : "text-slate-400"
                )} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-6 space-y-4">
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 text-white space-y-3">
            <p className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Pantry Status</p>
            <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <div className="h-full bg-green-400 w-3/4 shadow-[0_0_8px_rgba(74,222,128,0.5)]" />
            </div>
            <p className="text-[10px] leading-relaxed">Pantry is 75% full. Time to restock essentials!</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <img src={profile?.photoURL || ''} alt="" className="w-9 h-9 rounded-full border-2 border-white dark:border-slate-800 shadow-sm" />
              <div className="overflow-hidden">
                <p className="font-bold text-xs truncate text-slate-800 dark:text-slate-200">{profile?.displayName || 'User'}</p>
                <p className="text-[10px] text-slate-500 truncate">{profile?.email}</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-bold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-xl transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar">
        <div className="max-w-7xl mx-auto p-6 lg:p-10">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-3 glass rounded-xl mb-6 shadow-sm border border-slate-100 dark:border-slate-800"
          >
            <Menu className="w-6 h-6 text-slate-600 dark:text-slate-300" />
          </button>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              {currentPage === 'dashboard' && <DashboardHome setPage={setCurrentPage} />}
              {currentPage === 'grocery-lists' && <GroceryListPage />}
              {currentPage === 'pantry' && <PantryPage />}
              {currentPage === 'budget' && <BudgetPage />}
              {currentPage === 'ai-assistant' && <AIAssistantPage />}
              {currentPage === 'settings' && <SettingsPage profile={profile} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
