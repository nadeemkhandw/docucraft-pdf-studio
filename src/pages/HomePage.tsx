import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOOLS_CONFIG } from '../config/toolsConfig';
import { HighCprAdBanner } from '../components/HighCprAdBanner';
import { ShieldCheck, Zap, FileText, ArrowRight, Search, Filter } from 'lucide-react';

export const HomePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', title: 'All PDF Tools', count: TOOLS_CONFIG.length },
    { id: 'organize', title: 'Organize', count: TOOLS_CONFIG.filter(t => t.category === 'organize').length },
    { id: 'optimize', title: 'Optimize', count: TOOLS_CONFIG.filter(t => t.category === 'optimize').length },
    { id: 'convert', title: 'Convert', count: TOOLS_CONFIG.filter(t => t.category === 'convert').length },
    { id: 'security', title: 'Security', count: TOOLS_CONFIG.filter(t => t.category === 'security').length },
    { id: 'edit', title: 'Edit & Format', count: TOOLS_CONFIG.filter(t => t.category === 'edit').length },
  ];

  const filteredTools = TOOLS_CONFIG.filter((tool) => {
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getBadgeClass = (category: string) => {
    switch (category) {
      case 'organize': return 'badge-organize';
      case 'optimize': return 'badge-optimize';
      case 'convert': return 'badge-convert';
      case 'security': return 'badge-security';
      case 'edit': return 'badge-edit';
      default: return 'badge-organize';
    }
  };

  return (
    <div className="space-y-10 py-6">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#ff2a5f]/10 border border-[#ff2a5f]/20 text-xs font-extrabold text-[#ff2a5f]">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>100% Client-Side Engine • Zero Server Uploads • 100% Private</span>
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold app-text-headline tracking-tight leading-tight">
          Every PDF Tool You Need, <span className="bg-gradient-to-r from-[#ff2a5f] via-amber-500 to-emerald-500 bg-clip-text text-transparent">100% Private</span> & Free
        </h1>

        <p className="text-sm sm:text-base app-text-muted">
          Process confidential documents directly inside your browser. No registration required, no file size limits, and zero server storage.
        </p>

        <div className="max-w-xl mx-auto pt-2">
          <div className="relative">
            <Search className="w-5 h-5 app-text-subtle absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PDF tools (e.g. Merge, Split, Compress, OCR, Watermark)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl app-input text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2a5f]/50 shadow-md"
            />
          </div>
        </div>
      </div>

      <HighCprAdBanner />

      <div className="flex items-center justify-between border-b app-border pb-4 gap-4 overflow-x-auto no-scrollbar">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-[#ff2a5f]" />
          <span className="text-xs font-bold app-text-headline uppercase tracking-wider">Filter Category:</span>
        </div>

        <div className="flex space-x-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#ff2a5f] text-white shadow-md shadow-[#ff2a5f]/20'
                  : 'app-card app-text-muted hover:text-[#ff2a5f]'
              }`}
            >
              {cat.title} ({cat.count})
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold app-text-headline flex items-center gap-2">
            <Zap className="w-5 h-5 text-[#ff2a5f]" />
            PDF Tools Suite ({filteredTools.length} Tools)
          </h2>
          <span className="text-xs app-text-muted">100% Free • Unlimited Files</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredTools.map((tool) => (
            <Link
              key={tool.id}
              to={tool.route}
              className="group app-card rounded-2xl p-5 flex flex-col justify-between space-y-4 cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl app-bg-page border app-border flex items-center justify-center text-[#ff2a5f] group-hover:scale-110 group-hover:bg-[#ff2a5f] group-hover:text-white transition-all">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full ${getBadgeClass(tool.category)}`}>
                    {tool.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold app-text-headline group-hover:text-[#ff2a5f] transition-colors flex items-center justify-between">
                    <span>{tool.name}</span>
                    <ArrowRight className="w-4 h-4 app-text-subtle group-hover:text-[#ff2a5f] group-hover:translate-x-1 transition-all" />
                  </h3>
                  <p className="text-xs app-text-muted mt-1.5 leading-relaxed line-clamp-2">
                    {tool.shortDesc}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t app-border flex items-center justify-between text-[11px] font-mono">
                <span className="app-text-muted flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Client-Side
                </span>
                <span className="text-[#ff2a5f] font-bold">Launch →</span>
              </div>
            </Link>
          ))}
        </div>

        {filteredTools.length === 0 && (
          <div className="app-card rounded-2xl p-12 text-center app-text-muted">
            No PDF tools found matching "{searchQuery}". Try searching for "merge", "split", or "compress".
          </div>
        )}
      </div>
    </div>
  );
};
