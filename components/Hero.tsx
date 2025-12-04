import React from 'react';
import { CalendarDays, MapPin, ArrowDown, ExternalLink } from 'lucide-react';

export const Hero: React.FC = () => {
  const rsvpLink = "https://gdg.community.dev/events/details/google-gdg-enugu-presents-devfest-enugu-2025/";

  return (
    <div className="relative overflow-hidden bg-slate-50">
      {/* Abstract Background Shapes */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-10 right-20 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-6000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-24 sm:pb-24">
        <div className="text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-blue-100 bg-blue-50 text-blue-700 text-sm font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
            Registration Open
          </div>
          
          <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            DevFest <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-red-500 to-yellow-500">Enugu 2025</span>
          </h1>
          
          <p className="mt-4 max-w-3xl mx-auto text-lg sm:text-xl text-slate-600 leading-relaxed">
            This 5–6 December, GDG Enugu turns up the energy for its first-ever two-day DevFest, a tech experience like no other. We are bringing 1,300+ innovators, creators, and changemakers together to learn, build, and connect.
          </p>

          <div className="mt-8 flex justify-center gap-4 flex-wrap">
            <div className="flex items-center text-slate-700 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
              <CalendarDays className="w-5 h-5 mr-2 text-blue-600" />
              <span>Dec 5–6, 2025</span>
            </div>
            <div className="flex items-center text-slate-700 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
              <MapPin className="w-5 h-5 mr-2 text-red-500" />
              <span>Enugu & Nsukka</span>
            </div>
          </div>

          <div className="mt-10 flex justify-center gap-4">
             <a href="#schedule" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-full text-white bg-slate-900 hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl">
               View Schedule
               <ArrowDown className="ml-2 -mr-1 w-4 h-4" />
             </a>
             <a 
               href={rsvpLink}
               target="_blank"
               rel="noopener noreferrer"
               className="inline-flex items-center justify-center px-6 py-3 border border-gray-200 text-base font-medium rounded-full text-slate-700 bg-white hover:bg-gray-50 transition-all shadow-sm group"
             >
               RSVP Now
               <ExternalLink className="ml-2 w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
             </a>
          </div>
        </div>

        {/* Event Details Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Day 1 Card */}
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                    <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-bold">Day One</div>
                    <span className="text-slate-500 font-medium">Dec 5</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Workshops & Codelabs</h3>
                <p className="text-slate-600 mb-6">
                    Dive into hands-on workshops, codelabs, and product demos across Enugu and Nsukka. From Android to AI, Web to Web3, design thinking to operational excellence, if it is shaping the future, you will find it here.
                </p>
                
                <div className="space-y-4 border-t border-slate-100 pt-4">
                    <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nsukka Venue</span>
                        <p className="text-slate-800 font-medium mt-1">Roar Hub, University of Nigeria, Nsukka.</p>
                    </div>
                    <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Enugu Venue</span>
                        <p className="text-slate-800 font-medium mt-1">Blockchain Hub, No 1 Temple Avenue, Behind First Bank Headquarters, Enugu</p>
                    </div>
                </div>
            </div>

            {/* Day 2 Card */}
             <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-white shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-4">
                    <div className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-bold">Day Two</div>
                    <span className="text-slate-500 font-medium">Dec 6</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">Main Conference</h3>
                <p className="text-slate-600 mb-6">
                    The main stage in Enugu City comes alive with keynotes, lightning talks, panels, fireside chats, and exhibitions where big ideas meet real impact and connections turn into collaborations.
                </p>
                <div className="space-y-4 border-t border-slate-100 pt-4">
                    <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</span>
                        <p className="text-slate-800 font-medium mt-1">Enugu City (Main Stage)</p>
                    </div>
                    <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Highlights</span>
                        <p className="text-slate-800 font-medium mt-1">Keynotes • Lightning Talks • Panels • Exhibitions</p>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};