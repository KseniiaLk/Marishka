"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, GraduationCap, Heart } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";

export default function HomePage() {
  const { t } = useLanguage();

  const services = [
    {
      icon: Sparkles,
      title: t.home.service1Title,
      description: t.home.service1Desc,
      image: "/Per1.jpeg",
    },
    {
      icon: Heart,
      title: t.home.service2Title,
      description: t.home.service2Desc,
      image:
        "https://images.unsplash.com/photo-1603543394745-9d100843680b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBleWVsYXNoZXMlMjBtYWNybyUyMGNsb3NldXB8ZW58MXx8fHwxNzczNTgxMTI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      icon: GraduationCap,
      title: t.home.service3Title,
      description: t.home.service3Desc,
      image:
        "https://images.unsplash.com/photo-1596162627978-a4d115305dac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMHdvcmtzcGFjZSUyMGRlc2slMjBwaW5rfGVufDF8fHx8MTc3MzU4MTEzM3ww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <div>
      <section className="relative h-[90vh] flex items-end justify-center overflow-hidden pb-16 sm:pb-24">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="/Per2.jpeg"
            alt="Beauty Studio"
            className="w-full h-full object-cover object-[center_35%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <Button
            asChild
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg px-8 py-6"
          >
            <Link href="/contact">
              {t.home.book}
              <ArrowRight className="ml-2" size={20} />
            </Link>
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
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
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
              <div className="aspect-[3/4] rounded-lg overflow-hidden">
                <ImageWithFallback
                  src="/Per5.jpeg"
                  alt="Marina Nozhka"
                  className="w-full h-full object-cover"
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
            <Link href="/contact">{t.home.schedule}</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
