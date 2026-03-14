import { Hero } from '@/components/hero';
import { ForWho } from '@/components/for-who';
import { WhyVisual } from '@/components/why-visual';
import { Format } from '@/components/format';
import { About } from '@/components/about';
import { Tariffs } from '@/components/tariffs';
import { Gallery } from '@/components/gallery';
import { FAQ } from '@/components/faq';
import { Contacts } from '@/components/contacts';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <ForWho />
      <WhyVisual />
      <Format />
      <About />
      <Tariffs />
      <Gallery />
      <FAQ />
      <Contacts />
      <Footer />
    </main>
  );
}
