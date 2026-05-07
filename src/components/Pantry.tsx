import { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Calendar, 
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  MoreVertical,
  Minus,
  Box
} from 'lucide-react';
import { 
  collection, 
  query, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp, 
  orderBy
} from 'firebase/firestore';
import { db, auth } from '@/src/lib/firebase';
import { PantryItem, CATEGORIES } from '@/src/types';
import GlassCard from '@/src/components/GlassCard';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

export default function PantryPage() {
  const [items, setItems] = useState<PantryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItem, setNewItem] = useState({
    name: '',
    category: 'Other',
    quantity: 1,
    unit: 'pcs',
    expiryDate: '',
    lowStockThreshold: 1
  });

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'users', auth.currentUser.uid, 'pantry'),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PantryItem));
      setItems(docs);
    });

    return () => unsubscribe();
  }, [auth.currentUser]);

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name.trim() || !auth.currentUser) return;

    try {
      await addDoc(collection(db, 'users', auth.currentUser.uid, 'pantry'), {
        ...newItem,
        quantity: Number(newItem.quantity),
        lowStockThreshold: Number(newItem.lowStockThreshold),
        expiryDate: newItem.expiryDate ? new Date(newItem.expiryDate).toISOString() : null,
        updatedAt: serverTimestamp()
      });
      setNewItem({
        name: '',
        category: 'Other',
        quantity: 1,
        unit: 'pcs',
        expiryDate: '',
        lowStockThreshold: 1
      });
      setShowAddModal(false);
    } catch (err) {
      console.error(err);
    }
  };

  const updateQuantity = async (item: PantryItem, delta: number) => {
    if (!auth.currentUser) return;
    const itemRef = doc(db, 'users', auth.currentUser.uid, 'pantry', item.id);
    const newQty = Math.max(0, item.quantity + delta);
    await updateDoc(itemRef, {
      quantity: newQty,
      updatedAt: serverTimestamp()
    });
  };

  const deleteItem = async (itemId: string) => {
    if (!auth.currentUser) return;
    await deleteDoc(doc(db, 'users', auth.currentUser.uid, 'pantry', itemId));
  };

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(i => i.category === activeCategory);

  const lowStockCount = items.filter(i => i.quantity <= i.lowStockThreshold).length;

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-3">
            <Box className="w-8 h-8 text-green-500" />
            Stock Pantry
          </h1>
          <p className="text-slate-500">Track your staples and avoid running out of essentials.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="px-8 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-black rounded-2xl font-bold hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-900/10 dark:shadow-none"
        >
          <PlusCircle className="w-5 h-5" />
          Add to Pantry
        </button>
      </header>

      {lowStockCount > 0 && (
        <GlassCard className="p-4 bg-amber-500/10 border-amber-500/20" hoverEffect={false}>
          <div className="flex items-center gap-3 text-amber-600">
            <AlertTriangle className="w-5 h-5" />
            <p className="text-sm font-bold">You have {lowStockCount} items running low on stock!</p>
          </div>
        </GlassCard>
      )}

      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        {['All', ...CATEGORIES].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={cn(
              "whitespace-nowrap px-6 py-3 rounded-2xl font-bold text-xs transition-all uppercase tracking-wider",
              activeCategory === cat 
                ? "bg-green-500 text-white shadow-lg shadow-green-500/20" 
                : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-100 dark:border-slate-700 hover:bg-slate-50"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Pantry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <GlassCard className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-bold text-green-600 bg-green-50 dark:bg-green-900/30 px-2 py-0.5 rounded-full uppercase tracking-tighter mb-2 inline-block">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{item.name}</h3>
                  </div>
                  <button onClick={() => deleteItem(item.id)} className="p-2 text-slate-400 hover:text-rose-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => updateQuantity(item, -1)}
                      className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <div className="text-center">
                      <p className="text-2xl font-bold tabular-nums text-slate-800 dark:text-slate-100">{item.quantity}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{item.unit}</p>
                    </div>
                    <button 
                      onClick={() => updateQuantity(item, 1)}
                      className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center hover:bg-slate-200 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  
                  {item.quantity <= item.lowStockThreshold && (
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500" title="Low stock">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                  {item.expiryDate && (
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Calendar className="w-3.5 h-3.5 opacity-60" />
                      <span>Expires: {format(new Date(item.expiryDate), 'MMM d, yyyy')}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Stock Health</span>
                    <div className="flex-1 max-w-[100px] ml-4 h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full transition-all duration-700",
                          item.quantity <= item.lowStockThreshold ? "bg-amber-500" : "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"
                        )} 
                        style={{ width: `${Math.min(100, (item.quantity / (item.lowStockThreshold * 3 || 10)) * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Modal (Simple overlay for now) */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white dark:bg-slate-900 rounded-[40px] p-8 w-full max-w-lg shadow-2xl overflow-hidden relative border border-white/20"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 blur-3xl rounded-full" />
              <div className="relative">
                <h2 className="text-2xl font-bold mb-6 tracking-tight">New Pantry Item</h2>
                <form onSubmit={handleAddItem} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">Item Name</label>
                    <input 
                      autoFocus
                      required
                      placeholder="e.g. Rice, Olive Oil"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 ring-green-500/20 shadow-sm"
                      value={newItem.name}
                      onChange={e => setNewItem({...newItem, name: e.target.value})}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">Category</label>
                      <select 
                        className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-slate-800 dark:text-slate-100 outline-none shadow-sm cursor-pointer"
                        value={newItem.category}
                        onChange={e => setNewItem({...newItem, category: e.target.value})}
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">Quantity</label>
                      <div className="flex bg-slate-50 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-sm">
                        <input 
                          type="number"
                          className="w-full bg-transparent border-none p-4 text-slate-800 dark:text-slate-100 outline-none"
                          value={newItem.quantity}
                          onChange={e => setNewItem({...newItem, quantity: Number(e.target.value)})}
                        />
                        <select 
                          className="bg-transparent border-none pr-4 text-xs font-bold text-slate-400"
                          value={newItem.unit}
                          onChange={e => setNewItem({...newItem, unit: e.target.value})}
                        >
                          <option value="pcs">pcs</option>
                          <option value="kg">kg</option>
                          <option value="L">L</option>
                          <option value="packs">packs</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5 block">Expiry Date (Optional)</label>
                    <input 
                      type="date"
                      className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-slate-800 dark:text-slate-100 outline-none shadow-sm"
                      value={newItem.expiryDate}
                      onChange={e => setNewItem({...newItem, expiryDate: e.target.value})}
                    />
                  </div>
                  <div className="flex gap-4 pt-6">
                    <button 
                      type="button"
                      onClick={() => setShowAddModal(false)}
                      className="flex-1 py-4 text-slate-400 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-colors uppercase tracking-widest text-xs"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit"
                      className="flex-1 py-4 bg-green-500 text-white font-black rounded-2xl shadow-lg shadow-green-500/20 hover:scale-[1.02] transition-all uppercase tracking-widest text-xs"
                    >
                      Add to Stock
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
