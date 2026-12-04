import { m } from "framer-motion";

import { aircraft } from "./aircraft.js";
import { generations } from "./data/generations.js";
import { localise, useHref, useText } from "./i18n.js";
import {
  GridBackdrop,
  PageFooter,
  PageHeader,
  ScrollProgress,
  SectionLabel,
  useActiveSection,
} from "./Layout.jsx";

const text = {
  en: {
    footerLabel: "AIRFRAME / GENERATIONS",
    inHangar: "IN THE HANGAR",
    examples: "EXAMPLES",
    none: "No aircraft of this generation in the hangar yet.",
    opensInNewTab: "opens in a new tab",
  },
  es: {
    footerLabel: "AIRFRAME / GENERACIONES",
    inHangar: "EN EL HANGAR",
    examples: "EJEMPLOS",
    none: "Todavía no hay ningún avión de esta generación en el hangar.",
    opensInNewTab: "se abre en una pestaña nueva",
  },
};

// Section ids stay in English (they are addresses, not text), so the header's
// menu can be built before the translation has loaded. "4.5" becomes gen-4-5.
const sectionId = (section) => `gen-${section.id.replace(".", "-")}`;
const sectionIds = generations.sections.map(sectionId);

function HangarCard({ item }) {
  const href = useHref();

  return (
    <a
      href={href(`#/${item.slug}`)}
      className="group flex flex-col gap-3 border border-white/10 bg-white/[.02] p-4 transition hover:border-lime-300/40 hover:bg-white/[.04]"
    >
      <svg
        viewBox="200 0 816 480"
        aria-hidden="true"
        className="h-16 w-full fill-lime-300/80 transition group-hover:fill-lime-300"
      >
        <path d={item.silhouette} />
      </svg>

      <div>
        <div className="font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-lime-300">
          {item.designation}
        </div>

        <div className="mt-1 text-sm text-white/70">{item.name}</div>
      </div>
    </a>
  );
}

function Generations({ introDelay = 0.1, translation }) {
  const t = useText(text);
  const activeSection = useActiveSection(sectionIds);
  const content = localise(generations, translation?.generations);
  const navigationItems = content.sections.map((section) => [
    sectionId(section),
    section.label,
  ]);

  return (
    <div className="min-h-screen bg-[#050708] text-[#edf0e9] selection:bg-lime-300 selection:text-black">
      <GridBackdrop />

      <ScrollProgress />

      <PageHeader
        badge="GN"
        items={navigationItems}
        activeSection={activeSection}
      />

      <main>
        <section
          id="top"
          className="relative scroll-mt-20 px-5 pb-16 pt-40 md:px-10"
        >
          <m.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: introDelay,
              duration: 0.8,
            }}
            className="relative mx-auto max-w-[1500px]"
          >
            <SectionLabel>{content.eyebrow}</SectionLabel>

            <h1 className="text-[clamp(3.2rem,10vw,9rem)] font-black leading-[.8] tracking-[-.075em]">
              {content.title[0]}
              <span className="block text-white/40">{content.title[1]}</span>
            </h1>

            <p className="mt-10 max-w-xl text-sm leading-7 text-white/60 md:text-base md:leading-6">
              {content.intro}
            </p>

            <p className="mt-6 max-w-xl border-l-2 border-lime-300/40 pl-4 text-sm leading-7 text-white/50 md:leading-6">
              {content.notice}
            </p>
          </m.div>
        </section>

        {content.sections.map((section) => {
          const inHangar = aircraft.filter(
            (item) => item.available && item.generation === section.id,
          );

          return (
            <section
              key={section.id}
              id={sectionId(section)}
              className="relative scroll-mt-20 border-t border-white/10 px-5 py-28 md:px-10 md:py-40"
            >
              <div className="mx-auto max-w-[1500px]">
                <div className="max-w-3xl">
                  <SectionLabel>{section.label}</SectionLabel>

                  <div className="mt-2 font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-white/50">
                    {section.era}
                  </div>

                  <h2 className="mt-4 text-4xl font-semibold tracking-[-.045em] md:text-5xl">
                    {section.heading}
                  </h2>

                  <p className="mt-8 text-base leading-7 text-white/70">
                    {section.summary}
                  </p>

                  <ul className="mt-8 grid gap-3">
                    {section.traits.map((trait) => (
                      <li
                        key={trait}
                        className="flex items-start gap-3 text-sm leading-6 text-white/60"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-lime-300"
                        />
                        {trait}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <div className="font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-white/50">
                      {t.examples}
                    </div>

                    <p className="mt-2 text-sm leading-6 text-white/70">
                      {section.examples}
                    </p>
                  </div>
                </div>

                <div className="mt-16">
                  <div className="font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-white/50">
                    {t.inHangar}
                  </div>

                  {inHangar.length > 0 ? (
                    <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                      {inHangar.map((item) => (
                        <HangarCard key={item.slug} item={item} />
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm leading-6 text-white/50">
                      {t.none}
                    </p>
                  )}
                </div>
              </div>
            </section>
          );
        })}

        <section
          id="sources"
          className="relative scroll-mt-20 border-t border-white/10 px-5 py-28 md:px-10 md:py-40"
        >
          <div className="mx-auto max-w-[1500px]">
            <SectionLabel>{content.sourcesHeading}</SectionLabel>

            <ul className="mt-6 grid gap-3">
              {content.sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-lime-300 underline decoration-lime-300/50 underline-offset-4 transition hover:decoration-lime-300"
                  >
                    {source.label}
                    <span className="sr-only"> ({t.opensInNewTab})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <PageFooter label={t.footerLabel} />
    </div>
  );
}

export default Generations;
