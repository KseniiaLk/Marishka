"use client";

import { Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageProvider";
import { BOOKING_URL } from "@/lib/booking";

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <div>
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="/Finish.JPG"
            alt={t.contact.title}
            className="w-full h-full object-cover object-[center_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center text-white">
          <h1
            className="text-5xl sm:text-6xl mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.contact.title}
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200">{t.contact.subtitle}</p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle
                  className="text-3xl font-light"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {t.contact.sendTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="aspect-[3/4] overflow-hidden rounded-lg">
                  <ImageWithFallback
                    src="/NewMarish.JPG"
                    alt="Marina Nozhka"
                    className="w-full h-full object-cover object-[center_18%]"
                  />
                </div>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button
                    size="lg"
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90 px-6"
                  >
                    Boka tid
                    <ArrowUpRight className="ml-2" size={18} />
                  </Button>
                </a>
                <p className="text-muted-foreground font-light">
                  To book an appointment, please use the booking link below.
                </p>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle
                    className="text-3xl font-light"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {t.contact.infoTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-secondary/20">
                      <MapPin className="text-foreground" size={24} />
                    </div>
                    <div>
                      <h4 className="font-normal mb-1">{t.contact.location}</h4>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Pastellv%C3%A4gen+9,+121+36,+Johanneshov"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors font-light"
                      >
                        Pastellvägen 9, 121 36, Johanneshov
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-secondary/20">
                      <Mail className="text-foreground" size={24} />
                    </div>
                    <div>
                      <h4 className="font-normal mb-1">{t.contact.emailLabel}</h4>
                      <a
                        href="mailto:marinanozhka91@gmail.com"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        marinanozhka91@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-secondary/20">
                      <InstagramIcon className="text-foreground" size={24} />
                    </div>
                    <div>
                      <h4 className="font-normal mb-1">{t.contact.instagram}</h4>
                      <a
                        href="https://www.instagram.com/marina__permanent_stockholm/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        @marinanozhka
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-secondary/20">
                      <Clock className="text-foreground" size={24} />
                    </div>
                    <div>
                      <h4 className="font-normal mb-1">{t.contact.hours}</h4>
                      <div className="text-muted-foreground space-y-1 font-light">
                        {t.contact.hoursLines.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-secondary/10 to-accent/10 border-0">
                <CardContent className="pt-6">
                  <h4 className="font-normal mb-2">{t.contact.responseTitle}</h4>
                  <p className="text-sm text-muted-foreground font-light">
                    {t.contact.responseText}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2
            className="text-4xl text-center mb-12"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {t.contact.faqTitle}
          </h2>

          <div className="space-y-6">
            {t.contact.faqs.map((faq, i) => (
              <Card key={i}>
                <CardHeader>
                  <CardTitle className="text-xl font-normal">{faq.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground font-light">{faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
