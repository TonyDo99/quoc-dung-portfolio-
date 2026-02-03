'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { FocusCards, FocusCard } from '@/components/ui/focus-cards';

interface Category {
  id: string;
  label: string;
}

interface Video {
  id: number;
  title: string;
  category: string;
  youtubeId: string; // YouTube video ID for thumbnail
  views: string;
  youtubeUrl: string;
}

const CATEGORIES: Category[] = [
  { id: 'all', label: 'All Videos' },
  { id: 'originals', label: 'Original Compositions' },
  { id: 'gear', label: 'Gear Reviews' },
  { id: 'tutorials', label: 'Tutorials' },
];

// Helper to get YouTube thumbnail URL from video ID
const getYoutubeThumbnail = (videoId: string) => 
  `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

const VIDEOS: Video[] = [
  {
    id: 1,
    title: "Midnight Blues Improvisation",
    category: "originals",
    youtubeId: "dQw4w9WgXcQ", // Replace with your actual video ID
    views: "12K",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Stratocaster vs Telecaster: The Ultimate Showdown",
    category: "gear",
    youtubeId: "dQw4w9WgXcQ", // Replace with your actual video ID
    views: "45K",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "Mastering The Pentatonic Scale",
    category: "tutorials",
    youtubeId: "dQw4w9WgXcQ", // Replace with your actual video ID
    views: "89K",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 4,
    title: "Echoes of Rain (Original)",
    category: "originals",
    youtubeId: "dQw4w9WgXcQ", // Replace with your actual video ID
    views: "5K",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 5,
    title: "Pedalboard Walkthrough 2024",
    category: "gear",
    youtubeId: "dQw4w9WgXcQ", // Replace with your actual video ID
    views: "15K",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: 6,
    title: "Sweep Picking 101",
    category: "tutorials",
    youtubeId: "dQw4w9WgXcQ", // Replace with your actual video ID
    views: "120K",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredVideos = activeCategory === 'all' 
    ? VIDEOS 
    : VIDEOS.filter(video => video.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-accent-muted text-foreground">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="heading-lg font-serif mb-4">Latest Performances</h2>
          <p className="text-body max-w-2xl mx-auto">
            Explore my collection of original works, in-depth gear analysis, and lessons for the modern guitarist.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-accent-primary text-background'
                  : 'bg-background text-text-secondary hover:text-foreground border border-text-muted'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Video Grid with Focus Cards */}
        <FocusCards
          cards={filteredVideos}
          renderCard={(video, index, hovered) => {
            const isHovered = hovered === index;
            return (
              <Link 
                href={video.youtubeUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block h-full"
              >
                <FocusCard isHovered={isHovered}>
                  {/* YouTube Thumbnail */}
                  <Image
                    src={getYoutubeThumbnail(video.youtubeId)}
                    alt={video.title}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div 
                      className={`w-16 h-16 bg-accent-primary rounded-full flex items-center justify-center text-background transition-all duration-300 ${
                        isHovered ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
                      }`}
                    >
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>

                  {/* Content Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-accent-primary uppercase tracking-wider">
                        {CATEGORIES.find(c => c.id === video.category)?.label.split(' ')[0]} 
                      </span>
                      <span className="text-xs text-white/70">{video.views} Views</span>
                    </div>
                    <h3 
                      className={`text-xl font-bold font-serif text-white transition-all duration-300 ${
                        isHovered ? 'translate-y-0' : 'translate-y-2'
                      }`}
                    >
                      {video.title}
                    </h3>
                  </div>
                </FocusCard>
              </Link>
            );
          }}
        />
      </div>
    </section>
  );
}

