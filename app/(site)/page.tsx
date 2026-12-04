import Hero from "../components/site/Hero";
import TrustBar from "../components/site/TrustBar";
import Services from "../components/site/Services";
import WhyUs from "../components/site/WhyUs";
import Doctors from "../components/site/Doctors";
import Testimonials from "../components/site/Testimonials";
import Booking from "../components/site/Booking";
import Faq from "../components/site/Faq";
import Contact from "../components/site/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Doctors />
      <Testimonials />
      <Booking />
      <Faq />
      <Contact />
    </>
  );
}
