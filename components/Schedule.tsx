import React, { useEffect, useRef } from 'react';

export const Schedule: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      // Clear container and inject script
      containerRef.current.innerHTML = '';
      const script = document.createElement('script');
      script.src = "https://sessionize.com/api/v2/84nw6tqn/view/GridSmart";
      script.async = true;
      script.type = "text/javascript";
      containerRef.current.appendChild(script);
    }
  }, []);

  return (
    <section id="schedule" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Event Schedule</h2>
          <p className="mt-4 text-lg text-slate-600">
            Explore the sessions, workshops, and tech talks lined up for you.
          </p>
        </div>

        <div className="relative min-h-[600px] w-full bg-slate-50 rounded-xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden">
          <div ref={containerRef} className="sessionize-wrapper w-full" />
          
          <style>{`
            .sessionize-wrapper {
              width: 100%;
              overflow-x: auto;
            }
          `}</style>
        </div>
        
        <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
                Schedule is subject to change. Check back for updates.
            </p>
        </div>
      </div>
    </section>
  );
};