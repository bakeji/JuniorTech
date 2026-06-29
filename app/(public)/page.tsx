import Hero from "@/components/home/Hero";
import CoursesPreview from "@/components/home/CoursesPreview";
import WhyUs from "@/components/home/WhyUs";
import CoachingPreview from "@/components/home/CoachingPreview";
import Testimonials from "@/components/home/Testimonials";
import CallToAction from "@/components/home/CallToAction";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoursesPreview />
      <WhyUs />
      <CoachingPreview />
      <Testimonials />
      <CallToAction />
    </>
  );
}
