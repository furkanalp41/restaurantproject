"use client";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef } from "react";
import { courses, type Course } from "@/lib/menu-data";

const FEATURED = [courses[1], courses[4], courses[7], courses[10]];

export function SignaturePlates() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section
      ref={ref}
      className="relative bg-ash"
      style={{ height: `${FEATURED.length * 90}vh` }}
    >
      <div className="sticky top-0 flex h-screen w-full overflow-hidden">
        <div className="mx-auto grid h-full w-full max-w-[var(--container-shell)] grid-cols-1 items-stretch px-[var(--shell)] lg:grid-cols-12">
          {/* Sticky plate column */}
          <div className="relative hidden lg:col-span-7 lg:flex">
            <div className="relative my-auto aspect-square w-full max-w-[680px]">
              {FEATURED.map((c, i) => (
                <PlateLayer
                  key={c.numeral}
                  index={i}
                  total={FEATURED.length}
                  progress={scrollYProgress}
                  numeral={c.numeral}
                />
              ))}
            </div>
          </div>

          {/* Text column */}
          <div className="relative flex h-full flex-col justify-center lg:col-span-5">
            <p className="eyebrow">Signature courses</p>
            <div className="relative mt-8 h-[280px] sm:h-[320px]">
              {FEATURED.map((c, i) => (
                <CourseCopy
                  key={c.numeral}
                  index={i}
                  total={FEATURED.length}
                  progress={scrollYProgress}
                  course={c}
                />
              ))}
            </div>
            <div className="mt-12 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-bone/50">
              <span>Counter</span>
              <span className="font-display text-base normal-case tracking-normal text-gold">
                {FEATURED.length}
              </span>
              <span>of twelve movements</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlateLayer({
  index,
  total,
  progress,
  numeral,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  numeral: string;
}) {
  const segment = 1 / total;
  const start = index * segment;
  const end = (index + 1) * segment;
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.02, end - 0.04, Math.min(1, end + 0.05)],
    [0, 1, 1, 0]
  );
  const scale = useTransform(progress, [start, end], [1.06, 0.96]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <Plate numeral={numeral} index={index} />
    </motion.div>
  );
}

function CourseCopy({
  index,
  total,
  progress,
  course,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  course: Course;
}) {
  const segment = 1 / total;
  const start = index * segment;
  const end = (index + 1) * segment;
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.05), start + 0.02, end - 0.04, Math.min(1, end + 0.05)],
    [0, 1, 1, 0]
  );
  const y = useTransform(progress, [start, end], [40, -40]);

  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0">
      <p className="font-display text-[10rem] leading-none text-gold/15 sm:text-[14rem]">
        {course.numeral}
      </p>
      <h3 className="-mt-20 font-display text-4xl leading-tight tracking-[-0.02em] text-bone sm:text-5xl">
        {course.title}
      </h3>
      <p className="mt-6 max-w-md text-base leading-7 text-bone/70">
        {course.description}
      </p>
      <p className="mt-6 text-[11px] uppercase tracking-[0.32em] text-gold">
        {course.ingredients}
      </p>
    </motion.div>
  );
}

function Plate({ numeral, index }: { numeral: string; index: number }) {
  const hue = 32 + index * 3;
  return (
    <div
      className="relative h-full w-full rounded-full"
      style={{
        background: `radial-gradient(circle at 38% 30%, hsla(${hue}, 28%, 24%, 1) 0%, hsla(${hue}, 30%, 12%, 1) 55%, hsla(${hue}, 30%, 6%, 1) 100%)`,
        boxShadow:
          "inset 0 0 80px rgba(0,0,0,0.55), 0 60px 100px -40px rgba(0,0,0,0.7)",
      }}
    >
      <div
        aria-hidden
        className="absolute inset-[14%] rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 30%, hsla(${hue}, 30%, 32%, 1) 0%, hsla(${hue}, 32%, 14%, 1) 70%)`,
          boxShadow: "inset 0 0 60px rgba(0,0,0,0.45)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-[28%] rounded-full"
        style={{
          background: `radial-gradient(circle at 35% 30%, hsla(${hue + 6}, 35%, 38%, 1) 0%, hsla(${hue}, 32%, 16%, 1) 80%)`,
        }}
      />
      <span className="absolute inset-0 flex items-center justify-center font-display text-7xl text-bone/15 mix-blend-overlay">
        {numeral}
      </span>
    </div>
  );
}
