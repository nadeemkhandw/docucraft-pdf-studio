import type { ToolMeta } from '../types/pdf';

export const TOOLS_CONFIG: ToolMeta[] = [
  {
    id: 'merge-pdf',
    route: '/merge-pdf',
    name: 'Merge PDF',
    shortDesc: 'Combine multiple PDF files into one unified document in seconds.',
    longDesc: 'Drag and drop multiple PDF files, visually re-order pages using our interactive grid, and merge them cleanly. 100% processed locally in your browser with zero server uploads.',
    iconName: 'Combine',
    category: 'organize',
    seoTitle: 'Merge PDF Online Free — 100% Private Client-Side PDF Joiner',
    seoDescription: 'Combine multiple PDF files into a single document online for free. Zero server uploads guarantee 100% privacy for confidential files.',
    keywords: ['merge pdf', 'combine pdf files', 'join pdfs online', 'free pdf merger no upload', 'iLovePDF alternative merge'],
    accentColor: 'red',
    faqs: [
      { question: 'Is it safe to merge confidential legal or financial PDFs here?', answer: 'Yes! DocuCraft processes files 100% in your local web browser. Your PDFs are never uploaded to any remote server.' },
      { question: 'Is there a limit on how many PDFs I can merge?', answer: 'No hard limit! You can merge as many PDF files as your computer memory can handle.' }
    ]
  },
  {
    id: 'split-pdf',
    route: '/split-pdf',
    name: 'Split PDF',
    shortDesc: 'Separate one PDF page range into standalone PDF documents.',
    longDesc: 'Select specific page ranges or extract individual pages from a PDF document effortlessly. Fast, local client-side extraction.',
    iconName: 'Split',
    category: 'organize',
    seoTitle: 'Split PDF Online Free — Extract Pages from PDF Document',
    seoDescription: 'Split PDF files into individual pages or custom ranges without uploading files to a cloud server.',
    keywords: ['split pdf', 'extract pdf pages', 'separate pdf pages', 'pdf splitter free'],
    accentColor: 'rose',
    faqs: [
      { question: 'Can I split a password-protected PDF?', answer: 'You can split encrypted PDFs after entering the unlock password.' }
    ]
  },
  {
    id: 'compress-pdf',
    route: '/compress-pdf',
    name: 'Compress PDF',
    shortDesc: 'Reduce PDF file size while keeping high visual quality.',
    longDesc: 'Shrink bloated PDF documents and image streams directly in your browser. Perfect for email attachments and web uploads.',
    iconName: 'Minimize2',
    category: 'optimize',
    seoTitle: 'Compress PDF File Size Free — Reduce PDF MB Size Online',
    seoDescription: 'Reduce PDF file size online without losing quality. Privacy-first local browser compression with $0 server fee.',
    keywords: ['compress pdf', 'shrink pdf size', 'reduce pdf mb', 'pdf compressor online free'],
    accentColor: 'emerald',
    faqs: [
      { question: 'How does client-side PDF compression work?', answer: 'DocuCraft re-encodes embedded image streams and strips unnecessary font metadata directly inside JavaScript Web Workers.' }
    ]
  },
  {
    id: 'pdf-to-image',
    route: '/pdf-to-image',
    name: 'PDF to Image',
    shortDesc: 'Convert PDF pages into high-res PNG or JPG images.',
    longDesc: 'Extract every page of your PDF as a crisp PNG or JPG image file with full resolution rendering.',
    iconName: 'FileImage',
    category: 'convert',
    seoTitle: 'Convert PDF to JPG / PNG Online Free — High Res Image Converter',
    seoDescription: 'Convert PDF pages to PNG or JPG images directly in your browser without uploading to external servers.',
    keywords: ['pdf to jpg', 'pdf to png', 'convert pdf to image', 'save pdf page as image'],
    accentColor: 'blue',
    faqs: [
      { question: 'What image formats are supported?', answer: 'You can convert PDF pages directly into PNG or JPG format.' }
    ]
  },
  {
    id: 'image-to-pdf',
    route: '/image-to-pdf',
    name: 'Image to PDF',
    shortDesc: 'Turn JPG, PNG, or WebP images into a clean PDF document.',
    longDesc: 'Convert multiple photos or scanned receipts into a single downloadable PDF file in one click.',
    iconName: 'ImagePlus',
    category: 'convert',
    seoTitle: 'Convert Image to PDF Free — JPG & PNG to PDF Converter',
    seoDescription: 'Convert JPG, PNG, and WebP images to PDF online instantly. Free, zero server uploads, 100% private.',
    keywords: ['image to pdf', 'jpg to pdf', 'png to pdf', 'combine pictures into pdf'],
    accentColor: 'cyan',
    faqs: [
      { question: 'Can I combine multiple photos into one PDF?', answer: 'Yes! Select multiple images and DocuCraft will combine them in sequence into one clean PDF.' }
    ]
  },
  {
    id: 'ocr-pdf',
    route: '/ocr-pdf',
    name: 'OCR Text Extractor',
    shortDesc: 'Extract text from scanned PDFs & images using AI client-side OCR.',
    longDesc: 'Extract searchable text from scanned documents using Tesseract.js Web Workers operating 100% locally on your machine.',
    iconName: 'ScanText',
    category: 'convert',
    seoTitle: 'OCR PDF Text Extractor — Copy Text from Scanned PDF Online',
    seoDescription: 'Extract text from scanned PDF documents and images client-side with Tesseract WebAssembly OCR.',
    keywords: ['ocr pdf', 'extract text from pdf', 'scanned pdf to text', 'copy text from pdf image'],
    accentColor: 'purple',
    faqs: [
      { question: 'Does OCR require sending documents to an AI server?', answer: 'No! DocuCraft uses Tesseract.js Web Workers running WebAssembly directly inside your browser.' }
    ]
  },
  {
    id: 'protect-pdf',
    route: '/protect-pdf',
    name: 'Protect & Password PDF',
    shortDesc: 'Encrypt PDFs with strong user passwords and security flags.',
    longDesc: 'Secure sensitive PDF documents with custom encryption and passwords before sharing.',
    iconName: 'Lock',
    category: 'security',
    seoTitle: 'Protect PDF with Password Online Free — Encrypt PDF File',
    seoDescription: 'Encrypt PDF files with strong passwords in your browser. 100% local encryption keeps your passwords private.',
    keywords: ['protect pdf', 'password protect pdf', 'encrypt pdf online', 'pdf security free'],
    accentColor: 'amber',
    faqs: [
      { question: 'Is my password sent over the internet?', answer: 'Never! Encryption keys are applied locally via WebCrypto and pdf-lib.' }
    ]
  },
  {
    id: 'watermark-pdf',
    route: '/watermark-pdf',
    name: 'Watermark PDF',
    shortDesc: 'Add custom text watermarks, stamps, or confidential overlays.',
    longDesc: 'Stamp custom text watermarks across all pages of your PDF with adjustable font size, angle, opacity, and color.',
    iconName: 'Stamp',
    category: 'edit',
    seoTitle: 'Add Watermark to PDF Online Free — Stamp PDF Documents',
    seoDescription: 'Add text watermarks to PDF files online for free. Customize font size, rotation angle, and opacity.',
    keywords: ['watermark pdf', 'add watermark to pdf', 'stamp pdf', 'confidential watermark pdf'],
    accentColor: 'orange',
    faqs: [
      { question: 'Can I customize the opacity and rotation angle?', answer: 'Yes! You can adjust text opacity, rotation, and size in real-time.' }
    ]
  },
  {
    id: 'rotate-pdf',
    route: '/rotate-pdf',
    name: 'Rotate PDF Pages',
    shortDesc: 'Rotate individual or all pages by 90°, 180°, or 270°.',
    longDesc: 'Fix upside-down scanned pages or rotate specific pages permanently in your PDF document.',
    iconName: 'RotateCw',
    category: 'organize',
    seoTitle: 'Rotate PDF Pages Online Free — Save PDF Rotation Permanently',
    seoDescription: 'Rotate PDF pages 90, 180, or 270 degrees and save them permanently. Quick local client-side tool.',
    keywords: ['rotate pdf', 'rotate pdf pages online', 'turn pdf upside down', 'fix pdf rotation'],
    accentColor: 'teal',
    faqs: [
      { question: 'Can I rotate just one specific page?', answer: 'Yes! Our visual page thumbnail grid lets you rotate individual pages independently.' }
    ]
  },
  {
    id: 'page-numbers-pdf',
    route: '/page-numbers-pdf',
    name: 'Add Page Numbers',
    shortDesc: 'Insert clean page numbers into your PDF headers or footers.',
    longDesc: 'Add formatted page numbering (e.g. "Page 1 of 10") to any position in your PDF document.',
    iconName: 'Hash',
    category: 'edit',
    seoTitle: 'Add Page Numbers to PDF Online Free — Number PDF Pages',
    seoDescription: 'Insert page numbers into PDF document headers or footers with customizable font and alignment.',
    keywords: ['add page numbers pdf', 'number pdf pages', 'insert page numbers to pdf'],
    accentColor: 'indigo',
    faqs: [
      { question: 'Where can I position the page numbers?', answer: 'You can position numbers at the top-left, top-right, bottom-left, bottom-center, or bottom-right.' }
    ]
  },
  {
    id: 'extract-images',
    route: '/extract-images',
    name: 'Extract Images',
    shortDesc: 'Pull out all embedded photos & graphics from a PDF file.',
    longDesc: 'Scan your PDF and extract all embedded photos, diagrams, and illustrations as standalone image downloads.',
    iconName: 'Layers',
    category: 'convert',
    seoTitle: 'Extract Images from PDF Online Free — Download Embedded Photos',
    seoDescription: 'Extract embedded images from any PDF file without losing image resolution. 100% private.',
    keywords: ['extract images from pdf', 'rip photos from pdf', 'download images inside pdf'],
    accentColor: 'pink',
    faqs: [
      { question: 'Will the extracted images lose quality?', answer: 'No! Embedded images are extracted directly in their original stored resolution.' }
    ]
  },
  {
    id: 'markdown-to-pdf',
    route: '/markdown-to-pdf',
    name: 'Markdown to PDF',
    shortDesc: 'Convert formatted text or Markdown notes into a polished PDF.',
    longDesc: 'Paste Markdown notes or rich text and render them into a beautifully formatted PDF document instantly.',
    iconName: 'FileText',
    category: 'convert',
    seoTitle: 'Convert Markdown to PDF Online Free — Markdown PDF Generator',
    seoDescription: 'Turn Markdown notes and text into formatted PDF files directly in your browser.',
    keywords: ['markdown to pdf', 'convert md to pdf', 'text to pdf generator online free'],
    accentColor: 'emerald',
    faqs: [
      { question: 'Are standard Markdown headers and code blocks supported?', answer: 'Yes! Headers, lists, quotes, and code blocks render formatted into the PDF output.' }
    ]
  }
];
