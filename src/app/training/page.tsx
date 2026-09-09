"use client";

import Link from "next/link";
import { Award, BookOpen, Users, Clock } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/i18n/LanguageProvider";

const courseImages: Record<string, string> = {
  "lip-pmu": "/Per6.jpeg",
  "brow-pmu":
    "https://images.unsplash.com/photo-1624617592484-77113b01d567?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwZXllYnJvd3MlMjBiZWF1dHklMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzczNTgxMTI4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  lamination:
    "https://images.unsplash.com/photo-1766050917257-27675ab4e33c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmVhdXR5JTIwc3R1ZGlvJTIwYWVzdGhldGljfGVufDF8fHx8MTc3MzU4MTEyOHww&ixlib=rb-4.1.0&q=80&w=1080",
};

const whyIcons = [Award, Users, BookOpen, Clock];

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
            src="https://images.unsplash.com/photo-1596162627978-a4d115305dac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1pbmluZSUyMHdvcmtzcGFjZSUyMGRlc2slMjBwaW5rfGVufDF8fHx8MTc3MzU4MTEzM3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt={t.training.title}
            className="w-full h-full object-cover"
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

          <Tabs defaultValue={courses[0].id} className="w-full">
            <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-1 sm:grid-cols-3 h-auto gap-2 bg-transparent">
              {courses.map((course) => (
                <TabsTrigger
                  key={course.id}
                  value={course.id}
                  className="data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground py-3"
                >
                  {course.title}
                </TabsTrigger>
              ))}
            </TabsList>

            {courses.map((course) => (
              <TabsContent key={course.id} value={course.id} className="mt-8">
                <Card className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    <div className="aspect-[4/3] lg:aspect-auto">
                      <ImageWithFallback
                        src={courseImages[course.id]}
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="p-8">
                      <CardHeader className="p-0 mb-6">
                        <CardTitle
                          className="text-3xl mb-4 font-light"
                          style={{ fontFamily: "var(--font-heading)" }}
                        >
                          {course.title}
                        </CardTitle>
                      </CardHeader>

                      <CardContent className="p-0">
                        <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b">
                          <div>
                            <p className="text-sm text-muted-foreground mb-1 font-light">
                              {t.training.duration}
                            </p>
                            <p className="font-normal">{course.duration}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1 font-light">
                              {t.training.level}
                            </p>
                            <p className="font-normal">{course.level}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground mb-1 font-light">
                              {t.training.price}
                            </p>
                            <p className="font-normal text-secondary-foreground">
                              {course.price}
                            </p>
                          </div>
                        </div>

                        <div className="mb-6">
                          <h4 className="font-normal mb-3">{t.training.learn}</h4>
                          <ul className="space-y-2">
                            {course.topics.map((topic, idx) => (
                              <li
                                key={idx}
                                className="text-sm text-muted-foreground font-light"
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
                          <Link href="/contact">{t.training.enroll}</Link>
                        </Button>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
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
