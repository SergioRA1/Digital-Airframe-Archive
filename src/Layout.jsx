import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  ChevronRight,
  LayoutGrid,
  Menu,
  Search,
  X,
} from "lucide-react";

import { aircraft } from "./aircraft.js";
import {
  switchLanguageHref,
  useHref,
  useLanguage,
  useTerm,
  useText,
} from "./i18n.js";
import { rememberLanguageChoice } from "./LanguageSuggestion.jsx";
import { navigate } from "./routes.js";
import { rememberPosition } from "./scrollAnchor.js";
import { SearchPalette } from "./SearchPalette.jsx";
import { startsWord } from "./search.js";
import { siteUrl } from "./site.js";

const text = {
  en: {
    archive: "DIGITAL ARCHIVE",
    returnToAircraft: "Return to all aircraft",
    returnToTop: "Return to top",
    gallery: "Gallery",
    allAircraft: "All aircraft",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    search: "Search aircraft by name",
    shortcutMac: "⌘K",
    shortcutOther: "Ctrl K",
    noMatch: (query) => `No aircraft match “${query}”.`,
    switchLanguage: "Ver en español",
    source: "Source",
    opensInNewTab: "opens in a new tab",
    disclaimer:
      "Independent educational and visual design concept. This is not an official manufacturer or military website.",
    madeBy: "Made by",
    legal: "Legal and privacy",
    cookies: "Cookies",
    reportError: "Report a data error",
  },
  es: {
    archive: "ARCHIVO DIGITAL",
    returnToAircraft: "Volver a todas las aeronaves",
    returnToTop: "Volver arriba",
    gallery: "Galería",
    allAircraft: "Todas las aeronaves",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    search: "Buscar aeronave por nombre",
    shortcutMac: "⌘K",
    shortcutOther: "Ctrl K",
    noMatch: (query) => `Ninguna aeronave coincide con «${query}».`,
    switchLanguage: "View in English",
    source: "Fuente",
    opensInNewTab: "se abre en una pestaña nueva",
    disclaimer:
      "Concepto independiente de diseño visual y divulgación. No es un sitio web oficial de ningún fabricante ni de ninguna fuerza armada.",
    madeBy: "Hecho por",
    legal: "Aviso legal y privacidad",
    cookies: "Cookies",
    reportError: "Informar de un error",
  },
};

// Search rows are a fixed height so the highlight bar and each row can be
// placed by index without measuring the DOM.
const resultRowHeight = 52;

export function goToSection(sectionId) {
  const section = document.getElementById(sectionId);

  if (section) {
    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
}

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0]);
  const sectionKey = sectionIds.join(",");

  useEffect(() => {
    const sections = sectionKey
      .split(",")
      .map((sectionId) => document.getElementById(sectionId))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [sectionKey]);

  return activeSection;
}

export function GridBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(199,255,55,0.08),transparent_30%),radial-gradient(circle_at_20%_80%,rgba(43,93,255,0.09),transparent_34%)]" />

      <div
        className="absolute inset-[-40%] opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.18) 1px,transparent 1px)",
          backgroundSize: "52px 52px",
          transform: "perspective(700px) rotateX(62deg) translateY(12%)",
          transformOrigin: "center bottom",
        }}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,8,0)_45%,#050708_92%)]" />

      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg,rgba(255,255,255,.2) 0,rgba(255,255,255,.2) 1px,transparent 1px,transparent 4px)",
        }}
      />
    </div>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  // A stiff spring: the bar keeps up with the page but eases instead of
  // jumping on each wheel step.
  const progress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <m.div
      className="fixed inset-x-0 top-0 z-60 h-0.5 origin-left bg-lime-300"
      style={{
        scaleX: progress,
      }}
      aria-hidden="true"
    />
  );
}

