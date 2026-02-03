"use client";

import { Music } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Visual Side */}
          <motion.div 
            className="w-full md:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="aspect-[4/5] bg-accent-muted rounded-lg overflow-hidden relative group">
              {/* Decorative elements since we don't have a real photo yet */}
              <div className="absolute inset-0 bg-accent-primary opacity-10 mix-blend-overlay" />
              <div className="absolute inset-0 flex items-center justify-center text-accent-secondary opacity-20">
                <Music size={120} strokeWidth={0.5} />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-accent-primary font-serif italic text-lg">
                  "The silence between the notes is where the magic happens."
                </p>
              </div>
            </div>
            {/* Background flourish */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-accent-primary opacity-20 -z-10 rounded-lg transform -translate-x-4 -translate-y-4" />
          </motion.div>

          {/* Text Side */}
          <motion.div 
            className="w-full md:w-1/2 space-y-8"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            <div className="space-y-2">
              <span className="text-accent-primary uppercase tracking-widest text-sm font-semibold">The Journey</span>
              <h2 className="heading-lg font-serif">More Than Notes</h2>
            </div>
            
            <div className="space-y-6 text-body text-lg leading-relaxed">
              <p>
                It started with a dusty acoustic in a quiet room, chasing the ghosts of blues legends. Over the years, that chase turned into a dialogue—a conversation between wood, wire, and the soul.
              </p>
              <p>
                My journey isn't just about mastering the fretboard; it's about finding the silence between the notes. From smokey dive bars to studio sessions, every chord I play is a chapter of who I am. 
              </p>
              <p className="text-foreground font-medium">
                I don't just play guitar; I speak through it.
              </p>
            </div>

            <div className="pt-4 flex gap-8 border-t border-accent-muted">
              <div>
                <span className="block text-3xl font-bold text-foreground">15+</span>
                <span className="text-sm text-text-secondary">Years Playing</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-foreground">50+</span>
                <span className="text-sm text-text-secondary">Studio Sessions</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-foreground">100k+</span>
                <span className="text-sm text-text-secondary">Streams</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

