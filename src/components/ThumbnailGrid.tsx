import React from 'react';
import { RotateCw, Trash2, Layers } from 'lucide-react';
import type { PdfPageThumbnail } from '../types/pdf';

interface ThumbnailGridProps {
  pages: PdfPageThumbnail[];
  onRotatePage: (pageIndex: number) => void;
  onRemovePage: (pageIndex: number) => void;
}

export const ThumbnailGrid: React.FC<ThumbnailGridProps> = ({
  pages,
  onRotatePage,
  onRemovePage
}) => {
  if (pages.length === 0) return null;

  return (
    <div className="app-card rounded-2xl p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold app-text-headline flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#ff2a5f]" />
          Interactive Page Reordering Grid ({pages.length} Pages)
        </h3>
        <span className="text-xs app-text-muted">Click rotate icon to turn page orientation</span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {pages.map((page, idx) => (
          <div
            key={idx}
            className="group relative p-2 rounded-xl app-bg-page border app-border flex flex-col items-center space-y-2 shadow-sm"
          >
            <div className="absolute top-3 left-3 z-10 px-2 py-0.5 rounded-md app-card border app-border text-[10px] font-bold font-mono app-text-headline shadow-xs">
              Page {idx + 1}
            </div>

            <div className="w-full h-36 app-card rounded-lg overflow-hidden flex items-center justify-center p-1 border app-border">
              <img
                src={page.dataUrl}
                alt={`Page ${idx + 1}`}
                style={{ transform: `rotate(${page.rotation}deg)` }}
                className="max-h-full max-w-full object-contain transition-transform duration-200 shadow-md"
              />
            </div>

            <div className="flex items-center space-x-2 pt-1">
              <button
                onClick={() => onRotatePage(idx)}
                className="p-1.5 rounded-lg app-card border app-border app-text-muted hover:text-[#ff2a5f] transition-colors cursor-pointer"
                title="Rotate 90° Clockwise"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onRemovePage(idx)}
                className="p-1.5 rounded-lg app-card border app-border app-text-muted hover:text-red-500 transition-colors cursor-pointer"
                title="Remove Page"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
