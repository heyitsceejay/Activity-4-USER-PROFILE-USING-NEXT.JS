'use client';

import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle";
import MobileNav from "./components/MobileNav";

export default function Home() {
  const profileImageUrl = "/Profile Picture.jpg";

  return (
    <div className="min-h-screen relative overflow-hidden">

      <nav className="relative z-10 px-4 py-3 md:p-6 glass-morphism">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/" className="text-2xl sm:text-3xl md:text-5xl font-bold text-green-400 neon-glow font-mono smooth-transition transform hover:scale-105 active:scale-95">
            Profile
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <Link 
              href="/about" 
              className="text-white hover:text-green-400 smooth-transition font-mono text-2xl tracking-wider border-b border-transparent hover:border-green-400 pb-3 transform hover:scale-105 active:scale-95"
            >
              About
            </Link>
            <Link 
              href="/fun-facts" 
              className="text-white hover:text-green-400 smooth-transition font-mono text-2xl tracking-wider border-b border-transparent hover:border-green-400 pb-3 transform hover:scale-105 active:scale-95"
            >
              Fun Facts
            </Link>
            <Link 
              href="/contact" 
              className="text-white hover:text-green-400 smooth-transition font-mono text-2xl tracking-wider border-b border-transparent hover:border-green-400 pb-3 transform hover:scale-105 active:scale-95"
            >
              Contact
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <MobileNav />
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-16 pb-20 md:pb-16">
        <div className="futuristic-card rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 card-fade-in">
            <div className="text-center mb-8 md:mb-12">
              <div className="relative w-48 h-48 md:w-72 md:h-72 mx-auto mb-6 md:mb-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-green-400 to-green-600 animate-pulse opacity-20"></div>
                <div className="relative w-48 h-48 md:w-72 md:h-72 rounded-full bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center border-4 border-green-400 neon-border overflow-hidden">
                  <img
                    src={profileImageUrl}
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = '<span class="text-black text-6xl md:text-9xl font-bold font-mono">CC</span>';
                        }
                    }}
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-4 h-4 md:w-6 md:h-6 bg-green-400 rounded-full animate-ping"></div>
              </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 font-mono tracking-wider px-4" style={{ color: 'var(--text-primary)' }}>
              <span className="neon-glow">Christian John Castillejo</span>
            </h1>
            
            <div className="flex items-center justify-center mb-4 md:mb-6">
              <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent w-48 md:w-64"></div>
            </div>
            
            <p className="text-lg md:text-2xl text-green-400 mb-6 md:mb-8 font-mono tracking-widest px-4">
              UI/UX Designer • 3rd Year BSIT Student
            </p>
            
            <p className="text-base md:text-xl max-w-3xl mx-auto leading-relaxed font-mono mb-6 md:mb-8 px-4" style={{ color: 'var(--text-secondary)' }}>
              I'm Christian John P. Castillejo, a 3rd-year BSIT student at Gordon College.
              I enjoy creating clean, user-centered digital experiences and love building designs that blend clarity with creativity.
              I spend my time gaming, reading, and catching up on sleep, while looking for opportunities to grow and collaborate in the field.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 md:gap-6 mb-6 md:mb-8 px-4">
              <Link 
                href="/fun-facts" 
                className="px-6 md:px-10 py-3 md:py-4 bg-transparent border-2 border-green-400 text-green-400 font-mono font-bold rounded-lg smooth-transition transform hover:scale-105 hover:bg-green-400 hover:text-black hover:neon-border text-base md:text-lg w-full sm:w-auto text-center"
              >
                More
              </Link>
              <Link 
                href="/contact" 
                className="px-6 md:px-10 py-3 md:py-4 bg-transparent border-2 border-green-400 text-green-400 font-mono font-bold rounded-lg smooth-transition transform hover:scale-105 hover:bg-green-400 hover:text-black hover:neon-border text-base md:text-lg w-full sm:w-auto text-center"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12 px-4">
            <div className="futuristic-card p-3 md:p-4 rounded-xl text-center card-slide-up card-stagger-1">
              <h3 className="font-mono mb-2 text-lg md:text-xl" style={{ color: 'var(--text-primary)' }}>Status</h3>
              <p className="text-green-300 pixel-icon text-sm md:text-base">Available</p>
            </div>
            <div className="futuristic-card p-3 md:p-4 rounded-xl text-center card-slide-up card-stagger-2">
              <h3 className="font-mono mb-2 text-lg md:text-xl" style={{ color: 'var(--text-primary)' }}>Education</h3>
              <p className="text-green-300 pixel-icon text-sm md:text-base">3rd Year</p>
            </div>
            <div className="futuristic-card p-3 md:p-4 rounded-xl text-center card-slide-up card-stagger-3">
              <h3 className="font-mono mb-2 text-lg md:text-xl" style={{ color: 'var(--text-primary)' }}>Focus</h3>
              <p className="text-green-300 pixel-icon text-sm md:text-base">Learning</p>
            </div>
          </div>

          <div className="flex justify-center gap-4 md:gap-6 mb-8 md:mb-12 flex-wrap px-4">
              <a
                href="https://www.facebook.com/akositeedayy"
                target="_blank"
                rel="noopener noreferrer"
                className="futuristic-card w-14 h-14 md:w-18 md:h-18 rounded-full flex items-center justify-center smooth-transition group hover:border-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                title="Facebook"
              >
                <svg className="w-6 h-6 md:w-10 md:h-10 smooth-transition facebook-glow" fill="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--text-secondary)' }}>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
            
              <a
                href="https://www.instagram.com/ceejayyeye"
                target="_blank"
                rel="noopener noreferrer"
                className="futuristic-card w-14 h-14 md:w-18 md:h-18 rounded-full flex items-center justify-center smooth-transition group hover:border-pink-500 hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]"
                title="Instagram"
              >
                <i className="fa-brands fa-instagram text-2xl md:text-4xl smooth-transition instagram-glow" style={{ color: 'var(--text-secondary)' }}></i>
              </a>
            
            <a
              href="https://www.tiktok.com/@eyyceejayeyy"
              target="_blank"
              rel="noopener noreferrer"
              className="futuristic-card w-14 h-14 md:w-18 md:h-18 rounded-full flex items-center justify-center smooth-transition group hover:border-white hover:shadow-[0_0_20px_rgba(255,255,255,0.5)]"
              title="TikTok"
            >
              <svg className="w-6 h-6 md:w-10 md:h-10 smooth-transition tiktok-glow" fill="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--text-secondary)' }}>
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
              </svg>
            </a>
            
            <a
              href="https://www.linkedin.com/in/christian-john-castillejo-717765332"
              target="_blank"
              rel="noopener noreferrer"
              className="futuristic-card w-14 h-14 md:w-18 md:h-18 rounded-full flex items-center justify-center smooth-transition group hover:border-blue-600 hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]"
              title="LinkedIn"
            >
              <svg className="w-6 h-6 md:w-10 md:h-10 smooth-transition linkedin-glow" fill="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--text-secondary)' }}>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            
            <a
              href="https://github.com/itsceejaye"
              target="_blank"
              rel="noopener noreferrer"
              className="futuristic-card w-14 h-14 md:w-18 md:h-18 rounded-full flex items-center justify-center smooth-transition group hover:border-gray-600 hover:shadow-[0_0_20px_rgba(75,85,99,0.5)]"
              title="GitHub"
            >
              <svg className="w-6 h-6 md:w-10 md:h-10 smooth-transition github-glow" fill="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--text-secondary)' }}>
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>

          <div className="text-center px-4">
            <div className="futuristic-card p-4 md:p-6 rounded-xl inline-block card-slide-up card-stagger-4">
              <div className="flex items-center justify-center space-x-2 md:space-x-4">
                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-mono text-base md:text-lg">
                  Portfolio Active
                </span>
              </div>
              <p className="text-xs md:text-sm mt-2 font-mono" style={{ color: 'var(--text-secondary)' }}>
                Ready for collaboration
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}