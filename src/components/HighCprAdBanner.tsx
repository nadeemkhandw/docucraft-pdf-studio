import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';

export const HighCprAdBanner: React.FC = () => {
  return (
    <div className="my-8 p-4 rounded-2xl app-card flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-extrabold app-text-headline">Featured Security Sponsor</span>
            <span className="text-[9px] uppercase px-1.5 py-0.2 rounded app-bg-page app-text-muted border app-border font-bold">Ad</span>
          </div>
          <p className="text-xs app-text-muted mt-0.5">
            Protect confidential PDF workflows with zero-log VPN encryption & cloud security.
          </p>
        </div>
      </div>

      <a
        href="https://nordvpn.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl app-bg-page border app-border text-xs font-bold app-text-headline hover:border-emerald-500 transition-colors whitespace-nowrap cursor-pointer shadow-sm"
      >
        <span>Get 70% Off Security Suite</span>
        <ExternalLink className="w-3.5 h-3.5 text-emerald-500" />
      </a>
    </div>
  );
};
