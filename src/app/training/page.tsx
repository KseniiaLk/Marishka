"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Award, BookOpen, Users, Clock } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";

const courseImages: Record<string, string> = {
  "lip-pmu": "/PM_Lips.PNG",
  "brow-pmu": "/Brow.PNG",
  lamination: "/LashLami.JPG",
};

const courseImageClass: Record<string, string> = {
  "lip-pmu": "h-full w-full object-cover object-[center_88%]",
  "brow-pmu": "h-full w-full object-cover object-center",
  lamination: "h-full w-full object-cover object-center",
};

const whyIcons = [Award, Users, BookOpen, Clock];

type Course = {
  id: string;
  title: string;
  duration: string;
  level: string;
  topics: string[];
};

function CourseCarousel({
  courses,
  durationLabel,
  levelLabel,
  learnLabel,
  enrollLabel,
}: {
  courses: Course[];
  durationLabel: string;
  levelLabel: string;
  learnLabel: string;
  enrollLabel: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const center = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      cards.forEach((card, index) => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < bestDist) {
          bestDist = dist;
          best = index;
        }
      });
      setActive(best);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const id = window.setInterval(() => {
      if (pausedRef.current) return;
      const next = (active + 1) % courses.length;
      const child = el.children[next] as HTMLElement | undefined;
      child?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }, 4500);

    return () => window.clearInterval(id);
  }, [active, courses.length]);

  const goTo = (index: number) => {
    const el = scrollerRef.current;
    const child = el?.children[index] as HTMLElement | undefined;
    child?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  return (
    <div
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
      onTouchStart={() => {
        pausedRef.current = true;
      }}
    >
      <div
        ref={scrollerRef}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
      >
        {courses.map((course) => (
          <Card
            key={course.id}
            className="w-[min(100%,36rem)] shrink-0 snap-center overflow-hidden lg:w-[min(100%,48rem)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-[4/3] lg:aspect-auto lg:min-h-[22rem]">
                <ImageWithFallback
                  src={courseImages[course.id]}
                  alt={course.title}
                  className={courseImageClass[course.id]}
                />
              </div>

              <div className="p-6 sm:p-8">
                <CardHeader className="mb-6 p-0">
                  <CardTitle
                    className="mb-4 text-2xl font-light sm:text-3xl"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {course.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0">
                  <div className="mb-6 grid grid-cols-2 gap-4 border-b pb-6">
                    <div>
                      <p className="mb-1 text-sm font-light text-muted-foreground">
                        {durationLabel}
                      </p>
                      <p className="font-normal">{course.duration}</p>
                    </div>
                    <div>
                      <p className="mb-1 text-sm font-light text-muted-foreground">
                        {levelLabel}
                      </p>
                      <p className="font-normal">{course.level}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="mb-3 font-normal">{learnLabel}</h4>
                    <ul className="space-y-2">
                      {course.topics.map((topic) => (
                        <li
                          key={topic}
                          className="text-sm font-light text-muted-foreground"
                        >
                          • {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button
                    asChild
                    size="lg"
                    className="w-full bg-primary text-primary-foreground"
                  >
                    <a href="mailto:marinanozhka91@gmail.com">{enrollLabel}</a>
                  </Button>
                </CardContent>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {courses.map((course, index) => (
          <button
            key={course.id}
            type="button"
            aria-label={course.title}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all ${
              active === index
                ? "w-8 bg-secondary"
                : "w-2.5 bg-secondary/30 hover:bg-secondary/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function TrainingPage() {
  const { t } = useLanguage();
  const courses = t.training.courses;
  const whyChoose = t.training.why.map((item, index) => ({
    ...item,
    icon: whyIcons[index],
  }));

  return (
    <div>
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="/Personal.jpg"
            alt={t.training.title}
            className="w-full h-full object-cover object-[center_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h1
            className="text-5xl sm:text-6xl mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.training.title}
          </h1>
          <p className="text-xl sm:text-2xl mb-8 text-gray-200">
            {t.training.subtitle}
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-4xl text-center mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.training.whyTitle}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="inline-flex p-4 rounded-full bg-secondary/20 mb-4">
                    <item.icon className="text-foreground" size={32} />
                  </div>
                  <h3 className="font-normal mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground font-light">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2
              className="text-4xl mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {t.training.coursesTitle}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t.training.coursesSubtitle}
            </p>
          </div>

          <CourseCarousel
            courses={courses}
            durationLabel={t.training.duration}
            levelLabel={t.training.level}
            learnLabel={t.training.learn}
            enrollLabel={t.training.enroll}
          />
        </div>
      </section>

      <section className="bg-black text-white py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl text-center mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.training.includedTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              {t.training.included.slice(0, 4).map((item, i) => (
                <p key={i} className="flex items-start gap-3">
                  <span className="text-secondary">✓</span>
                  <span>{item}</span>
                </p>
              ))}
            </div>
            <div className="space-y-3">
              {t.training.included.slice(4).map((item, i) => (
                <p key={i} className="flex items-start gap-3">
                  <span className="text-secondary">✓</span>
                  <span>{item}</span>
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-4xl mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.training.ctaTitle}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {t.training.ctaText}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
          >
            <Link href="/contact">{t.training.apply}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
