import { Hero } from "@/components/sections/Hero";
import { WorkIndex } from "@/components/sections/WorkIndex";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkIndex />
      <Experience />
      <Education />
      <Skills />
      <Contact />
    </>
  );
}
