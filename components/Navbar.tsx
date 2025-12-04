import React from 'react';

export const Navbar: React.FC = () => {
  const rsvpLink = "https://gdg.community.dev/events/details/google-gdg-enugu-presents-devfest-enugu-2025/";

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              DevFest Enugu <span className="text-blue-600">Scheduling</span>
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center">
            <a 
              href={rsvpLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
            >
              RSVP
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};