// Appears once the first screen has scrolled away. Reuses the footer's
// "Return to top" wording, so it needs no new translation.
export function BackToTop() {
  const t = useText(text);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > window.innerHeight);

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <AnimatePresence>
      {shown && (
        <m.button
          type="button"
          data-back-to-top
          onClick={() => goToSection("top")}
          aria-label={t.returnToTop}
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 12,
          }}
          transition={{
            duration: 0.2,
          }}
          className="fixed bottom-6 right-5 z-40 grid h-12 w-12 place-items-center border border-white/15 bg-[#050708]/85 text-white/70 backdrop-blur-md transition hover:border-lime-300 hover:text-lime-300 md:right-10"
        >
          <ChevronRight size={16} className="-rotate-90" aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}

// Opens the same page in the other language. Shared by PageHeader and the
// gallery header.
export function LanguageSwitch() {
  const t = useText(text);
  const language = useLanguage();
  const otherLanguage = language === "es" ? "en" : "es";

  return (
    // Read the address on click: the compare page updates it without a
    // re-render.
    <a
      href={switchLanguageHref(window.location, otherLanguage)}
      onClick={(event) => {
        event.preventDefault();
        rememberPosition();
        rememberLanguageChoice(otherLanguage);
        navigate(switchLanguageHref(window.location, otherLanguage));
      }}
      lang={otherLanguage}
      title={t.switchLanguage}
      className="grid h-10 min-w-10 place-items-center border border-white/10 bg-white/3 px-2 font-mono text-xs sm:text-[11px] uppercase tracking-[.18em] text-white/60 transition hover:border-lime-300/50 hover:text-lime-300"
    >
      {/* The name keeps the visible "ES" and adds the description, so
          voice control users can say what they see (WCAG 2.5.3). */}
      {otherLanguage}
      <span className="sr-only"> {t.switchLanguage}</span>
    </a>
  );
}

