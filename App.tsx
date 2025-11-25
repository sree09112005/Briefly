import React, { useState, useEffect, useRef, useCallback } from 'react';
import { NewsItem, Category } from './types';
import { fetchNewsByCategory } from './services/geminiService';
import { NewsCard } from './components/NewsCard';
import { Loader } from './components/Loader';
import { CategoryNav } from './components/CategoryNav';
import { RefreshCcw } from 'lucide-react';

const App: React.FC = () => {
  const [currentCategory, setCurrentCategory] = useState<Category>(Category.TOP_STORIES);
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Load news function
  const loadNews = useCallback(async (category: Category) => {
    setLoading(true);
    setError(null);
    setNews([]); // Clear current news to show loader
    setActiveIndex(0); // Reset scroll position visually

    try {
      const items = await fetchNewsByCategory(category);
      if (items.length === 0) {
        setError("Unable to generate news at this moment. Please try again.");
      } else {
        setNews(items);
      }
    } catch (err) {
      setError("An unexpected error occurred.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadNews(currentCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only runs once on mount. Category changes handled by handler.

  // Handle category switch
  const handleCategoryChange = (category: Category) => {
    if (category === currentCategory) return;
    setCurrentCategory(category);
    loadNews(category);
  };

  // Scroll spy to determine active card
  const handleScroll = () => {
    if (!containerRef.current) return;
    
    const container = containerRef.current;
    const scrollPosition = container.scrollTop;
    const itemHeight = container.clientHeight;
    
    const index = Math.round(scrollPosition / itemHeight);
    if (index !== activeIndex && index >= 0 && index < news.length) {
        setActiveIndex(index);
    }
  };

  return (
    <div className="relative w-full h-[100dvh] bg-slate-950 overflow-hidden flex flex-col items-center justify-center">
      
      {/* Category Navigation (Sticky Top) */}
      <CategoryNav 
        currentCategory={currentCategory} 
        onSelect={handleCategoryChange}
        disabled={loading}
      />

      {/* Main Content Area */}
      <div className="w-full h-full max-w-md mx-auto relative bg-slate-900 shadow-2xl overflow-hidden md:border-x md:border-slate-800">
        
        {loading ? (
          <Loader />
        ) : error ? (
           <div className="flex flex-col items-center justify-center h-full px-8 text-center">
             <div className="text-red-400 mb-4 bg-red-900/20 p-4 rounded-full">
               <RefreshCcw size={32} />
             </div>
             <h3 className="text-xl font-bold text-white mb-2">Oops!</h3>
             <p className="text-slate-400 mb-6">{error}</p>
             <button 
               onClick={() => loadNews(currentCategory)}
               className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-colors"
             >
               Try Again
             </button>
           </div>
        ) : (
          <div 
            ref={containerRef}
            onScroll={handleScroll}
            className="w-full h-full overflow-y-scroll snap-y-mandatory no-scrollbar scroll-smooth"
          >
            {news.map((item, index) => (
              <NewsCard 
                key={item.id} 
                item={item} 
                isActive={index === activeIndex}
              />
            ))}
            
            {/* End of Feed Message */}
            <div className="w-full h-full snap-center flex flex-col items-center justify-center bg-slate-950 text-slate-500 p-8 text-center">
               <p className="text-lg font-medium text-slate-300 mb-2">You're all caught up!</p>
               <p className="text-sm mb-6">That's the latest in {currentCategory}.</p>
               <button 
                 onClick={() => {
                    containerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                 }}
                 className="text-blue-400 hover:text-blue-300 text-sm font-semibold uppercase tracking-wider"
               >
                 Back to Top
               </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Helper (Visible only on large screens) */}
      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 text-slate-500 text-sm max-w-[200px]">
        <h4 className="font-bold text-slate-300 mb-2">How to use</h4>
        <ul className="list-disc pl-4 space-y-1">
            <li>Select a category from the top.</li>
            <li>Scroll down (or swipe) to read summaries.</li>
            <li>Click "Read Original" for the full story.</li>
        </ul>
      </div>

    </div>
  );
};

export default App;