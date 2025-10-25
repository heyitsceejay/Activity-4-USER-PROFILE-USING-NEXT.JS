'use client';

import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function MobileNav() {
  return (
    <>
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-gradient-to-t from-black/95 to-gray-900/95 backdrop-blur-xl border-t border-green-400/30 shadow-2xl">
          <div className="px-4 py-3">
            {/* Navigation Links */}
            <div className="flex items-center justify-around space-x-2">
              <Link 
                href="/about" 
                className="flex-1 flex flex-col items-center justify-center py-3 px-2 text-white hover:text-green-400 smooth-transition font-mono text-sm tracking-wider rounded-lg smooth-transition transform hover:scale-105 min-h-[60px]"
              >
                <span className="text-lg mb-1">👤</span>
                <span>About</span>
              </Link>
              
              <Link 
                href="/fun-facts" 
                className="flex-1 flex flex-col items-center justify-center py-3 px-2 text-white hover:text-green-400 smooth-transition font-mono text-sm tracking-wider rounded-lg smooth-transition transform hover:scale-105 min-h-[60px]"
              >
                <span className="text-lg mb-1">🎯</span>
                <span>Fun Facts</span>
              </Link>
              
              <Link 
                href="/contact" 
                className="flex-1 flex flex-col items-center justify-center py-3 px-2 text-white hover:text-green-400 smooth-transition font-mono text-sm tracking-wider rounded-lg smooth-transition transform hover:scale-105 min-h-[60px]"
              >
                <span className="text-lg mb-1">📧</span>
                <span>Contact</span>
              </Link>
              
              <div className="flex-1 flex flex-col items-center justify-center py-3 px-2 min-h-[60px]">
                <div className="flex flex-col items-center">
                  <span className="text-lg mb-1">🌙</span>
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
