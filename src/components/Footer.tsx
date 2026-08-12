import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t app-border app-bg-card py-12 text-xs app-text-muted transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5 text-rose-500" />
              <span className="font-extrabold app-text-headline text-base">DocuCraft.PDF</span>
            </div>
            <p className="text-[11px] leading-relaxed app-text-muted">
              The 100% client-side privacy PDF tools studio. Merge, split, compress, convert, OCR, and encrypt PDFs with zero server uploads.
            </p>
            <div className="flex items-center space-x-1.5 text-[11px] text-emerald-500 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>100% Privacy • Browser WebAssembly Engine</span>
            </div>
          </div>

          <div>
            <div className="font-bold app-text-headline text-xs uppercase tracking-wider mb-3">Popular Tools</div>
            <ul className="space-y-2 text-[11px]">
              <li><Link to="/merge-pdf" className="hover:text-rose-500 transition-colors">Merge PDF Online</Link></li>
              <li><Link to="/split-pdf" className="hover:text-rose-500 transition-colors">Split & Extract PDF</Link></li>
              <li><Link to="/compress-pdf" className="hover:text-rose-500 transition-colors">Compress PDF Size</Link></li>
              <li><Link to="/ocr-pdf" className="hover:text-rose-500 transition-colors">OCR Text Extractor</Link></li>
              <li><Link to="/pdf-to-image" className="hover:text-rose-500 transition-colors">Convert PDF to JPG / PNG</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-bold app-text-headline text-xs uppercase tracking-wider mb-3">Security & Utility</div>
            <ul className="space-y-2 text-[11px]">
              <li><Link to="/protect-pdf" className="hover:text-rose-500 transition-colors">Protect & Encrypt PDF</Link></li>
              <li><Link to="/watermark-pdf" className="hover:text-rose-500 transition-colors">Watermark PDF Pages</Link></li>
              <li><Link to="/rotate-pdf" className="hover:text-rose-500 transition-colors">Rotate PDF Pages</Link></li>
              <li><Link to="/page-numbers-pdf" className="hover:text-rose-500 transition-colors">Add Page Numbers</Link></li>
              <li><Link to="/markdown-to-pdf" className="hover:text-rose-500 transition-colors">Markdown to PDF</Link></li>
            </ul>
          </div>

          <div>
            <div className="font-bold app-text-headline text-xs uppercase tracking-wider mb-3">High CPR SEO Keywords</div>
            <p className="text-[10px] app-text-subtle leading-relaxed">
              iLovePDF alternative, free online PDF merger no upload, compress PDF file size client side, local OCR PDF tesseract.js, password protect PDF browser, pdf-lib js, jspdf image converter.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t app-border flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] app-text-subtle">
          <div>© {new Date().getFullYear()} DocuCraft PDF Studio. Open Source Privacy Tools.</div>
          <div className="flex items-center space-x-4">
            <span className="hover:text-rose-500 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-rose-500 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-rose-500 flex items-center gap-1">
              <span>GitHub Open Source</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
