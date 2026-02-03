"use client";

import { motion } from "framer-motion";
import { Guitar, Music, Award, Mic2, Radio, Disc } from "lucide-react";

const timelineEvents = [
  {
    year: "2009",
    title: "The First Chord",
    description: "Picked up my first guitar—a hand-me-down acoustic from my uncle. That dusty six-string changed everything.",
    icon: Guitar,
  },
  {
    year: "2012",
    title: "First Band",
    description: "Formed my first blues-rock band with high school friends. We played every local gig we could find.",
    icon: Music,
  },
  {
    year: "2015",
    title: "Music School",
    description: "Enrolled in music school to master theory and technique. Studied jazz, blues, and classical guitar.",
    icon: Award,
  },
  {
    year: "2018",
    title: "First Studio Session",
    description: "Landed my first professional studio gig. The red light turned on and I knew this was my calling.",
    icon: Mic2,
  },
  {
    year: "2021",
    title: "Radio Debut",
    description: "First original composition aired on local radio. Hearing my music on the airwaves was surreal.",
    icon: Radio,
  },
  {
    year: "2024",
    title: "Album Release",
    description: "Released my debut solo album, blending blues roots with modern production. A decade in the making.",
    icon: Disc,
  },
];

export default function BlogPreview() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container-custom">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent-primary uppercase tracking-widest text-sm font-semibold">
            The Journey
          </span>
          <h2 className="heading-lg font-serif mt-2">My Guitar Timeline</h2>
          <p className="text-body mt-4 max-w-2xl mx-auto">
            From the first chord to standing ovations—every milestone that shaped the musician I am today.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-accent-muted hidden md:block" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon;
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  {/* Content */}
                  <div
                    className={`w-full md:w-5/12 ${
                      isEven ? "md:text-right" : "md:text-left"
                    }`}
                  >
                    <span className="text-accent-primary font-bold text-xl">
                      {event.year}
                    </span>
                    <h3 className="text-xl font-semibold text-foreground mt-1">
                      {event.title}
                    </h3>
                    <p className="text-text-secondary mt-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>

                  {/* Icon Circle */}
                  <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-accent-muted border-4 border-accent-primary shadow-lg">
                    <Icon className="w-6 h-6 text-accent-primary" />
                  </div>

                  {/* Empty space for alignment */}
                  <div className="hidden md:block w-5/12" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
