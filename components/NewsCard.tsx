import React from 'react';
import { NewsItem } from '../types';
import { Share2, ExternalLink, Clock, ChevronDown } from 'lucide-react';

interface NewsCardProps {
  item: NewsItem;
  isActive: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ item, isActive }) => {
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: item.summary,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share canceled');
      }
    } else {
      alert("Sharing is not supported on this browser context.");
    }
  };

  return (
    <div className={`w-full h-full snap-center flex-shrink-0 relative overflow-hidden bg-slate-900 flex flex-col transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
      
      {/* Background Image Area (Top 45%) */}
      <div className="h-[45%] w-full relative">
        <div className="absolute inset-0 bg-gray-800 animate-pulse" /> {/* Placeholder while loading */}
        <img 
          src={item.imageUrl} 
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-in-out hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4 bg-blue-600/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-lg">
          {item.category}
        </div>
      </div>

      {/* Content Area (Bottom 55%) */}
      <div className="h-[55%] w-full px-6 py-4 flex flex-col justify-between bg-slate-900 z-10">
        <div>
          {/* Header Info */}
          <div className="flex items-center space-x-2 mb-3 text-slate-400 text-xs font-medium">
             <span className="text-blue-400 font-bold">{item.source}</span>
             <span>•</span>
             <span className="flex items-center"><Clock size={12} className="mr-1"/> {item.timeAgo}</span>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold font-serif leading-tight text-white mb-4 drop-shadow-md">
            {item.title}
          </h2>

          {/* Summary */}
          <p className="text-slate-300 text-base leading-relaxed font-light tracking-wide">
            {item.summary}
          </p>

          <div className="mt-4 text-xs text-slate-500 italic">
            Powered by AI • Short summary
          </div>
        </div>

        {/* Footer Actions */}
        <div className="w-full pb-6">
          <div className="flex items-center justify-between mt-4 border-t border-slate-800 pt-4">
             <button 
                onClick={handleShare}
                className="flex items-center space-x-2 text-slate-400 hover:text-white transition-colors"
             >
                <div className="p-2 bg-slate-800 rounded-full hover:bg-slate-700">
                   <Share2 size={18} />
                </div>
                <span className="text-xs font-medium">Share</span>
             </button>

             <a 
                href={item.sourceUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-slate-400 hover:text-blue-400 transition-colors group"
             >
                <span className="text-xs font-medium group-hover:underline">Read Original</span>
                <div className="p-2 bg-slate-800 rounded-full group-hover:bg-slate-700 group-hover:text-blue-400">
                   <ExternalLink size={18} />
                </div>
             </a>
          </div>
          
          {/* Subtle Swipe Hint */}
          <div className="w-full flex justify-center mt-6 animate-bounce opacity-30">
             <ChevronDown size={24} color="white"/>
          </div>
        </div>
      </div>
    </div>
  );
};