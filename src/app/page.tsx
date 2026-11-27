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
    },
    {
      icon: Heart,
      title: t.home.service2Title,
      description: t.home.service2Desc,
      image: "/LashLami.JPG",
      imageClass: "object-center",
    },
    {
      icon: GraduationCap,
      title: t.home.service3Title,
      description: t.home.service3Desc,
      image: "/PTraning.jpg",
      imageClass: "object-[center_22%]",
    },
  ];

  return (
    <div>
      <section className="relative flex flex-col items-center bg-[#e6e6e6] pb-10 pt-4 md:min-h-[90vh] md:justify-end md:pb-16 md:pt-0">
        <div className="z-0 flex w-full items-end justify-center gap-1.5 px-2 sm:gap-3 sm:px-4 md:absolute md:inset-0 md:items-center md:gap-4 md:p-6">
          <ImageWithFallback
            src="/1-v2.jpg"
            alt="Marina Nozhka"
            className="h-auto w-[32%] max-h-[50vh] object-contain md:max-h-full md:max-w-[32%] md:w-auto"
          />
          <ImageWithFallback
            src="/2.jpg"
            alt="Marina Nozhka"
            className="h-auto w-[32%] max-h-[50vh] object-contain md:max-h-full md:max-w-[32%] md:w-auto"
          />
          <ImageWithFallback
            src="/3.jpg"
            alt="Marina Nozhka"
            className="h-auto w-[32%] max-h-[50vh] object-contain md:max-h-full md:max-w-[32%] md:w-auto"
          />
        </div>

        <div className="relative z-10 mt-6 text-center px-4 md:mt-0">
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6 shadow-md"
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              {t.home.book}
              <ArrowRight className="ml-2" size={20} />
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
              <Card
                key={index}
                className="overflow-hidden group hover:shadow-xl transition-shadow"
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
                      className="text-2xl font-light"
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
            <div className="relative">
              <div className="rounded-lg overflow-hidden bg-muted">
                <ImageWithFallback
                  src="/MEET_Marina.jpg"
                  alt="Marina Nozhka"
                  className="w-full h-auto object-contain md:aspect-[3/4] md:h-full md:object-cover md:object-[center_20%]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-secondary/20 rounded-lg -z-10" />
            </div>

            <div>
              <h2
                className="text-4xl sm:text-5xl mb-6 font-light"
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

      <section className="bg-black text-white py-20 px-4">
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
