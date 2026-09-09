"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";

const serviceImages = [
  "/Per1.jpeg",
  "https://images.unsplash.com/photo-1624617592484-77113b01d567?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZXllYnJvd3MlMjBiZWF1dHklMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzczNTgxMTI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1761778304143-4c89e7dd2457?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjb3NtZXRpY3MlMjBlbGVnYW50JTIwZmxhdGxheXxlbnwxfHx8fDE3NzM1ODExMjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1603543394745-9d100843680b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBleWVsYXNoZXMlMjBtYWNybyUyMGNsb3NldXB8ZW58MXx8fHwxNzczNTgxMTI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
];

export default function ServicesPage() {
  const { t } = useLanguage();
  const services = t.services.items.map((item, index) => ({
    ...item,
    image: serviceImages[index],
  }));

  return (
    <div>
      <section className="bg-gradient-to-br from-secondary/10 to-accent/10 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1
            className="text-5xl sm:text-6xl mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.services.title}
          </h1>
          <p className="text-xl text-muted-foreground">{t.services.subtitle}</p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-16">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div
                    className={`aspect-[4/3] lg:aspect-auto ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div
                    className={`p-8 flex flex-col justify-center ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >
                    <CardHeader className="p-0 mb-6">
                      <CardTitle
                        className="text-3xl sm:text-4xl mb-4 font-light"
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
                        <div>
                          <p className="text-sm text-muted-foreground font-light">
                            {t.services.price}
                          </p>
                          <p className="font-normal text-secondary-foreground">
                            {service.price}
                          </p>
                        </div>
                      </div>

                      <Button
                        asChild
                        className="bg-primary text-primary-foreground"
                      >
                        <Link href="/contact">{t.services.book}</Link>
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
            <Link href="/contact">{t.services.freeConsult}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
