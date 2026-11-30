import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";
import { Deliverables } from "@/components/home/Deliverables";
import { Facts } from "@/components/home/Facts";
import { Featured } from "@/components/home/Featured";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Testimonials } from "@/components/home/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <About />
      <Marquee />
      <Featured />
      <Services />
      <Process />
      <Deliverables />
      <Testimonials />
      <Contact />
    </>
  );
}
