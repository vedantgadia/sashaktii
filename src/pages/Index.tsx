import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import UpcomingEventStrip from "@/components/home/UpcomingEventStrip";
import RealQuestion from "@/components/home/RealQuestion";
import YouAreNotAlone from "@/components/home/YouAreNotAlone";
import RealProblem from "@/components/home/RealProblem";
import EitherWayYouWin from "@/components/home/EitherWayYouWin";
import WhoThisIsFor from "@/components/home/WhoThisIsFor";
import Founder from "@/components/home/Founder";
import InnerBloomFramework from "@/components/home/InnerBloomFramework";
import WhatToExpect from "@/components/home/WhatToExpect";
import Services from "@/components/home/Services";
import WhatThisIsNot from "@/components/home/WhatThisIsNot";
import PrimaryCTA from "@/components/home/PrimaryCTA";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import FAQSection from "@/components/home/FAQSection";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <UpcomingEventStrip />
      <RealQuestion />
      <YouAreNotAlone />
      <RealProblem />
      <EitherWayYouWin />
      <WhoThisIsFor />
      <Founder />
      <InnerBloomFramework />
      <WhatToExpect />
      <Services />
      <WhatThisIsNot />
      <PrimaryCTA />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </div>
  );
}
