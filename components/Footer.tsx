import React from 'react';
import { Twitter, Instagram, Linkedin, Globe } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
               <span className="text-2xl font-bold tracking-tight">
                DevFest <span className="text-blue-400">Enugu</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-sm">
              DevFest is a community-led developer event hosted by Google Developer Groups around the globe.
            </p>
          </div>
          
  

          <div>
            <h3 className="text-lg font-semibold mb-4">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://x.com/GdgEnugu" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full" aria-label="Twitter">
                <Twitter size={20} />
              </a>
              <a href="https://www.instagram.com/gdg.enugu/" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.tiktok.com/@gdgenugu" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full" aria-label="TikTok">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/google-developers-group-enugu/posts/?feedView=all" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://gdg.community.dev/gdg-enugu/" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full" aria-label="GDG Website">
                <Globe size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2025 GDG Enugu. All rights reserved.</p>
          <div className="flex items-center gap-2 mt-4 md:mt-0">
            <span>Powered by</span>
            <span className="text-white font-medium">Google Developer Groups</span>
          </div>
        </div>
      </div>
    </footer>
  );
};