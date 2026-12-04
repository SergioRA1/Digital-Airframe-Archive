import { m } from "framer-motion";
import { useEffect } from "react";

import { legal } from "./data/legal.js";
import { localise, useText } from "./i18n.js";
import {
  GridBackdrop,
  PageFooter,
  PageHeader,
  ScrollProgress,
  SectionLabel,
  useActiveSection,
} from "./Layout.jsx";
import { goatcounterCode } from "./site.js";

const text = {
  en: {
    footerLabel: "AIRFRAME / LEGAL",
    opensInNewTab: "opens in a new tab",
  },
  es: {
    footerLabel: "AIRFRAME / AVISO LEGAL",
    opensInNewTab: "se abre en una pestaña nueva",
  },
};

// Section ids stay in English (they are addresses, not text), so the header's
// menu can be built before the translation has loaded.
const sectionIds = legal.sections.map((section) => section.id);

// The paragraphs hold inline links written "[text](address)"; they become
// <a> elements, and the rest of the text stays as text. Web links open in a
// new tab; an email address ("mailto:") opens the mail app.
function textWithLinks(value, opensInNewTab) {
  const parts = [];
  let position = 0;
  let index = 0;

  for (const match of value.matchAll(/\[([^\]]+)\]\((https?:\/\/[^)]+|mailto:[^)]+)\)/g)) {
    if (match.index > position) {
      parts.push(value.slice(position, match.index));
    }

    index += 1;
    const isEmail = match[2].startsWith("mailto:");

    parts.push(
      <a
        key={index}
        href={match[2]}
        target={isEmail ? undefined : "_blank"}
        rel={isEmail ? undefined : "noreferrer"}
        className="text-lime-300 underline decoration-lime-300/50 underline-offset-4 transition hover:decoration-lime-300"
      >
        {match[1]}
        {opensInNewTab && !isEmail && (
          <span className="sr-only"> ({opensInNewTab})</span>
        )}
      </a>,
    );
    position = match.index + match[0].length;
  }

  if (position < value.length) {
    parts.push(value.slice(position));
  }

  return parts;
}

function Paragraph({ value, opensInNewTab }) {
  return (
    <p className="text-base leading-7 text-white/70">
      {textWithLinks(value, opensInNewTab)}
    </p>
  );
}

function LegalPage({ introDelay = 0.1, translation }) {
  const t = useText(text);
  const activeSection = useActiveSection(sectionIds);
  const content = localise(legal, translation?.legal);
  const navigationItems = content.sections.map((section) => [
    section.id,
    section.heading,
  ]);
  const privacy = content.sections.find((section) => section.id === "privacy");
  // The paragraph on visitor statistics depends on whether GoatCounter is
  // switched on in src/site.js.
  const analyticsNotice = goatcounterCode
    ? privacy.analyticsOn
    : privacy.analyticsOff;
  const shownNotice = goatcounterCode ? "analyticsOn" : "analyticsOff";

  // A link such as legal/#storage (the footer's cookies link) opens the
  // page at that section. Again once the fonts have loaded, since they can
  // move it.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    const target = id && document.getElementById(id);

    if (target) {
      const jump = () =>
        target.scrollIntoView({ block: "start", behavior: "instant" });

      jump();
      document.fonts?.ready.then(jump);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#050708] text-[#edf0e9] selection:bg-lime-300 selection:text-black">
      <GridBackdrop />

      <ScrollProgress />

      <PageHeader
        badge="LG"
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

            <div className="mt-6 font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-white/50">
              {content.updated}
            </div>
          </m.div>
        </section>

        {content.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="relative scroll-mt-20 border-t border-white/10 px-5 py-28 md:px-10 md:py-40"
          >
            <div className="mx-auto max-w-[1500px]">
              <div className="max-w-3xl">
                <SectionLabel>{section.label}</SectionLabel>

                <h2 className="text-4xl font-semibold tracking-[-.045em] md:text-5xl">
                  {section.heading}
                </h2>

                <div className="mt-10 grid gap-6">
                  {section.paragraphs.map((paragraph) => (
                    <Paragraph
                      key={paragraph}
                      value={paragraph}
                      opensInNewTab={t.opensInNewTab}
                    />
                  ))}

                  {section.id === "privacy" && (
                    <Paragraph
                      key={shownNotice}
                      value={analyticsNotice}
                      opensInNewTab={t.opensInNewTab}
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}
      </main>

      <PageFooter label={t.footerLabel} />
    </div>
  );
}

export default LegalPage;
