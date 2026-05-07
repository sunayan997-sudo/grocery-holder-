import { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Utensils, 
  RefreshCw, 
  ChefHat, 
  Plus, 
  ArrowRight,
  BrainCircuit,
  MessageSquare,
  History,
  Zap
} from 'lucide-react';
import { ai, generateRecipeIngredients } from '@/src/lib/gemini';
import GlassCard from '@/src/components/GlassCard';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

export default function AIAssistantPage() {
  const [activeTab, setActiveTab] = useState<'chat' | 'recipe'>('chat');
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([
    { role: 'ai', content: 'Hi! I am your personal grocery assistant. Ask me to suggest a recipe, help with budgeting, or manage your pantry!' }
  ]);
  const [recipeInput, setRecipeInput] = useState('');
  const [generatedRecipe, setGeneratedRecipe] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || !ai) return;

    const userMessage = chatInput;
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setChatInput('');
    setLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMessage,
        config: {
          systemInstruction: "You are an intelligent grocery assistant for 'Grocery Holder'. Help with lists, recipes, nutrition, and cost saving.",
        }
      });
      setMessages(prev => [...prev, { role: 'ai', content: response.text || "Sorry, I couldn't process that." }]);
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'ai', content: "An error occurred. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  const handleRecipeGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipeInput.trim()) return;

    setLoading(true);
    const result = await generateRecipeIngredients(recipeInput);
    if (result) {
      setGeneratedRecipe(result);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center space-y-4">
        <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-600 rounded-[24px] flex items-center justify-center mx-auto shadow-xl shadow-orange-500/20">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">AI Assistant</h1>
        <p className="text-slate-500">Your personal intelligence for shopping, cooking, and saving.</p>
        
        <div className="flex items-center justify-center gap-2 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl w-fit mx-auto mt-8 relative z-10">
          <button 
            onClick={() => setActiveTab('chat')}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
              activeTab === 'chat' ? "bg-white dark:bg-slate-800 shadow-md text-slate-900 dark:text-white" : "text-slate-500 hover:text-slate-700"
            )}
          >
            Smart Chat
          </button>
          <button 
            onClick={() => setActiveTab('recipe')}
            className={cn(
              "px-6 py-2.5 rounded-xl text-sm font-bold transition-all",
              activeTab === 'recipe' ? "bg-white dark:bg-slate-800 shadow-md text-slate-900 dark:text-white" : "text-slate-500 hover:text-slate-700"
            )}
          >
            Recipe Generator
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {activeTab === 'chat' ? (
          <motion.div
            key="chat"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <GlassCard className="h-[500px] flex flex-col p-0">
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed",
                      m.role === 'user' 
                        ? "bg-green-600 text-white rounded-tr-none shadow-lg shadow-green-500/20" 
                        : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-tl-none font-medium"
                    )}>
                      <div className="prose prose-sm dark:prose-invert max-w-none markdown-body">
                        <ReactMarkdown>{m.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-3xl rounded-tl-none">
                      <RefreshCw className="w-4 h-4 text-zinc-400 animate-spin" />
                    </div>
                  </div>
                )}
              </div>
              <form onSubmit={handleChat} className="p-6 pt-0">
                <GlassCard className="p-2 px-4 flex items-center gap-2 border-zinc-100 bg-zinc-50 dark:bg-zinc-800 dark:border-zinc-700" hoverEffect={false}>
                  <BrainCircuit className="w-5 h-5 text-zinc-400" />
                  <input 
                    type="text" 
                    placeholder="Ask anything about groceries..." 
                    className="bg-transparent border-none outline-none flex-1 py-3 text-sm"
                    value={chatInput}
                    onChange={e => setChatInput(e.target.value)}
                  />
                  <button 
                    type="submit"
                    disabled={loading || !chatInput.trim()}
                    className="p-3 bg-green-600 text-white rounded-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 shadow-lg shadow-green-500/20"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </GlassCard>
              </form>
            </GlassCard>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Suggest a healthy weekly meal plan",
                "How to store vegetables to last longer?",
                "Suggest ways to save ₹500 this week"
              ].map((q, i) => (
                <button 
                  key={i} 
                  onClick={() => setChatInput(q)}
                  className="p-4 rounded-2xl bg-white/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 text-slate-500 text-xs font-medium hover:bg-white dark:hover:bg-slate-900 transition-colors text-left leading-tight shadow-sm"
                >
                  {q}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="recipe"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <GlassCard className="p-8">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <ChefHat className="w-6 h-6 text-orange-500" />
                Generate Instant Grocery List from Recipe
              </h3>
              <form onSubmit={handleRecipeGenerate} className="flex flex-col sm:flex-row gap-4 mb-8">
                <input 
                  type="text" 
                  placeholder="Enter recipe name (e.g. Paneer Butter Masala)..." 
                  className="flex-1 bg-slate-50 dark:bg-slate-800 border-none rounded-2xl p-4 text-slate-800 dark:text-slate-100 outline-none focus:ring-2 ring-green-500/20 shadow-sm"
                  value={recipeInput}
                  onChange={e => setRecipeInput(e.target.value)}
                />
                <button 
                  type="submit"
                  disabled={loading || !recipeInput.trim()}
                  className="px-8 py-4 bg-green-500 text-white rounded-2xl font-bold hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-500/20"
                >
                  {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  Generate List
                </button>
              </form>

              {generatedRecipe && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">Ingredients for {generatedRecipe.recipeName}</h4>
                    <button className="flex items-center gap-2 text-sm font-bold text-green-600 bg-green-50 dark:bg-green-900/30 px-6 py-2 rounded-xl hover:bg-green-100 transition-colors">
                      <Plus className="w-4 h-4" />
                      Add to List
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {generatedRecipe.ingredients.map((ing: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <span className="font-medium">{ing.name}</span>
                        <span className="text-xs font-bold text-slate-400">{ing.quantity} {ing.unit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!generatedRecipe && !loading && (
                <div className="text-center py-10 opacity-30">
                  <Utensils className="w-20 h-20 mx-auto mb-4" />
                  <p className="font-medium">Enter a recipe name to generate ingredients</p>
                </div>
              )}
            </GlassCard>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassCard className="p-6 bg-gradient-to-br from-rose-500/5 to-orange-500/5 border-orange-500/10">
                <h4 className="font-bold flex items-center gap-2 mb-2 text-rose-600">
                  <History className="w-4 h-4" />
                  Recent Recipes
                </h4>
                <div className="space-y-2">
                  {["Butter Chicken", "Dal Tadka", "Veggie Pasta"].map((r, i) => (
                    <button key={i} className="w-full flex items-center justify-between p-3 rounded-xl bg-white/50 dark:bg-white/5 text-sm hover:bg-white transition-colors">
                      <span>{r}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-6 bg-gradient-to-br from-blue-500/5 to-teal-500/5 border-blue-500/10">
                <h4 className="font-bold flex items-center gap-2 mb-2 text-blue-600">
                  <Zap className="w-4 h-4" />
                  Trending this week
                </h4>
                <div className="space-y-2 text-sm text-slate-500">
                  <p>1. Homemade Pizza Dough</p>
                  <p>2. Mediterranean Salad</p>
                  <p>3. High-Protein Smoothie</p>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
