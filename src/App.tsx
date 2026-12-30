/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ScrollArrow } from './components/ScrollArrow';
import { TeachingSection } from './components/TeachingSection';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#142033]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-sm focus:bg-gold-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy-950"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <TeachingSection />
        <ExpertiseSection />
        <ContactSection />
      </main>

      <Footer />
      <ScrollArrow />
    </div>
  );
}
