import { Crosshair, Gauge, Radar, Zap } from "lucide-react";

import { aircraft } from "../aircraft.js";
import { photos } from "../photos.js";

const silhouette = aircraft.find((entry) => entry.slug === "mirage-2000").silhouette;

const mirage2000 = {
  slug: "mirage-2000",
  badge: "2K",
  footerLabel: "AIRFRAME / Mirage 2000",
  eyebrow: "Dassault Mirage 2000",
  title: ["Mirage 2000"],
  model: "020",
  tagline:
    "A single-engine delta-wing fighter from Dassault, built around one SNECMA M53 turbofan and flown by ten nations as a compact, affordable interceptor and strike aircraft.",
  heroStats: [
    ["4", "Generation"],
    ["01", "Engine"],
    ["1978", "First flight"],
  ],
  silhouette,
  detail: {
    spine: "M608 60 L608 462 M700 262 L846 344 M516 262 L370 344",
    canopy: "M594 110 L608 70 L622 110 L618 176 L598 176 Z",
    exhaust: "M584 452 Q608 470 632 452",
  },
  next: {
    href: "#/j-20",
    label: "Chengdu J-20",
  },

  designHeading: "One engine, one wing, one clean shape.",
  designIntro:
    "The Mirage 2000 returns to the pure delta layout of the Mirage III but adds fly-by-wire controls and modern avionics. The result is a small, simple airframe with good high-speed behaviour and surprising agility at low speed.",
  designFeatures: [
    {
      id: "01",
      icon: Crosshair,
      kicker: "AIRFRAME",
      title: "Delta wing with fly-by-wire",
      description:
        "A low-set, thin delta wing with four elevons and four leading-edge slats. Relaxed stability and fly-by-wire controls with four analogue computers overcome the poor low-speed control of earlier deltas.",
      metric: "WING SWEEP",
      value: "58°",
    },
    {
      id: "02",
      icon: Radar,
      kicker: "SENSORS",
      title: "Multimode radar",
      description:
        "Early aircraft used the RDM radar; later Mirage 2000C aircraft received the RDI, with a range of about 150 km. The Mirage 2000-5 introduced the RDY multi-target radar.",
      metric: "RDI RANGE",
      value: "≈ 150 KM",
    },
    {
      id: "03",
      icon: Gauge,
      kicker: "POWERPLANT",
      title: "A single M53 turbofan",
      description:
        "The SNECMA M53 is a single-shaft, modular afterburning turbofan, lighter and simpler than most British or American engines of its generation.",
      metric: "ENGINES",
      value: "1 × M53",
    },
    {
      id: "04",
      icon: Zap,
      kicker: "ARMAMENT",
      title: "Twin 30 mm cannon",
      description:
        "Two built-in DEFA 554 revolver cannon, each with 125 rounds and a selectable rate of 1,200 or 1,800 rounds per minute, back up nine external hardpoints.",
      metric: "HARDPOINTS",
      value: "9",
    },
  ],

  specHeading: "The published profile.",
  specIntro:
    "Dassault and the French Air Force published a detailed specification for the Mirage 2000. The figures here follow the standard reference data for the baseline aircraft.",
  specNotice:
    "Figures describe the baseline Mirage 2000 with the M53-P2 engine. Export and later variants differ in radar, weapons and weight.",
  specifications: [
    {
      group: "IDENTITY",
      label: "PRIMARY ROLE",
      value: "MULTIROLE",
      unit: "INTERCEPTOR FIRST",
      detail:
        "Designed as an interceptor with a secondary ground-attack capability, later adapted into dedicated strike and nuclear variants.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "MANUFACTURER",
      value: "DASSAULT",
      unit: "AVIATION · FRANCE",
      detail:
        "Designed and produced by Dassault Aviation, with final assembly at Bordeaux–Mérignac.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "ORIGIN",
      value: "DELTA 2000",
      unit: "MIRAGE III LINEAGE",
      detail:
        "Grew out of the Delta 1000 and Delta 2000 studies and shares the general delta layout of the Mirage III.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "CREW",
      value: "1",
      unit: "SINGLE SEAT",
      detail:
        "Single-seat in the C, E and 5 versions; two-seat B, N, D and trainer versions were also built.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "POWERPLANT",
      value: "1 × TURBOFAN",
      unit: "SNECMA M53-P2",
      detail:
        "Early aircraft used the M53-5; the definitive M53-P2 equipped the majority of the type.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ENGINE THRUST",
      value: "≈ 95",
      unit: "KILONEWTONS",
      imperial: {
        value: "≈ 21,400",
        unit: "POUNDS",
      },
      detail:
        "The M53-P2 gives about 95 kN with afterburner and about 64 kN dry.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ARMAMENT",
      value: "2 × 30 MM CANNON",
      unit: "9 HARDPOINTS",
      detail:
        "Two DEFA 554 revolver cannon with 125 rounds each, plus four under-wing and five under-fuselage stations for up to 6,300 kg of stores.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "LENGTH",
      value: "≈ 14.36",
      unit: "METRES",
      imperial: {
        value: "≈ 47.1",
        unit: "FEET",
      },
      detail: "Overall length of the baseline aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "WINGSPAN",
      value: "≈ 9.13",
      unit: "METRES",
      imperial: {
        value: "≈ 30.0",
        unit: "FEET",
      },
      detail: "Wing area is about 41 square metres.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "MAX TAKEOFF WEIGHT",
      value: "≈ 17,000",
      unit: "KILOGRAMS",
      imperial: {
        value: "≈ 37,479",
        unit: "POUNDS",
      },
      detail: "Maximum takeoff weight of the baseline aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "MAXIMUM SPEED",
      value: "MACH 2.2",
      unit: "AT HIGH ALTITUDE",
      detail:
        "About 2,336 km/h at altitude, or about 1,110 km/h at sea level.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "SERVICE CEILING",
      value: "≈ 17,060",
      unit: "METRES",
      imperial: {
        value: "≈ 55,970",
        unit: "FEET",
      },
      detail: "Published service ceiling for the baseline aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "RANGE",
      value: "≈ 1,550",
      unit: "KILOMETRES",
      imperial: {
        value: "≈ 960",
        unit: "MILES",
      },
      detail:
        "Published range figure. Ferry range with auxiliary fuel is about 3,335 km.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "FIRST FLIGHT",
      value: "10 MAR 1978",
      unit: "ISTRES, FRANCE",
      detail:
        "Prototype 01, flown by Jean Coureau, went supersonic during its 65-minute maiden flight.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "SERVICE ENTRY",
      value: "1984",
      unit: "FRENCH AIR FORCE",
      detail:
        "The first aircraft entered service in July 1984, and the first operational squadron formed the same year.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "AIRCRAFT BUILT",
      value: "≈ 600+",
      unit: "ALL VERSIONS",
      detail:
        "More than 600 aircraft were built before the production line closed in 2007.",
      confidence: "CONFIRMED",
    },
  ],

  historyHeading: "A delta for the export market.",
  historyIntro:
    "The programme in nine dates, from the Delta 1000 study to a long combat record and the closure of the production line.",
  milestones: [
    {
      date: "1972",
      title: "Delta 1000 study",
      detail:
        "Dassault begins work on the Delta 1000, an interceptor first and a strike aircraft second, built around a single affordable engine.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "18 DEC 1975",
      title: "Programme approved",
      detail:
        "The National Defence Council cancels the Super Mirage and offers the redesignated Mirage 2000 to the French Air Force, ordering three prototypes.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "10 MAR 1978",
      title: "First flight",
      detail:
        "Prototype 01 flies at Istres with Jean Coureau at the controls, 27 months after the go-ahead, and goes supersonic during the flight.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "20 NOV 1982",
      title: "Production aircraft flies",
      detail:
        "The first production Mirage 2000C makes its first flight; deliveries to the French Air Force begin the following year.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "JUL 1984",
      title: "Enters service",
      detail:
        "The first aircraft enter service with the French Air Force, and the first operational squadron is formed the same year.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "1988",
      title: "Nuclear variant in service",
      detail:
        "The Mirage 2000N, built to carry the ASMP nuclear stand-off missile, enters operational service with the 4e Escadre de Chasse.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "24 OCT 1990",
      title: "Mirage 2000-5 flies",
      detail:
        "A modified two-seat Mirage 2000B, the first Mirage 2000-5 prototype, makes its first flight.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "1997",
      title: "Mirage 2000-5 in service",
      detail:
        "The Mirage 2000-5, the first version designed for the export market, is first delivered in 1996 and enters service in 1997.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
    {
      date: "23 NOV 2007",
      title: "Last aircraft delivered",
      detail:
        "The final Mirage 2000 is delivered to the Hellenic Air Force, after which the production line is shut down.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      },
    },
  ],

  variantsHeading: "Fighter, strike and export versions.",
  variantsIntro:
    "The Mirage 2000 was adapted into several distinct versions: a fighter, nuclear and conventional strike aircraft, and a series of export models built around the Mirage 2000-5.",
  variants: [
    {
      code: "MIRAGE 2000C",
      name: "Single-seat fighter",
      seats: "1",
      status: "RETIRED IN FRANCE",
      photo: photos.mirage2000_a,
      caption: "A French Air Force Mirage 2000C after refuelling during Operation Allied Force, 1999",
      summary:
        "The initial fighter version, with the RDM or later RDI radar and a secondary ground-attack capability. About 124 were obtained by the French Air Force.",
      points: [
        "Single-seat interceptor",
        "RDM then RDI radar",
        "Retired by France in 2022",
      ],
    },
    {
      code: "MIRAGE 2000N / 2000D",
      name: "Nuclear and conventional strike",
      seats: "2",
      status: "IN SERVICE",
      photo: photos.mirage2000_g4,
      caption: "A French Mirage 2000D receives fuel from a U.S. Air Force KC-135 Stratotanker over Iraq, 2016",
      summary:
        "Two-seat strike versions. The 2000N carried the ASMP nuclear stand-off missile; the 2000D is a dedicated conventional attack aircraft.",
      points: [
        "Two-seat strike aircraft",
        "ASMP nuclear missile on the N",
        "2000D RMV mid-life upgrade",
      ],
    },
    {
      code: "MIRAGE 2000-5",
      name: "Multitarget export fighter",
      seats: "1 or 2",
      status: "IN SERVICE",
      photo: photos.mirage2000_g1,
      caption: "A Qatar Emiri Air Force Mirage 2000-5 takes off for a Joint Task Force Odyssey Dawn mission, Souda Bay, 2011",
      summary:
        "A privately funded update with the RDY multitarget radar, a glass cockpit and MICA missiles. It became the basis of most export variants, including the Mirage 2000-9.",
      points: [
        "RDY multitarget radar",
        "Up to six MICA missiles",
        "Basis of the 2000-9",
      ],
    },
  ],

  compareIntro:
    "Published dimensions and dates for the Mirage 2000 alongside the other aircraft. Its single engine and compact delta airframe set it apart from the twin-engine types.",
  glossary: [
    {
      term: "Delta wing",
      definition:
        "A triangular wing with no separate horizontal tail. It gives low drag and a large internal volume but needs fly-by-wire controls at low speed.",
    },
    {
      term: "M53",
      definition:
        "The SNECMA single-shaft afterburning turbofan developed for the Mirage 2000. The definitive M53-P2 gives about 95 kN with afterburner.",
    },
    {
      term: "RDI",
      definition:
        "Radar Doppler à Impulsion, the pulse-Doppler radar fitted to later Mirage 2000C aircraft, with a range of about 150 km.",
    },
    {
      term: "MICA",
      definition:
        "A French air-to-air missile built in infrared and radar-guided versions. The Mirage 2000-5 can fire up to six.",
    },
    {
      term: "ASMP",
      definition:
        "Air-Sol Moyenne Portée, the French nuclear stand-off missile carried by the Mirage 2000N.",
    },
  ],
  sources: [
    {
      label: "Wikipedia — Dassault Mirage 2000",
      href: "https://en.wikipedia.org/wiki/Dassault_Mirage_2000",
      note: "General reference and citations",
    },
    {
      label: "Wikimedia Commons — Dassault Mirage 2000",
      href: "https://commons.wikimedia.org/wiki/Category:Dassault_Mirage_2000",
      note: "Freely licensed photographs",
    },
  ],
  referenceNote:
    "Specifications follow the standard published data for the baseline Mirage 2000 with the M53-P2 engine. Export and later variants differ in radar, weapons and weight.",
};

export default mirage2000;
