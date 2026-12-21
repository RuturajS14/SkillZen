import MainLayout from "../../components/layouts/MainLayout";

import Hero from "./Hero";
import Features from "./Features";
import HowItWorks from "./HowItWorks";
import ResumeShowcase from "./ResumeShowcase";
import InterviewShowcase from "./InterviewShowcase";
import CodingShowcase from "./CodingShowcase";
import DashboardShowcase from "./DashboardShowcase";
import Testimonials from "./Testimonials";
import Pricing from "./Pricing";
import FAQ from "./FAQ";

function LandingPage() {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <HowItWorks />
      <ResumeShowcase />
      <InterviewShowcase />
      <CodingShowcase />
      <DashboardShowcase />
      <Testimonials />
      <Pricing />
      <FAQ />
    </MainLayout>
  );
}

export default LandingPage;