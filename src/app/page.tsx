import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import BlogPreview from '@/components/BlogPreview';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <About />
      <Gallery />
      <BlogPreview />
      <Contact />
    </main>
  );
}

