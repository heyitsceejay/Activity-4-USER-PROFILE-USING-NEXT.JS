import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";
import MobileNav from "../components/MobileNav";

export default function About() {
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
              className="text-green-400 font-mono text-2xl tracking-wider border-b border-green-400 pb-3 smooth-transition transform hover:scale-105 active:scale-95"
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
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-8 md:mb-12 text-center font-mono tracking-wider px-4" style={{ color: 'var(--text-primary)' }}>
                <span className="neon-glow">About Me</span>
              </h1>
          
          <div className="space-y-8 md:space-y-12 px-4">
            <div className="futuristic-card p-6 md:p-8 rounded-2xl card-slide-up card-stagger-1">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 font-mono tracking-wider" style={{ color: 'var(--accent-green)' }}>
                Personal Information
              </h2>
              <div className="space-y-3 md:space-y-4">
                <p className="leading-relaxed font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--accent-green)' }}>Name:</span> Christian John P. Castillejo
                </p>
                <p className="leading-relaxed font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--accent-green)' }}>Status:</span> 3rd-year BSIT student at Gordon College
                </p>
                <p className="leading-relaxed font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--accent-green)' }}>Specialization:</span> Clean, user-centered digital experiences
                </p>
                <p className="leading-relaxed font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--accent-green)' }}>Approach:</span> Blending clarity with creativity in every project
                </p>
              </div>
            </div>

            <div className="futuristic-card p-6 md:p-8 rounded-2xl card-slide-up card-stagger-2">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 font-mono tracking-wider" style={{ color: 'var(--accent-green)' }}>
                Education
              </h2>
              <div className="space-y-4 md:space-y-6">
                <div className="neon-border p-4 md:p-6 rounded-xl bg-black/20">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 font-mono" style={{ color: 'var(--accent-green)' }}>
                    Olongapo City Christian School
                  </h3>
                  <p className="font-mono font-semibold mb-2 md:mb-3 text-base md:text-lg" style={{ color: 'var(--accent-green)' }}>
                    Elementary Education
                  </p>
                  <p className="font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                    2011 - 2017
                  </p>
                </div>

                <div className="neon-border p-4 md:p-6 rounded-xl bg-black/20">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 font-mono" style={{ color: 'var(--accent-green)' }}>
                    Regional Science High School III
                  </h3>
                  <p className="font-mono font-semibold mb-2 md:mb-3 text-base md:text-lg" style={{ color: 'var(--accent-green)' }}>
                    Junior High Education, Senior High Education
                  </p>
                  <p className="font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                    2017 - 2023
                  </p>
                </div>

                <div className="neon-border p-4 md:p-6 rounded-xl bg-black/20">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 font-mono" style={{ color: 'var(--accent-green)' }}>
                    Gordon College
                  </h3>
                  <p className="font-mono font-semibold mb-2 md:mb-3 text-base md:text-lg" style={{ color: 'var(--accent-green)' }}>
                    Bachelor of Science in Information Technology
                  </p>
                  <p className="font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                    2023 - 2027
                  </p>
                </div>
              </div>
            </div>

            <div className="futuristic-card p-6 md:p-8 rounded-2xl card-slide-up card-stagger-3">
              <h2 className="text-3xl md:text-4xl font-bold text-green-400 mb-4 md:mb-6 font-mono tracking-wider">
                Skills & Technologies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-3 md:space-y-4">
                  <h3 className="text-xl md:text-2xl font-bold text-green-300 mb-3 md:mb-4 font-mono">Frontend Development</h3>
                      <div className="space-y-2 md:space-y-3">
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          HTML (Hypertext Markup Language)
                        </div>
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          Tailwind CSS
                        </div>
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          Next.js
                        </div>
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          React.js
                        </div>
                      </div>
                    </div>
                    <div className="space-y-3 md:space-y-4">
                      <h3 className="text-xl md:text-2xl font-bold text-green-300 mb-3 md:mb-4 font-mono">Backend Development</h3>
                      <div className="space-y-2 md:space-y-3">
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          C
                        </div>
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          Java
                        </div>
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          PHP
                        </div>
                        <div className="flex items-center font-mono text-base md:text-lg" style={{ color: 'var(--text-secondary)' }}>
                          <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full mr-3 md:mr-4 animate-pulse"></div>
                          Python
                        </div>
                      </div>
                    </div>
              </div>
            </div>

            <div className="futuristic-card p-6 md:p-8 rounded-2xl card-slide-up card-stagger-4">
              <h2 className="text-2xl md:text-3xl font-bold text-green-400 mb-4 md:mb-6 font-mono tracking-wider">
                Philosophy
              </h2>
              <div className="neon-border p-4 md:p-6 rounded-xl bg-black/20">
                <blockquote className="font-mono text-base md:text-lg leading-relaxed italic" style={{ color: 'var(--text-secondary)' }}>
                  <span className="text-green-400">"</span>I believe that technology should be both functional and human. Every design I create aims to bridge clarity and creativity—making digital experiences not just usable, but meaningful. I strive to grow with every project, learning not just new tools, but new ways to connect with people through design.<span className="text-green-400">"</span>
                </blockquote>
              </div>
            </div>

            <div className="text-center px-4">
              <Link 
                href="/contact" 
                className="inline-block px-8 md:px-12 py-3 md:py-4 bg-transparent border-2 border-green-400 text-green-400 font-mono font-bold rounded-lg smooth-transition transform hover:scale-105 hover:bg-green-400 hover:text-black hover:neon-border text-base md:text-lg"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
