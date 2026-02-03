import { PlayCircle } from 'lucide-react';
import { Boxes } from '@/components/ui/background-boxes';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-background">
      {/* Background Boxes */}
      <div className="absolute inset-0 w-full h-full bg-background z-0 overflow-hidden">
        <Boxes />
      </div>
      
      {/* Overlay to ensure text readability and blend with background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background z-10 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto animate-fade-in">
        <h1 className="heading-xl font-serif text-accent-primary mb-6 drop-shadow-2xl">
          Six Strings. <br />
          <span className="text-foreground">Infinite Stories.</span>
        </h1>
        
        <p className="text-body text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Crafting sonic landscapes that bridge the gap between technical precision and raw emotion.
        </p>
        
        <a 
          href="#gallery"
          className="inline-flex items-center gap-3 px-8 py-4 bg-accent-primary text-background rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105"
        >
          <PlayCircle size={24} />
          Watch Latest Performance
        </a>
      </div>
    </section>
  );
}