export function PageHeader({
  badge,
  items,
  activeSection,
  galleryHref,
  showHangarLink = true,
  search = false,
}) {
  const t = useText(text);
  const href = useHref();
  const translate = useTerm();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [shortcutHint, setShortcutHint] = useState(null);
  const inputRef = useRef(null);
  const toggleRef = useRef(null);
  const pendingSection = useRef(null);
  const wide = items.length > 5;
  const menuBreakpoint = search ? "" : wide ? "xl:hidden" : "md:hidden";

  const term = query.trim().toLowerCase();
  const results = term
    ? aircraft
        .filter(
          (entry) =>
            entry.available &&
            [
              entry.designation,
              entry.name,
              entry.manufacturer,
              entry.origin,
              translate(entry.origin),
            ].some((text) => startsWord(text, term)),
        )
        .sort(
          (a, b) =>
            Number(b.designation.toLowerCase().startsWith(term)) -
            Number(a.designation.toLowerCase().startsWith(term)),
        )
    : [];

  const selectSection = (sectionId) => {
    if (!menuOpen) {
      goToSection(sectionId);
      return;
    }

    // A smooth scroll started while the menu is collapsing is cancelled by
    // the layout change, so wait until the menu has finished closing.
    pendingSection.current = sectionId;
    setMenuOpen(false);
  };

  const scrollToPendingSection = () => {
    if (pendingSection.current) {
      goToSection(pendingSection.current);
      pendingSection.current = null;
    }
  };

  // Set shortcut hint based on platform (review correction #1)
  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) {
      setShortcutHint(t.shortcutMac);
    } else {
      setShortcutHint(t.shortcutOther);
    }
  }, [t.shortcutMac, t.shortcutOther]);

  // The open menu covers the screen: keep the page behind it from scrolling,
  // and fill the scrollbar's place so the page doesn't shift sideways.
  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const { style } = document.body;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previous = [style.overflow, style.paddingRight];

    style.overflow = "hidden";
    style.paddingRight = `${scrollbar}px`;

    return () => {
      [style.overflow, style.paddingRight] = previous;
    };
  }, [menuOpen]);

  // ⌘K on a Mac, Ctrl+K elsewhere, opens the menu with the field focused
  // (only below xl width; at xl and above, SearchPalette handles it).
  useEffect(() => {
    if (!search) {
      return undefined;
    }

    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    const handleShortcut = (event) => {
      if (!mediaQuery.matches && (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMenuOpen(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  }, [search]);

  // Derive activeIndex (review correction #2)
  const activeIndex = selectedIndex >= 0 && selectedIndex < results.length ? selectedIndex : -1;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050708]/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1500px] items-center justify-between gap-3 px-5 sm:gap-6 md:px-10">
        <button
          type="button"
          onClick={() =>
            showHangarLink
              ? navigate(href("#/"))
              : selectSection("top")
          }
          className="group flex items-center gap-3 text-left"
        >
          <span className="sr-only">
            {showHangarLink ? t.returnToAircraft : t.returnToTop}:
          </span>

          <div className="grid h-8 w-8 place-items-center border border-lime-300/60 text-xs sm:text-[11px] font-bold text-lime-300 transition group-hover:bg-lime-300 group-hover:text-black">
            {badge}
          </div>

          <div className="whitespace-nowrap">
            <div className="text-xs font-semibold tracking-[.24em]">
              AIRFRAME
            </div>

            <div className="font-mono text-xs sm:text-[10px] tracking-[.18em] text-white/60">
              {t.archive}
            </div>
          </div>
        </button>

        <nav
          className={
            wide
              ? "hidden items-center gap-6 xl:flex"
              : "hidden items-center gap-6 md:flex"
          }
        >
          {items.map(([sectionId, label]) => (
            <button
              key={sectionId}
              type="button"
              onClick={() => selectSection(sectionId)}
              aria-current={activeSection === sectionId ? "true" : undefined}
              className={`text-xs sm:text-[11px] uppercase tracking-[.18em] transition hover:text-lime-300 ${
                activeSection === sectionId
                  ? "text-lime-300 underline decoration-lime-300/60 underline-offset-[10px]"
                  : "text-white/55"
              }`}
            >
              {label}
            </button>
          ))}

          {galleryHref && (
            <a
              href={href(galleryHref)}
              className="flex items-center gap-2 text-xs sm:text-[11px] uppercase tracking-[.18em] text-lime-300 transition hover:text-white"
            >
              <Camera size={13} />
              {t.gallery}
            </a>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <SearchPalette />
          <LanguageSwitch />

          {showHangarLink && (
            <a
              href={href("#/")}
              aria-label={t.allAircraft}
              className="flex h-10 items-center gap-2 border border-white/10 bg-white/3 px-3 text-xs sm:text-[11px] uppercase tracking-[.18em] text-white/60 transition hover:border-lime-300/50 hover:text-lime-300"
            >
              <LayoutGrid size={14} />
              {/* Long navigation leaves room for the label only on the widest
                  screens; the link keeps its aria-label. */}
              <span className={wide ? "hidden 2xl:inline" : "hidden sm:inline"}>
                {t.allAircraft}
              </span>
            </a>
          )}

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMenuOpen((currentValue) => !currentValue)}
            className={`grid h-10 w-10 place-items-center border border-white/10 bg-white/3 transition hover:border-lime-300/50 hover:text-lime-300 ${menuBreakpoint}`}
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      <AnimatePresence onExitComplete={scrollToPendingSection}>
        {menuOpen && (
          <m.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 24,
            }}
            className={`overflow-hidden border-t border-white/10 bg-[#080b0c] ${menuBreakpoint}`}
          >
            <div className="grid max-h-[calc(100vh-5rem)] overflow-y-auto p-5">
              {search && (
                <div className="mx-auto mb-2 w-full max-w-xl">
                  <label className="flex items-center gap-3 border border-white/15 bg-white/3 px-4 py-3 transition-colors focus-within:border-lime-300/60">
                    <Search size={15} className="text-white/50" />
                    <input
                      ref={inputRef}
                      type="search"
                      autoFocus
                      value={query}
                      onChange={(event) => {
                        setQuery(event.target.value);
                        setSelectedIndex(event.target.value.trim() !== "" ? 0 : -1);
                      }}
                      onKeyDown={(event) => {
                        if (event.key === "Escape") {
                          event.preventDefault();
                          setMenuOpen(false);
                          setQuery("");
                          setSelectedIndex(-1);
                          toggleRef.current?.focus();
                          return;
                        }

                        if (results.length === 0) {
                          return;
                        }

                        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                          event.preventDefault();

                          const step = event.key === "ArrowDown" ? 1 : -1;

                          setSelectedIndex((current) => {
                            if (current < 0) {
                              return step > 0 ? 0 : results.length - 1;
                            }

                            return (
                              (current + step + results.length) %
                              results.length
                            );
                          });

                          return;
                        }

                        if (event.key === "Enter" && activeIndex >= 0) {
                          event.preventDefault();
                          navigate(href(`#/${results[activeIndex].slug}`));
                          setMenuOpen(false);
                          setQuery("");
                          setSelectedIndex(-1);
                        }
                      }}
                      aria-controls={results.length > 0 ? "menu-search-results" : undefined}
                      aria-activedescendant={
                        activeIndex >= 0 && results[activeIndex]
                          ? `menu-search-${results[activeIndex].slug}`
                          : undefined
                      }
                      placeholder={t.search}
                      aria-label={t.search}
                      className="w-full bg-transparent text-sm text-white outline-hidden focus-visible:outline-hidden placeholder:text-white/40"
                    />

                    {shortcutHint && (
                      <kbd className="hidden shrink-0 border border-white/15 px-1.5 py-0.5 font-mono text-xs sm:text-[10px] uppercase tracking-[.14em] text-white/50 md:inline-block">
                        {shortcutHint}
                      </kbd>
                    )}
                  </label>

                  {term && results.length === 0 && (
                    <div className="mt-2 border border-white/10 px-4 py-3 text-xs text-white/50">
                      {t.noMatch(query.trim())}
                    </div>
                  )}

                  {term && results.length > 0 && (
                    <m.div
                      initial={false}
                      animate={{
                        height: results.length * resultRowHeight,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 24,
                      }}
                      className="relative mt-2 overflow-hidden border border-white/10"
                    >
                      <m.div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 bg-lime-300/[.08]"
                        style={{
                          height: resultRowHeight,
                        }}
                        initial={false}
                        animate={{
                          y: Math.max(activeIndex, 0) * resultRowHeight,
                          opacity: activeIndex >= 0 ? 1 : 0,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 30,
                        }}
                      />

                      <ul id="menu-search-results" className="relative">
                        <AnimatePresence initial={false}>
                          {results.map((entry, index) => (
                            <m.li
                              key={entry.slug}
                              id={`menu-search-${entry.slug}`}
                              initial={{
                                opacity: 0,
                                y: -10,
                                scale: 0.96,
                              }}
                              animate={{
                                opacity: 1,
                                y: index * resultRowHeight,
                                scale: 1,
                              }}
                              exit={{
                                opacity: 0,
                                y: -10,
                                scale: 0.96,
                              }}
                              transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 28,
                              }}
                              className="absolute inset-x-0 top-0"
                            >
                              <a
                                href={href(`#/${entry.slug}`)}
                                style={{
                                  height: resultRowHeight,
                                }}
                                className={`flex items-center justify-between gap-4 border-b border-white/10 px-4 text-sm transition-colors last:border-b-0 ${
                                  index === activeIndex
                                    ? "text-lime-300"
                                    : "hover:bg-white/4 hover:text-lime-300"
                                }`}
                              >
                                <span className="font-semibold min-w-0 truncate">
                                  {entry.designation}
                                  <span
                                    className={`ml-3 font-normal ${
                                      index === activeIndex
                                        ? "text-lime-300/70"
                                        : "text-white/50"
                                    }`}
                                  >
                                    {entry.name}
                                  </span>
                                </span>
                                <span className="shrink-0 font-mono text-xs sm:text-[10px] uppercase tracking-[.18em] text-white/50 hidden sm:inline">
                                  {entry.manufacturer} · {translate(entry.origin)}
                                </span>
                              </a>
                            </m.li>
                          ))}
                        </AnimatePresence>
                      </ul>
                    </m.div>
                  )}
                </div>
              )}

              {items.map(([sectionId, label]) => (
                <button
                  key={sectionId}
                  type="button"
                  onClick={() => selectSection(sectionId)}
                  aria-current={
                    activeSection === sectionId ? "true" : undefined
                  }
                  className={`border-b border-white/10 py-4 text-left text-xs uppercase tracking-[.2em] transition hover:text-lime-300 ${
                    activeSection === sectionId ? "text-lime-300" : ""
                  }`}
                >
                  {label}
                </button>
              ))}

              {galleryHref && (
                <a
                  href={href(galleryHref)}
                  className="flex items-center gap-3 border-b border-white/10 py-4 text-left text-xs uppercase tracking-[.2em] text-lime-300"
                >
                  <Camera size={14} />
                  {t.gallery}
                </a>
              )}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function PageFooter({ label }) {
  const t = useText(text);
  const href = useHref();

  // The data-error issue form is prefilled with the page the reader was on.
  // Before the app is running, the site's address stands in for it.
  const reportHref =
    "https://github.com/SergioRA1/Digital-Airframe-Archive/issues/new?template=data-error.yml&page=" +
    encodeURIComponent(
      typeof window === "undefined" ? siteUrl : window.location.href,
    );

  return (
    <footer className="relative border-t border-white/10 px-5 py-12 md:px-10">
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <div className="text-xl font-bold tracking-[.15em]">{label}</div>

          <p className="mt-3 max-w-md text-xs leading-5 text-white/50">
            {t.disclaimer}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-8 font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-white/50">
          <a href={href("#/")} className="transition hover:text-lime-300">
            {t.allAircraft}
          </a>

          <a href={href("#/legal")} className="transition hover:text-lime-300">
            {t.legal}
          </a>

          <a href={`${href("#/legal")}#storage`} className="transition hover:text-lime-300">
            {t.cookies}
          </a>

          <a
            href={reportHref}
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-lime-300"
          >
            {t.reportError}
            <span className="sr-only"> ({t.opensInNewTab})</span>
          </a>

          <button
            type="button"
            onClick={() => goToSection("top")}
            className="group flex items-center gap-4 uppercase tracking-[.2em] transition hover:text-lime-300"
          >
            {t.returnToTop}

            <ChevronRight
              size={13}
              className="-rotate-90 transition group-hover:-translate-y-1"
            />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[1500px] flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-xs sm:text-[10px] uppercase tracking-[.2em] text-white/50 md:flex-row">
        <span>
          {t.madeBy} <span className="text-white/80">Sergio Rodriguez Anton</span>
        </span>

        <a
          href="mailto:sergioranton@gmail.com"
          className="transition hover:text-lime-300"
        >
          sergioranton@gmail.com
        </a>
      </div>
    </footer>
  );
}

// The source of a milestone or figure: who published it, linked to the
// page. Publisher names stay as written, in either language.
export function SourceLink({ source, className = "" }) {
  const t = useText(text);

  if (!source) {
    return null;
  }

  return (
    <a
      href={source.href}
      target="_blank"
      rel="noreferrer noopener"
      className={`group inline-flex items-center gap-1.5 font-mono text-xs sm:text-[10px] uppercase tracking-[.18em] text-white/50 transition hover:text-lime-300 ${className}`}
    >
      <span>
        {t.source}: {source.name}
      </span>
      <span className="sr-only">({t.opensInNewTab})</span>
      <ArrowUpRight size={12} aria-hidden="true" />
    </a>
  );
}

export function SectionLabel({ children }) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-xs sm:text-[11px] uppercase tracking-[.3em] text-lime-300">
      <span className="h-px w-8 bg-lime-300/70" />
      {children}
    </div>
  );
}
