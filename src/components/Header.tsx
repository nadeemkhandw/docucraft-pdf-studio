import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronDown, Sparkles, FileText, Sun, Moon, Zap, Layers } from 'lucide-react';
import { TOOLS_CONFIG } from '../config/toolsConfig';

interface HeaderProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 app-bg-panel border-b app-border backdrop-blur-md transition-colors duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#ff2a5f] via-rose-500 to-amber-500 p-0.5 shadow-lg shadow-rose-500/25 group-hover:scale-105 transition-transform">
              <div className="w-full h-full app-bg-page rounded-[10px] flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#ff2a5f] fill-[#ff2a5f]/20" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight app-text-headline">DocuCraft<span className="text-[#ff2a5f]">.PDF</span></span>
                <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full badge-organize">
                  Privacy First
                </span>
              </div>
              <p className="text-xs app-text-muted hidden sm:block">100% Client-Side PDF Tools Studio</p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-1.5 text-xs font-bold app-text-headline hover:text-[#ff2a5f] transition-colors cursor-pointer py-2"
              >
                <Layers className="w-4 h-4 text-[#ff2a5f]" />
                <span>All Tools ({TOOLS_CONFIG.length})</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${dropdownOpen ? 'rotate-180 text-[#ff2a5f]' : ''}`} />
              </button>

              {dropdownOpen && (
                <div 
                  className="absolute left-0 mt-2 w-80 app-card rounded-2xl p-3 border app-border shadow-2xl z-50 grid grid-cols-1 gap-1 max-h-[420px] overflow-y-auto"
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  {TOOLS_CONFIG.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => {
                        navigate(tool.route);
                        setDropdownOpen(false);
                      }}
                      className="flex items-center space-x-3 p-2.5 rounded-xl hover:bg-[#ff2a5f]/10 text-left transition-colors cursor-pointer group"
                    >
                      <div className="p-1.5 rounded-lg app-bg-page border app-border text-[#ff2a5f]">
                        <Zap className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold app-text-headline group-hover:text-[#ff2a5f] transition-colors">{tool.name}</div>
                        <div className="text-[10px] app-text-muted truncate max-w-[200px]">{tool.shortDesc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link to="/merge-pdf" className="text-xs font-semibold app-text-muted hover:text-[#ff2a5f] transition-colors">Merge PDF</Link>
            <Link to="/split-pdf" className="text-xs font-semibold app-text-muted hover:text-[#ff2a5f] transition-colors">Split PDF</Link>
            <Link to="/compress-pdf" className="text-xs font-semibold app-text-muted hover:text-[#ff2a5f] transition-colors">Compress PDF</Link>
            <Link to="/ocr-pdf" className="text-xs font-semibold app-text-muted hover:text-[#ff2a5f] transition-colors">OCR Scanned PDF</Link>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl app-card border app-border hover:scale-105 transition-all cursor-pointer shadow-sm flex items-center gap-1.5"
              title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="text-[11px] font-bold text-amber-400">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span className="text-[11px] font-bold text-indigo-600">Dark Mode</span>
                </>
              )}
            </button>

            <div className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-full app-card border app-border text-xs">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span className="font-bold app-text-headline">Zero Uploads</span>
              <span className="app-text-subtle">•</span>
              <span className="app-text-muted">100% On-Device</span>
            </div>

            <button
              onClick={() => alert("DocuCraft Enterprise Desktop & Bulk API coming soon! All browser tools remain 100% free.")}
              className="inline-flex items-center space-x-2 px-4 py-2 text-xs font-bold rounded-xl bg-gradient-to-r from-[#ff2a5f] to-amber-500 text-slate-950 hover:from-rose-500 hover:to-amber-400 transition-all shadow-md shadow-rose-500/20 cursor-pointer active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 fill-slate-950" />
              <span>Get Enterprise</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
