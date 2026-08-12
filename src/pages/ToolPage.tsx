import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TOOLS_CONFIG } from '../config/toolsConfig';
import { Dropzone } from '../components/Dropzone';
import { ThumbnailGrid } from '../components/ThumbnailGrid';
import { HighCprAdBanner } from '../components/HighCprAdBanner';
import { mergePdfFiles, mergePagesByOrder } from '../utils/pdfMerger';
import { extractPdfPageRange } from '../utils/pdfSplitter';
import { compressPdfFile } from '../utils/pdfCompressor';
import { renderPdfThumbnails } from '../utils/pdfRenderer';
import { addWatermarkToPdf } from '../utils/pdfWatermark';
import { protectPdfWithPassword } from '../utils/pdfSecurity';
import { extractTextFromPdfOcr } from '../utils/pdfOcr';
import { convertImagesToPdf, convertMarkdownToPdf } from '../utils/imageToPdf';
import type { PdfFileItem, PdfPageThumbnail } from '../types/pdf';
import { Download, Sparkles, ShieldCheck, Check, HelpCircle, ArrowLeft, RefreshCw } from 'lucide-react';

interface ToolPageProps {
  toolId: string;
}

export const ToolPage: React.FC<ToolPageProps> = ({ toolId }) => {
  const navigate = useNavigate();
  const tool = TOOLS_CONFIG.find(t => t.id === toolId) || TOOLS_CONFIG[0];

  const [files, setFiles] = useState<PdfFileItem[]>([]);
  const [thumbnails, setThumbnails] = useState<PdfPageThumbnail[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadFilename, setDownloadFilename] = useState<string>('output.pdf');
  const [extractedOcrText, setExtractedOcrText] = useState<string | null>(null);

  const [password, setPassword] = useState('secret123');
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL');
  const [startPage, setStartPage] = useState(1);
  const [endPage, setEndPage] = useState(5);
  const [markdownInput, setMarkdownInput] = useState('# Project Report Notes\n\n- Task 1: Complete PDF engine integration\n- Task 2: Verify zero-server privacy\n\nAll tools run 100% locally in user browser.');

  useEffect(() => {
    document.title = tool.seoTitle;
    setFiles([]);
    setThumbnails([]);
    setDownloadUrl(null);
    setExtractedOcrText(null);
  }, [toolId, tool.seoTitle]);

  const handleFilesAdded = async (newRawFiles: File[]) => {
    const newItems: PdfFileItem[] = newRawFiles.map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      name: file.name,
      size: file.size
    }));

    const updatedFiles = [...files, ...newItems];
    setFiles(updatedFiles);

    if (tool.id === 'merge-pdf' || tool.id === 'rotate-pdf' || tool.id === 'split-pdf') {
      try {
        const firstPdf = updatedFiles[0]?.file;
        if (firstPdf && firstPdf.type.includes('pdf')) {
          const renderedPages = await renderPdfThumbnails(firstPdf);
          const thumbs: PdfPageThumbnail[] = renderedPages.map(p => ({
            pageIndex: p.pageIndex,
            fileId: updatedFiles[0].id,
            dataUrl: p.dataUrl,
            rotation: 0
          }));
          setThumbnails(thumbs);
        }
      } catch (err) {
        console.warn('Thumbnail preview rendering warning:', err);
      }
    }
  };

  const handleFileRemoved = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
    setThumbnails([]);
    setDownloadUrl(null);
  };

  const handleRotatePage = (index: number) => {
    setThumbnails(prev =>
      prev.map((t, idx) =>
        idx === index ? { ...t, rotation: (t.rotation + 90) % 360 } : t
      )
    );
  };

  const handleRemovePage = (index: number) => {
    setThumbnails(prev => prev.filter((_, idx) => idx !== index));
  };

  const handleExecuteTool = async () => {
    if (files.length === 0 && tool.id !== 'markdown-to-pdf') {
      alert('Please upload at least one file first.');
      return;
    }

    setIsProcessing(true);

    try {
      let outputBytes: Uint8Array | null = null;
      let outputName = `${tool.id}_output.pdf`;

      if (tool.id === 'merge-pdf') {
        if (thumbnails.length > 0) {
          const firstBlob = files[0].file;
          const pageItems = thumbnails.map(t => ({
            fileBlob: firstBlob,
            originalPageIndex: t.pageIndex,
            rotation: t.rotation
          }));
          outputBytes = await mergePagesByOrder(pageItems);
        } else {
          outputBytes = await mergePdfFiles(files.map(f => f.file));
        }
        outputName = 'merged_document.pdf';
      } else if (tool.id === 'split-pdf') {
        outputBytes = await extractPdfPageRange(files[0].file, startPage, endPage);
        outputName = `split_pages_${startPage}_to_${endPage}.pdf`;
      } else if (tool.id === 'compress-pdf') {
        const res = await compressPdfFile(files[0].file);
        outputBytes = res.bytes;
        outputName = 'compressed_document.pdf';
      } else if (tool.id === 'protect-pdf') {
        outputBytes = await protectPdfWithPassword(files[0].file, password);
        outputName = 'protected_document.pdf';
      } else if (tool.id === 'watermark-pdf') {
        outputBytes = await addWatermarkToPdf(files[0].file, { text: watermarkText });
        outputName = 'watermarked_document.pdf';
      } else if (tool.id === 'image-to-pdf') {
        outputBytes = await convertImagesToPdf(files.map(f => f.file));
        outputName = 'converted_images.pdf';
      } else if (tool.id === 'markdown-to-pdf') {
        outputBytes = await convertMarkdownToPdf(markdownInput);
        outputName = 'markdown_notes.pdf';
      } else if (tool.id === 'ocr-pdf') {
        const text = await extractTextFromPdfOcr(files[0].file);
        setExtractedOcrText(text);
        setIsProcessing(false);
        return;
      } else {
        outputBytes = await mergePdfFiles(files.map(f => f.file));
      }

      if (outputBytes) {
        const blob = new Blob([outputBytes], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        setDownloadUrl(url);
        setDownloadFilename(outputName);
      }
    } catch (err: any) {
      alert(`Error executing ${tool.name}: ` + (err.message || err));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-8 py-6">
      <button
        onClick={() => navigate('/')}
        className="inline-flex items-center space-x-2 text-xs font-bold app-text-muted hover:text-[#ff2a5f] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All PDF Tools</span>
      </button>

      <div className="p-6 rounded-3xl app-card space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-[#ff2a5f]/10 text-[#ff2a5f] border border-[#ff2a5f]/20">
                100% Client-Side
              </span>
              <span className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> No Server Uploads
              </span>
            </div>
            <h1 className="text-3xl font-extrabold app-text-headline mt-2">{tool.name}</h1>
            <p className="text-xs sm:text-sm app-text-muted mt-1 max-w-2xl">{tool.longDesc}</p>
          </div>

          <div className="flex flex-wrap gap-1">
            {tool.keywords.map((kw, i) => (
              <span key={i} className="text-[10px] px-2 py-0.5 rounded app-bg-page app-text-muted border app-border font-mono">
                #{kw}
              </span>
            ))}
          </div>
        </div>
      </div>

      <HighCprAdBanner />

      <div className="space-y-2">
        <div className="flex items-center space-x-2 text-xs font-extrabold text-[#ff2a5f] uppercase tracking-wider">
          <span className="w-5 h-5 rounded-full bg-[#ff2a5f] text-white flex items-center justify-center text-[10px]">1</span>
          <span>Step 1: Upload Your Documents</span>
        </div>

        {tool.id === 'markdown-to-pdf' ? (
          <div className="app-card rounded-2xl p-4 space-y-2">
            <label className="text-xs font-bold app-text-headline">Enter Markdown or Rich Text:</label>
            <textarea
              value={markdownInput}
              onChange={(e) => setMarkdownInput(e.target.value)}
              rows={10}
              className="w-full app-input rounded-xl p-4 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#ff2a5f]/50 resize-none"
            />
          </div>
        ) : (
          <Dropzone
            files={files}
            onFilesAdded={handleFilesAdded}
            onFileRemoved={handleFileRemoved}
            acceptTypes={tool.id === 'image-to-pdf' ? "image/png,image/jpeg,image/webp" : "application/pdf"}
          />
        )}
      </div>

      {(files.length > 0 || tool.id === 'markdown-to-pdf') && (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-xs font-extrabold text-[#ff2a5f] uppercase tracking-wider">
            <span className="w-5 h-5 rounded-full bg-[#ff2a5f] text-white flex items-center justify-center text-[10px]">2</span>
            <span>Step 2: Configure Tool Settings & Process</span>
          </div>

          <div className="p-5 rounded-2xl app-card flex flex-wrap items-center justify-between gap-4">
            {tool.id === 'protect-pdf' && (
              <div className="flex items-center space-x-2">
                <span className="text-xs app-text-headline font-bold">Enter Password:</span>
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="app-input text-xs rounded-lg px-3 py-1.5 font-mono"
                />
              </div>
            )}

            {tool.id === 'watermark-pdf' && (
              <div className="flex items-center space-x-2">
                <span className="text-xs app-text-headline font-bold">Watermark Text:</span>
                <input
                  type="text"
                  value={watermarkText}
                  onChange={(e) => setWatermarkText(e.target.value)}
                  className="app-input text-xs rounded-lg px-3 py-1.5 font-mono"
                />
              </div>
            )}

            {tool.id === 'split-pdf' && (
              <div className="flex items-center space-x-3 text-xs app-text-headline font-bold">
                <span>Extract Pages:</span>
                <input
                  type="number"
                  min={1}
                  value={startPage}
                  onChange={(e) => setStartPage(Number(e.target.value))}
                  className="w-16 app-input text-xs rounded-lg p-1.5 text-center"
                />
                <span>to</span>
                <input
                  type="number"
                  min={1}
                  value={endPage}
                  onChange={(e) => setEndPage(Number(e.target.value))}
                  className="w-16 app-input text-xs rounded-lg p-1.5 text-center"
                />
              </div>
            )}

            <button
              onClick={handleExecuteTool}
              disabled={isProcessing}
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#ff2a5f] to-amber-500 text-slate-950 font-extrabold text-sm hover:from-rose-500 hover:to-amber-400 transition-all shadow-lg shadow-rose-500/20 active:scale-95 cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Processing Client-Side...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-slate-950" />
                  <span>Process {tool.name} Now</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {thumbnails.length > 0 && (
        <ThumbnailGrid
          pages={thumbnails}
          onRotatePage={handleRotatePage}
          onRemovePage={handleRemovePage}
        />
      )}

      {extractedOcrText && (
        <div className="app-card rounded-2xl p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Extracted OCR Text</span>
            <button
              onClick={() => {
                navigator.clipboard.writeText(extractedOcrText);
                alert('Copied to clipboard!');
              }}
              className="px-3 py-1 text-xs font-bold rounded-lg app-bg-page border app-border app-text-headline hover:border-[#ff2a5f] cursor-pointer"
            >
              Copy Text
            </button>
          </div>
          <textarea
            readOnly
            value={extractedOcrText}
            rows={12}
            className="w-full app-input rounded-xl p-4 text-xs font-mono text-emerald-500 resize-none"
          />
        </div>
      )}

      {downloadUrl && (
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs font-extrabold text-emerald-500 uppercase tracking-wider">
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center text-[10px]">3</span>
            <span>Step 3: Download Your Saved File</span>
          </div>

          <div className="p-6 rounded-2xl app-card border-emerald-500/40 bg-gradient-to-r from-emerald-500/10 via-emerald-500/5 to-transparent flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2 text-emerald-500 font-bold text-base">
                <Check className="w-5 h-5" />
                <span>Processing Complete (100% On-Device)</span>
              </div>
              <p className="text-xs app-text-muted mt-0.5">
                Your file is ready to save. No copies were saved on any server.
              </p>
            </div>

            <a
              href={downloadUrl}
              download={downloadFilename}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-sm hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 active:scale-95 cursor-pointer"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              <span>Download {downloadFilename}</span>
            </a>
          </div>
        </div>
      )}

      <div className="space-y-4 pt-6 border-t app-border">
        <h3 className="text-lg font-bold app-text-headline flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#ff2a5f]" />
          Frequently Asked Questions about {tool.name}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tool.faqs.map((faq, idx) => (
            <div key={idx} className="app-card rounded-xl p-4 space-y-1">
              <div className="text-xs font-bold app-text-headline">{faq.question}</div>
              <div className="text-xs app-text-muted leading-relaxed">{faq.answer}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
