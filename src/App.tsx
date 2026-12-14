import AppPromoHero from "./components/AppPromoHero";
import CtaBand from "./components/CtaBand";
import Faq from "./components/Faq";
import FooterLegal from "./components/FooterLegal";
import GlobalMovement from "./components/GlobalMovement";
import HelpContact from "./components/HelpContact";
import HeroTransfer from "./components/HeroTransfer";
import HowItWorks from "./components/HowItWorks";
import RateCalculator from "./components/RateCalculator";
import ReceiveMethods from "./components/ReceiveMethods";
import StickyHeader from "./components/StickyHeader";
import WhyHewala from "./components/WhyHewala";

export default function App() {
  return (
    <>
      <StickyHeader />
      <main id="main" className="min-h-dvh overflow-x-clip bg-white">
        <HeroTransfer />
        <RateCalculator />
        <HowItWorks />
        <ReceiveMethods />
        <WhyHewala />
        <AppPromoHero />
        <GlobalMovement />
        <Faq />
        <HelpContact />
        <CtaBand />
      </main>
      <FooterLegal />
    </>
  );
}
