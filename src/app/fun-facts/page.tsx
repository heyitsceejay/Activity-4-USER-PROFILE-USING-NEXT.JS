import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";
import MobileNav from "../components/MobileNav";

export default function FunFacts() {
  const funFacts = [
    { emoji: "🎮", description: "Gamer at heart, always up for a good co-op or strategy game." },
    { emoji: "📚", description: "Love diving into books (fantasy & design reads are my go-tos)." },
    { emoji: "😴", description: "Professional napper because sleep fuels my creativity." },
    { emoji: "✏️", description: "I sketch ideas before I design them." },
    { emoji: "☕", description: "Can't design without coffee." },
    { emoji: "🌍", description: "Dreaming of designing apps that help people worldwide." }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Navigation */}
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
              className="text-green-400 font-mono text-2xl tracking-wider border-b border-green-400 pb-3 smooth-transition transform hover:scale-105 active:scale-95"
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

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-16 pb-20 md:pb-16">
        <div className="futuristic-card rounded-3xl p-12 md:p-16 card-fade-in">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold mb-8 font-mono tracking-wider" style={{ color: 'var(--text-primary)' }}>
              <span className="neon-glow">Fun Facts</span>
              <br />
              <span className="text-green-400">About Me!</span>
            </h1>
            
            <div className="flex items-center justify-center mb-8">
              <div className="h-px bg-gradient-to-r from-transparent via-green-400 to-transparent w-64"></div>
            </div>
          </div>

          {/* Fun Facts Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {funFacts.map((fact, index) => (
              <div key={index} className={`futuristic-card p-6 rounded-xl card-slide-up card-stagger-${index + 1}`}>
                <div className="flex items-start space-x-4">
                  <div className="text-4xl flex-shrink-0">{fact.emoji}</div>
                  <p className="font-mono text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {fact.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Back Button */}
          <div className="text-center">
            <Link 
              href="/" 
              className="inline-block px-12 py-4 bg-transparent border-2 border-green-400 text-green-400 font-mono font-bold rounded-lg smooth-transition transform hover:scale-105 hover:bg-green-400 hover:text-black hover:neon-border"
            >
              Back to Profile
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
