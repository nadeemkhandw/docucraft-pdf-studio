import React, { useRef } from 'react';
import { UploadCloud, FileText, Trash2, Plus, ShieldCheck } from 'lucide-react';
import type { PdfFileItem } from '../types/pdf';

interface DropzoneProps {
  files: PdfFileItem[];
  onFilesAdded: (newFiles: File[]) => void;
  onFileRemoved: (id: string) => void;
  acceptTypes?: string;
  multiple?: boolean;
}

export const Dropzone: React.FC<DropzoneProps> = ({
  files,
  onFilesAdded,
  onFileRemoved,
  acceptTypes = "application/pdf,image/png,image/jpeg,image/webp",
  multiple = true
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesAdded(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesAdded(Array.from(e.target.files));
    }
  };

  return (
    <div className="space-y-4">
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className="app-card rounded-3xl p-8 border-2 border-dashed border-[#ff2a5f]/30 hover:border-[#ff2a5f] transition-all text-center cursor-pointer group"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptTypes}
          multiple={multiple}
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-[#ff2a5f]/10 border border-[#ff2a5f]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
            <UploadCloud className="w-8 h-8 text-[#ff2a5f]" />
          </div>

          <div>
            <h3 className="text-lg font-bold app-text-headline group-hover:text-[#ff2a5f] transition-colors">
              Drag & Drop PDF or Image files here
            </h3>
            <p className="text-xs app-text-muted mt-1">
              or click to browse from your computer (Unlimited file sizes)
            </p>
          </div>

          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full app-bg-page border app-border text-[11px] text-emerald-500 font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>100% Client-Side Browser Processing • Files Never Uploaded</span>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="app-card rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold app-text-headline uppercase tracking-wider">
              Selected Files ({files.length})
            </span>
            {multiple && (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center space-x-1 text-xs font-bold text-[#ff2a5f] hover:text-rose-600 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add More Files</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {files.map((fileItem) => (
              <div
                key={fileItem.id}
                className="p-3 rounded-xl app-bg-page border app-border flex items-center justify-between space-x-3 shadow-sm"
              >
                <div className="flex items-center space-x-3 overflow-hidden">
                  <div className="p-2 rounded-lg bg-[#ff2a5f]/10 border border-[#ff2a5f]/20 text-[#ff2a5f]">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="overflow-hidden">
                    <div className="text-xs font-bold app-text-headline truncate max-w-[150px]">{fileItem.name}</div>
                    <div className="text-[10px] app-text-muted">{(fileItem.size / (1024 * 1024)).toFixed(2)} MB</div>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileRemoved(fileItem.id);
                  }}
                  className="p-1.5 rounded-lg app-card border app-border app-text-muted hover:text-red-500 transition-colors cursor-pointer"
                  title="Remove File"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
