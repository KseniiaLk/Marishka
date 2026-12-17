"use client";

import { Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { useLanguage } from "@/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative z-10 dusk-band text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3
              className="text-2xl mb-4 font-semibold tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Marina Nozhka
            </h3>
            <p className="text-gray-300 text-sm font-light">{t.footer.blurb}</p>
          </div>

          <div>
            <h4 className="font-normal mb-4">{t.footer.contact}</h4>
            <div className="space-y-3 text-sm font-light">
              <div className="flex min-w-0 items-start gap-2 text-gray-300">
                <MapPin size={16} />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Pastellv%C3%A4gen+9,+121+36,+Johanneshov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-words hover:text-secondary transition-colors"
                >
                  Pastellvägen 9, 121 36, Johanneshov
                </a>
              </div>
              <div className="flex min-w-0 items-start gap-2 text-gray-300">
                <Mail size={16} />
                <a
                  href="mailto:marinanozhka91@gmail.com"
                  className="break-all hover:text-secondary transition-colors"
                >
                  marinanozhka91@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-normal mb-4">{t.footer.follow}</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/marina__permanent_stockholm/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={24} />
              </a>
              <a
                href="https://www.tiktok.com/@marina_pmu_stockholm?_r=1&_t=ZN-9Bkot3QTzXC"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-secondary transition-colors"
                aria-label="TikTok"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/15 mt-8 pt-8 text-center text-sm text-white/60 font-light">
          <p>
            &copy; {new Date().getFullYear()} {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
