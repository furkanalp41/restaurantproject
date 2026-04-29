import type { Metadata } from "next";
import { ChefIntro } from "@/components/about/ChefIntro";
import { Story } from "@/components/about/Story";
import { Philosophy } from "@/components/about/Philosophy";
import { Timeline } from "@/components/about/Timeline";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export const metadata: Metadata = {
  title: "Story",
  description:
    "The story of Æther — a twelve-seat counter restaurant on the Quai des Grands Augustins, and its chef Camille Hadar.",
};

export default function AboutPage() {
  return (
    <>
      <ChefIntro />
      <Story />
      <Philosophy />
      <Timeline />
      <ReservationCTA />
    </>
  );
}
