"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, GraduationCap, Heart } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BOOKING_URL } from "@/lib/booking";

export default function HomePage() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Sparkles,
      title: t.home.service1Title,
      description: t.home.service1Desc,
      image: "/Brow.PNG",
      imageClass: "object-center",
      href: "/services#permanent-makeup",
    },
    {
      icon: Heart,
      title: t.home.service2Title,
      description: t.home.service2Desc,
      image: "/LashLami.JPG",
      imageClass: "object-center",
      href: "/services#brow-lash",
    },
    {
      icon: GraduationCap,
      title: t.home.service3Title,
      description: t.home.service3Desc,
      image: "/PTraning.jpg",
      imageClass: "object-[center_22%]",
      href: "/training",
    },
  ];

  return (
    <div>
      <section>
        <div className="relative overflow-hidden bg-[#ece6e1]">
          <ImageWithFallback
            src="/Test1.jpg"
            alt="Marina Nozhka"
            className="h-auto w-full object-contain -mt-[58%] -mb-[16%] sm:-mt-[62%] sm:-mb-[18%] md:-mt-[66%] md:-mb-[22%]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/Logo.JPG"
            alt="Marina Nozhka"
            className="pointer-events-none absolute top-[6%] right-[5%] w-[26%] max-w-[240px] object-contain mix-blend-multiply sm:right-[7%] sm:w-[20%] md:w-[16%]"
          />
        </div>
        <div className="flex justify-center py-10">
          <Button
            asChild
            className="h-auto max-w-[calc(100%-2rem)] rounded-full border border-secondary bg-secondary px-6 py-4 text-center text-[11px] tracking-[0.18em] text-white shadow-[0_12px_32px_rgba(255,79,154,0.4)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-secondary hover:shadow-[0_16px_36px_rgba(255,79,154,0.28)] sm:px-12 sm:text-[13px] sm:tracking-[0.28em]"
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              {t.home.book}
            </a>
          </Button>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-4xl sm:text-5xl mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {t.home.servicesTitle}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.home.servicesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Link key={index} href={service.href} className="block">
              <Card
                className="overflow-hidden group hover:shadow-xl transition-shadow h-full"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className={`w-full h-full object-cover md:group-hover:scale-105 md:transition-transform md:duration-300 ${service.imageClass}`}
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-full bg-secondary/20">
                      <service.icon
                        className="text-secondary-foreground"
                        size={24}
                      />
                    </div>
                    <h3
                      className="text-2xl font-semibold tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground font-light">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg" className="border-2">
              <Link href="/services">
                {t.home.viewAll}
                <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative min-w-0">
              <div className="overflow-hidden rounded-lg bg-muted">
                <ImageWithFallback
                  src="/MEET_Marina.jpg"
                  alt="Marina Nozhka"
                  className="h-auto w-full object-contain md:aspect-[3/4] md:h-full md:object-cover md:object-[center_20%]"
                />
              </div>
              <div className="absolute -bottom-6 right-0 -z-10 hidden h-64 w-64 rounded-lg bg-secondary/20 sm:block sm:-right-6" />
            </div>

            <div>
              <h2
                className="text-4xl sm:text-5xl mb-6 font-semibold tracking-tight"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {t.home.aboutTitle}
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground font-light">
                <p>{t.home.about1}</p>
                <p>{t.home.about2}</p>
                <p>{t.home.about3}</p>
              </div>
              <div className="mt-8">
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground"
                >
                  <Link href="/contact">{t.home.getInTouch}</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="dusk-band text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-4xl sm:text-5xl mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.home.ctaTitle}
          </h2>
          <p className="text-xl mb-8 text-gray-300">{t.home.ctaText}</p>
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              {t.home.schedule}
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
