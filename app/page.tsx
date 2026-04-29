import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { SignaturePlates } from "@/components/home/SignaturePlates";
import { PressMarquee } from "@/components/home/PressMarquee";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Manifesto />
      <SignaturePlates />
      <PressMarquee />
      <ReservationCTA />
    </>
  );
}
