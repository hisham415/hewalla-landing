import { APP_STORE_URL, PLAY_STORE_URL, qrTargetUrl } from "../config/links";
import { useLanguage } from "../i18n/LanguageContext";
import { qrImageSrc } from "../lib/qr";
import { ArrowIcon } from "./icons";

type Badge = { src: string; alt: string; href: string | null };

/**
 * "Get the app". A store badge links to its store only once that address is
 * set at build time (VITE_PLAY_STORE_URL / VITE_APP_STORE_URL); until then it
 * says "Coming soon" and the web app is offered instead.
 */
export default function AppPromoHero() {
  const { copy, links, lang } = useLanguage();
  const { app } = copy;
  const badges: Badge[] = [
    { src: "/Google-Play.svg", alt: app.googlePlay, href: PLAY_STORE_URL },
    { src: "/App-Store.svg", alt: app.appStore, href: APP_STORE_URL },
  ];
  const anyMissing = badges.some((b) => !b.href);
  const qrUrl = qrTargetUrl(lang);

  return (
    <section
      aria-labelledby="get-app-title"
      className="relative isolate bg-cover bg-no-repeat bg-position-[70%_50%] text-white md:bg-center"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(0,0,0,.72) 0%, rgba(0,0,0,.50) 45%, rgba(0,0,0,.12) 100%), url(/img/promo.jpg)",
      }}
    >
      <div className="flex flex-col gap-10 px-4 py-14 sm:px-6 md:min-h-[560px] lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:py-20">
        <div>
          <h2
            id="get-app-title"
            className="max-w-[22ch] text-balance text-4xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-5xl md:text-6xl rtl:leading-snug"
          >
            {app.title}
          </h2>
          <p className="mt-5 max-w-[46ch] text-base text-white/85 sm:text-lg md:text-xl">{app.subtitle}</p>

          <ul className="mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
            {badges.map((badge) => (
              <li key={badge.src} className="relative">
                {badge.href ? (
                  <a href={badge.href} className="inline-flex" target="_blank" rel="noopener noreferrer">
                    <img src={badge.src} alt={badge.alt} className="h-12 w-auto rounded-md" width={162} height={48} />
                  </a>
                ) : (
                  <span className="inline-flex flex-col items-start gap-1" aria-label={`${badge.alt} — ${app.comingSoon}`}>
                    <img
                      src={badge.src}
                      alt=""
                      className="h-12 w-auto rounded-md opacity-60 grayscale"
                      width={162}
                      height={48}
                    />
                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-brand-navy">
                      {app.comingSoon}
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>

          {anyMissing && (
            <a
              href={links.signup}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-white underline-offset-4 hover:underline"
            >
              {app.useWeb}
              <ArrowIcon size={18} className="rtl:-scale-x-100" />
            </a>
          )}
        </div>

        <figure className="hidden w-[260px] shrink-0 rounded-2xl bg-white p-4 text-center text-neutral-900 shadow-2xl ring-1 ring-black/5 lg:block">
          <figcaption className="text-lg font-semibold">{app.qrTitle}</figcaption>
          <img src={qrImageSrc(qrUrl)} alt={app.qrAlt} className="mx-auto mt-3 w-full rounded-lg" width={228} height={228} />
          <p className="mt-2 text-xs text-neutral-700">{app.qrCaption}</p>
        </figure>
      </div>
    </section>
  );
}
