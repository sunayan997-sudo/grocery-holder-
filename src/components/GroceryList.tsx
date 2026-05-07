import { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Circle, 
  Clock, 
  Tag, 
  MoreVertical,
  Filter,
  PlusCircle,
  Users,
  ChevronDown,
  ShoppingBasket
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
  where,
  orderBy
} from 'firebase/firestore';
import { db, auth } from '@/src/lib/firebase';
import { GroceryItem, GroceryList as GroceryListType, CATEGORIES, Priority } from '@/src/types';
import GlassCard from '@/src/components/GlassCard';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function GroceryListPage() {
  const [lists, setLists] = useState<GroceryListType[]>([]);
  const [selectedList, setSelectedList] = useState<GroceryListType | null>(null);
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [newItemName, setNewItemName] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListName, setNewListName] = useState('');

  // Fetch Lists
  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, 'grocery_lists'),
      where('members', 'array-contains', auth.currentUser.uid),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GroceryListType));
      setLists(docs);
      if (docs.length > 0 && !selectedList) {
        setSelectedList(docs[0]);
      }
    });

    return () => unsubscribe();
  }, [auth.currentUser]);

  // Fetch Items for selected list
  useEffect(() => {
    if (!selectedList) return;

    const q = query(
      collection(db, 'grocery_lists', selectedList.id, 'items'),
      orderBy('isCompleted', 'asc'),
      orderBy('updatedAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GroceryItem));
      setItems(docs);
    });

    return () => unsubscribe();
  }, [selectedList]);

  const handleAddList = async () => {
    if (!newListName.trim() || !auth.currentUser) return;
    try {
      await addDoc(collection(db, 'grocery_lists'), {
        name: newListName,
        ownerId: auth.currentUser.uid,
        members: [auth.currentUser.uid],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNewListName('');
      setIsAddingList(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim() || !selectedList || !auth.currentUser) return;

    try {
      await addDoc(collection(db, 'grocery_lists', selectedList.id, 'items'), {
        name: newItemName,
        category: 'Other',
        quantity: 1,
        unit: 'pcs',
        isCompleted: false,
        priority: 'medium',
        addedBy: auth.currentUser.uid,
        updatedAt: serverTimestamp()
      });
      setNewItemName('');
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (item: GroceryItem) => {
    if (!selectedList) return;
    const itemRef = doc(db, 'grocery_lists', selectedList.id, 'items', item.id);
    await updateDoc(itemRef, {
      isCompleted: !item.isCompleted,
      updatedAt: serverTimestamp()
    });
  };

  const deleteItem = async (itemId: string) => {
    if (!selectedList) return;
    await deleteDoc(doc(db, 'grocery_lists', selectedList.id, 'items', itemId));
  };

  const filteredItems = activeCategory === 'All' 
    ? items 
    : items.filter(i => i.category === activeCategory);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar: Lists */}
      <div className="lg:col-span-1 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest text-[10px]">My Lists</h2>
          <button 
            onClick={() => setIsAddingList(true)}
            className="p-1.5 rounded-xl bg-green-500 text-white hover:bg-green-600 transition-colors shadow-lg shadow-green-500/20"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <AnimatePresence>
          {isAddingList && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <GlassCard className="p-3 mb-3 border-green-500/20 bg-green-50/50 dark:bg-green-950/20" hoverEffect={false}>
                <input 
                  autoFocus
                  placeholder="List name..."
                  className="bg-transparent text-sm w-full outline-none mb-2 font-medium"
                  value={newListName}
                  onChange={(e) => setNewListName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddList()}
                />
                <div className="flex justify-end gap-2">
                  <button onClick={() => setIsAddingList(false)} className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Cancel</button>
                  <button onClick={handleAddList} className="text-[10px] text-green-600 font-black uppercase tracking-wider">Save</button>
                </div>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-2">
          {lists.map(list => (
            <button
              key={list.id}
              onClick={() => setSelectedList(list)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-3xl transition-all duration-300 group",
                selectedList?.id === list.id 
                  ? "bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none ring-1 ring-slate-100 dark:ring-slate-700" 
                  : "hover:bg-white/50 dark:hover:bg-slate-900/50 text-slate-500"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  selectedList?.id === list.id ? "bg-green-500 ring-4 ring-green-500/20 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "bg-slate-300"
                )} />
                <span className={cn("font-bold text-sm", selectedList?.id === list.id ? "text-slate-900 dark:text-white" : "text-slate-500 group-hover:text-slate-700")}>{list.name}</span>
              </div>
              <ChevronDown className="w-4 h-4 opacity-30" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Content: Items */}
      <div className="lg:col-span-3 space-y-6">
        {selectedList ? (
          <>
            <motion.header 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass p-6 rounded-[40px] border-white/20 shadow-xl shadow-slate-200/20 dark:shadow-none"
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <ShoppingBasket className="w-5 h-5 text-green-500" />
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">{selectedList.name}</h1>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <Users className="w-3 h-3" />
                  <span>{selectedList.members.length} members sharing</span>
                </div>
              </div>
              <form onSubmit={handleAddItem} className="flex-1 max-w-md">
                <GlassCard className="p-1 px-4 flex items-center gap-2 border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50" hoverEffect={false}>
                  <PlusCircle className="w-5 h-5 text-green-500" />
                  <input 
                    type="text" 
                    placeholder="Quick add (e.g. Milk 2L)..." 
                    className="bg-transparent border-none outline-none text-sm flex-1 py-3"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                  />
                  <button type="submit" className="text-[10px] font-black text-green-600 bg-green-50 dark:bg-green-900/30 px-6 py-2 rounded-xl hover:bg-green-100 transition-colors uppercase tracking-wider">
                    ADD ITEM
                  </button>
                </GlassCard>
              </form>
            </motion.header>

            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
              {['All', ...CATEGORIES].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "whitespace-nowrap px-6 py-3 rounded-2xl font-bold text-xs transition-all uppercase tracking-wider shadow-sm",
                    activeCategory === cat 
                      ? "bg-slate-900 dark:bg-white text-white dark:text-black shadow-lg shadow-slate-400/20" 
                      : "bg-white dark:bg-slate-800 text-slate-500 border border-slate-100 dark:border-slate-700 hover:bg-slate-50"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Items List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {filteredItems.map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <GlassCard className={cn(
                      "p-4 flex items-center justify-between group",
                      item.isCompleted && "opacity-60"
                    )}>
                      <div className="flex items-center gap-4 flex-1">
                        <button 
                          onClick={() => toggleComplete(item)}
                          className={cn(
                            "w-9 h-9 rounded-full flex items-center justify-center transition-all shadow-sm",
                            item.isCompleted 
                              ? "bg-green-500 text-white shadow-green-500/20" 
                              : "glass border-slate-200 dark:border-slate-700 text-slate-300 hover:border-green-500"
                          )}
                        >
                          {item.isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <Circle className="w-5 h-5" />}
                        </button>
                        <div className={cn("flex-1", item.isCompleted && "line-through text-slate-400 opacity-70")}>
                          <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">{item.name}</h3>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[9px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 uppercase font-bold tracking-widest border border-slate-200/50 dark:border-slate-700/50">
                              {item.category}
                            </span>
                            {item.note && (
                              <span className="text-[10px] text-slate-400 italic flex items-center gap-1">
                                <Tag className="w-2.5 h-2.5" />
                                {item.note}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all">
                        <button 
                          onClick={() => deleteItem(item.id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl transition-colors shadow-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredItems.length === 0 && (
              <div className="text-center py-20">
                <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-zinc-300" />
                </div>
                <h3 className="text-zinc-500 font-medium">No items found in {activeCategory}</h3>
              </div>
            )}
          </>
        ) : (
          <div className="h-[60vh] flex flex-col items-center justify-center text-center p-10 bg-white/50 dark:bg-zinc-900/50 rounded-[40px] border border-white/20">
            <ShoppingBasket className="w-16 h-16 text-zinc-300 mb-6" />
            <h2 className="text-xl font-bold dark:text-white mb-2">Selete a list to start shopping</h2>
            <p className="text-zinc-500">Create your first grocery list from the sidebar or select an existing one.</p>
          </div>
        )}
      </div>
    </div>
  );
}
