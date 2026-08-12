export interface PdfFileItem {
  id: string;
  file: File;
  name: string;
  size: number;
  pageCount?: number;
  previewUrl?: string;
}

export interface PdfPageThumbnail {
  pageIndex: number; // 0-indexed
  fileId: string;
  dataUrl: string;
  rotation: number; // 0, 90, 180, 270
}

export type ToolCategory = 'organize' | 'optimize' | 'convert' | 'security' | 'edit';

export interface ToolMeta {
  id: string;
  route: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  iconName: string;
  category: ToolCategory;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  faqs: Array<{ question: string; answer: string }>;
  accentColor: string;
}
