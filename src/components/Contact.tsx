"use client";

import { useState } from "react";
import { Mail, Instagram, Youtube, Twitter } from "lucide-react";
import ContactModal from "./ContactModal";

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-accent-muted pt-24 pb-8 text-center text-foreground">
      <div className="container-custom">
        
        {/* Main CTA */}
        <div className="max-w-3xl mx-auto mb-20 animate-fade-in">
          <h2 className="heading-lg font-serif mb-6">Let's Create Something Timeless</h2>
          <p className="text-body text-xl mb-10">
            Available for studio sessions, live touring, private instruction, and creative collaborations.
          </p>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-3 px-10 py-5 bg-accent-primary text-background rounded-full font-bold text-lg hover:bg-white transition-all transform hover:scale-105 shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]"
          >
            <Mail size={24} />
            Get In Touch
          </button>
        </div>

        <div className="border-t border-text-muted opacity-30 w-full mb-12" />

        {/* Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-text-secondary">
          
          <div className="text-sm">
            &copy; {new Date().getFullYear()} Guitarist Portfolio. All rights reserved.
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-accent-primary transition-colors"><Instagram size={24} /></a>
            <a href="#" className="hover:text-accent-primary transition-colors"><Youtube size={24} /></a>
            <a href="#" className="hover:text-accent-primary transition-colors"><Twitter size={24} /></a>
          </div>

        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}

