import type { Metadata } from "next";
import { MenuHeader } from "@/components/menu/MenuHeader";
import { CourseList } from "@/components/menu/CourseList";
import { ReservationCTA } from "@/components/home/ReservationCTA";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The tasting menu at Æther — twelve courses, one evening, with optional wine pairing.",
};

export default function MenuPage() {
  return (
    <>
      <MenuHeader />
      <CourseList />
      <ReservationCTA />
    </>
  );
}
