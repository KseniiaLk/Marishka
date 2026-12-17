"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Check } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BOOKING_URL } from "@/lib/booking";

const serviceImages = [
  "/NewLips.PNG",
  "/Powder.JPG",
  "/LaserBrow.PNG",
  "/EyeLami.JPG",
  "/LashLami.JPG",
];

const serviceIds = [
  "permanent-makeup",
  "permanent-eyebrow",
  "laser-brow-removal",
  "brow-lash",
  "lash-lamination",
];

export default function ServicesPage() {
  const { t } = useLanguage();
  const services = t.services.items.map((item, index) => ({
    ...item,
    image: serviceImages[index],
    id: serviceIds[index],
  }));

  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };
    const timer = window.setTimeout(scrollToHash, 80);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  return (
    <div>
      <PageHero title={t.services.title} titlePlacement="bottom" />

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {services.map((service, index) => (
              <Card
                key={service.id}
                id={service.id}
                className="scroll-mt-28 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div
                    className={`bg-muted ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-auto object-contain lg:aspect-[4/3] lg:h-full lg:object-cover"
                    />
                  </div>

                  <div
                    className={`flex flex-col justify-center p-5 min-w-0 sm:p-8 ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <CardHeader className="p-0 mb-6">
                      <CardTitle
                        className="text-3xl sm:text-4xl mb-4 font-semibold tracking-tight"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {service.title}
                      </CardTitle>
                      <p className="text-lg text-muted-foreground font-light">
                        {service.description}
                      </p>
                    </CardHeader>

                    <CardContent className="p-0">
                      <div className="mb-6">
                        <h4 className="font-normal mb-3">{t.services.benefits}</h4>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {service.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <Check
                                className="text-secondary mt-1 flex-shrink-0"
                                size={18}
                              />
                              <span className="text-sm font-light">
                                {benefit}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap gap-6 mb-6">
                        <div>
                          <p className="text-sm text-muted-foreground font-light">
                            {t.services.duration}
                          </p>
                          <p className="font-normal">{service.duration}</p>
                        </div>
                      </div>

                      <Button
                        asChild
                        className="bg-primary text-primary-foreground"
                      >
                        <a
                          href={BOOKING_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t.services.book}
                        </a>
                      </Button>
                    </CardContent>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl mb-8 text-center"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.services.aftercareTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>{t.services.beforeTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground font-light">
                  {t.services.beforeItems.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t.services.afterTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground font-light">
                  {t.services.afterItems.map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2
            className="text-4xl mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.services.unsureTitle}
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            {t.services.unsureText}
          </p>
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
          >
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              {t.services.freeConsult}
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
