import { Hero } from '../components/Hero';
import { Philosophy } from '../components/Philosophy';
import { Services } from '../components/Services';
import { ProcessTimeline } from '../components/ProcessTimeline';
import { BeforeAfter } from '../components/BeforeAfterSlider';
import { Portfolio } from '../components/Portfolio';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';

export const Home = () => {
  return (
    <>
      <Hero />
      <Philosophy />
      <Services />
      <ProcessTimeline />
      <BeforeAfter />
      <Portfolio />
      <Testimonials />
      <Contact />
    </>
  );
};
