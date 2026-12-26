import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { EnquiryModalProvider } from '@/components/Modal';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { Portfolio } from '@/components/Portfolio';
import { Pricing } from '@/components/Pricing';
import { AgencyPartnerships } from '@/components/AgencyPartnerships';
import { Process } from '@/components/Process';
import { Faq } from '@/components/Faq';
import { Contact } from '@/components/Contact';
import { ThemeProvider } from '@/lib/theme';

export default function App() {
  return (
    <ThemeProvider>
      <EnquiryModalProvider>
        <div className="min-h-screen bg-white dark:bg-navy-950">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Services />
            <WhyChooseUs />
            <Portfolio />
            <Pricing />
            <AgencyPartnerships />
            <Process />
            <Faq />
            <Contact />
          </main>
          <Footer />
        </div>
      </EnquiryModalProvider>
    </ThemeProvider>
  );
}
