import { Crosshair, Gauge, Radar, Zap } from "lucide-react";

import { aircraft } from "../aircraft.js";
import { photos } from "../photos.js";

const silhouette = aircraft.find((entry) => entry.slug === "mig-29").silhouette;

const mig29 = {
  slug: "mig-29",
  badge: "29",
  footerLabel: "AIRFRAME / MiG-29",
  eyebrow: "Mikoyan MiG-29",
  title: ["MiG-29"],
  model: "019",
  tagline:
    "A twin-engine Soviet air-superiority fighter of the 1970s, built to counter the F-15 and F-16 and exported to more than thirty nations.",
  heroStats: [
    ["4", "Generation"],
    ["02", "Engines"],
    ["1977", "First flight"],
  ],
  silhouette,
  detail: {
    spine: "M608 60 L608 462 M700 262 L846 344 M516 262 L370 344",
    canopy: "M594 110 L608 70 L622 110 L618 176 L598 176 Z",
    exhaust: "M560 452 Q580 468 600 454 M616 454 Q636 468 656 452",
  },
  next: {
    href: "#/mirage-2000",
    label: "Dassault Mirage 2000",
  },

  designHeading: "A light, agile point-defence fighter.",
  designIntro:
    "The MiG-29 was designed as a lightweight counterpart to the larger Su-27. It pairs a blended swept wing with two widely spaced engines and is valued for its agility at low speed.",
  designFeatures: [
    {
      id: "01",
      icon: Crosshair,
      kicker: "AGILITY",
      title: "High-alpha manoeuvring",
      description:
        "Hydraulic controls, automatic slats and a three-axis autopilot give excellent instantaneous and sustained turn performance and a general resistance to spins.",
      metric: "G LIMIT",
      value: "+9 G",
    },
    {
      id: "02",
      icon: Radar,
      kicker: "SENSORS",
      title: "Radar and IRST",
      description:
        "The baseline aircraft carries the N019 Sapfir look-down/shoot-down radar and an optical-electronic sighting system with a helmet-mounted sight.",
      metric: "RADAR",
      value: "N019 SAPFIR",
    },
    {
      id: "03",
      icon: Gauge,
      kicker: "ROUGH FIELDS",
      title: "Protected intakes",
      description:
        "The main inlets can close completely for takeoff and landing, with air drawn through louvers on the leading-edge extensions to keep out ground debris.",
      metric: "INTAKES",
      value: "VARIABLE RAMPS",
    },
    {
      id: "04",
      icon: Zap,
      kicker: "ARMAMENT",
      title: "Cannon and missiles",
      description:
        "A single 30 mm cannon sits in the port wing root, with pylons for R-27 medium-range and R-73 dogfight missiles and, on later models, air-to-ground weapons.",
      metric: "HARDPOINTS",
      value: "7",
    },
  ],

  specHeading: "The published profile.",
  specIntro:
    "The figures below are the published data for the baseline MiG-29. Later variants differ in engines, fuel capacity and avionics.",
  specNotice:
    "Figures are for the baseline MiG-29 as published. Individual variants and export models differ.",
  specifications: [
    {
      group: "IDENTITY",
      label: "PRIMARY ROLE",
      value: "AIR SUPERIORITY",
      unit: "MULTIROLE ON LATER MODELS",
      detail:
        "Designed as an air-superiority fighter; many aircraft have since been fitted for multirole use.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "MANUFACTURER",
      value: "MIKOYAN",
      unit: "SOVIET UNION · RUSSIA",
      detail: "Designed by the Mikoyan design bureau.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "ORIGIN",
      value: "SOVIET UNION",
      unit: "LPFI PROGRAMME",
      detail:
        "Developed under the Advanced Lightweight Tactical Fighter programme, alongside the heavier Su-27.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "CREW",
      value: "1",
      unit: "PILOT",
      detail: "The MiG-29UB trainer carries two crew.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "POWERPLANT",
      value: "2 × TURBOFAN",
      unit: "KLIMOV RD-33",
      detail: "Two widely spaced RD-33 afterburning turbofans.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ENGINE THRUST",
      value: "≈ 81.6",
      unit: "KILONEWTONS",
      imperial: {
        value: "≈ 18,340",
        unit: "POUNDS",
      },
      detail: "Per engine with afterburner. Dry thrust is about 49.4 kN.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ARMAMENT",
      value: "30 MM CANNON",
      unit: "7 HARDPOINTS",
      detail:
        "One GSh-30-1 cannon in the port wing root, plus six underwing and one fuselage station for up to 4,000 kg of stores.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "LENGTH",
      value: "≈ 17.32",
      unit: "METRES",
      imperial: {
        value: "≈ 56.8",
        unit: "FEET",
      },
      detail: "Overall length of the baseline aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "WINGSPAN",
      value: "≈ 11.36",
      unit: "METRES",
      imperial: {
        value: "≈ 37.3",
        unit: "FEET",
      },
      detail: "Wing area is about 38 square metres.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "MAX TAKEOFF WEIGHT",
      value: "18,000",
      unit: "KILOGRAMS",
      imperial: {
        value: "≈ 39,683",
        unit: "POUNDS",
      },
      detail: "Maximum takeoff weight of the baseline aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "MAXIMUM SPEED",
      value: "MACH 2.3+",
      unit: "AT HIGH ALTITUDE",
      detail: "About 2,450 km/h at high altitude.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "SERVICE CEILING",
      value: "≈ 18,000",
      unit: "METRES",
      imperial: {
        value: "≈ 59,000",
        unit: "FEET",
      },
      detail: "Published service ceiling.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "COMBAT RADIUS",
      value: "≈ 700–900",
      unit: "KILOMETRES",
      imperial: {
        value: "≈ 435–560",
        unit: "MILES",
      },
      detail:
        "With two R-27 and four R-73 missiles at high altitude. Ferry range with one drop tank is about 2,100 km.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "FIRST FLIGHT",
      value: "6 OCT 1977",
      unit: "SOVIET UNION",
      detail: "First flight of the MiG-29A.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "SERVICE ENTRY",
      value: "1983",
      unit: "SOVIET AIR FORCES",
      detail: "Entered service with the Soviet Air Forces.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "OPERATORS",
      value: "30+",
      unit: "NATIONS",
      detail:
        "More than thirty nations have operated the type, making it a popular export aircraft.",
      confidence: "CONFIRMED",
    },
  ],

  historyHeading: "From Cold War answer to global export.",
  historyIntro:
    "The programme in nine dates, from the Soviet requirement for a new fighter to a large worldwide fleet and combat in Ukraine.",
  milestones: [
    {
      date: "1969",
      title: "Soviet requirement issued",
      detail:
        "The Soviet General Staff issues a requirement for an advanced frontline fighter. The programme is later split, with the lightweight part going to Mikoyan.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "1974",
      title: "Detailed design begins",
      detail:
        "Detailed design work on the Mikoyan Product 9, designated MiG-29A, begins.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "6 OCT 1977",
      title: "First flight",
      detail:
        "The MiG-29A makes its first flight. Pre-production aircraft are spotted by US reconnaissance satellites the following month.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "1983",
      title: "Enters service",
      detail:
        "The MiG-29 enters service with the Soviet Air Forces.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "2 JUL 1986",
      title: "First seen in the West",
      detail:
        "The Soviet Union displays the MiG-29 in Finland, the aircraft's first public appearance in the West.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "SEP 1988",
      title: "Farnborough display",
      detail:
        "Two MiG-29s are displayed at the Farnborough Airshow in Britain.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "1989",
      title: "Paris Air Show crash",
      detail:
        "The aircraft conducts flying displays at the Paris Air Show, where one is involved in a non-fatal crash during the first weekend.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "1999",
      title: "Kargil War",
      detail:
        "Indian Air Force MiG-29s are used extensively during the Kargil War, escorting Mirage 2000s attacking targets with laser-guided bombs.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
    {
      date: "2022",
      title: "War in Ukraine",
      detail:
        "During the Russian invasion of Ukraine, Ukrainian MiG-29s are used as air-superiority fighters and are reported to have been integrated with the AGM-88 HARM missile.",
      confidence: "REPORTED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      },
    },
  ],

  variantsHeading: "Fulcrum-A, Fulcrum-C and beyond.",
  variantsIntro:
    "The MiG-29 has been built in many versions. These are the main families, from the original production aircraft to the naval and multirole models.",
  variants: [
    {
      code: "MiG-29 (9.12)",
      name: "Fulcrum-A",
      seats: "1",
      status: "IN SERVICE",
      photo: photos.mig29_a,
      caption: "A privately owned MiG-29 flying at EAA AirVenture Oshkosh, 2026",
      summary:
        "The initial production version for the Soviet Air Force, with the N019 radar and an optical-electronic sighting system. Export versions were downgraded.",
      points: [
        "Initial production version",
        "N019 Sapfir radar",
        "Entered service in 1983",
      ],
    },
    {
      code: "MiG-29 (9.13)",
      name: "Fulcrum-C",
      seats: "1",
      status: "IN SERVICE",
      caption: "No freely licensed photograph is available",
      summary:
        "An update with an enlarged dorsal spine for more fuel and a built-in jammer, which earned it the nickname Fatback.",
      points: [
        "Enlarged dorsal spine",
        "Built-in jammer",
        "More internal fuel",
      ],
    },
    {
      code: "MiG-29K",
      name: "Naval variant",
      seats: "1",
      status: "IN SERVICE",
      caption: "No freely licensed photograph is available",
      summary:
        "A deck-based version with folding wings, arrestor gear and reinforced landing gear, based on the MiG-29M. It serves with the Indian and Russian navies.",
      points: [
        "Folding wings",
        "Arrestor gear",
        "Carrier operations",
      ],
    },
  ],

  compareIntro:
    "Published dimensions and dates for the MiG-29 alongside the other aircraft. Figures are for the baseline aircraft.",
  glossary: [
    {
      term: "Fulcrum",
      definition:
        "The NATO reporting name for the MiG-29 family. Some Soviet pilots found it a flattering description of the aircraft's purpose.",
    },
    {
      term: "LPFI",
      definition:
        "Advanced Lightweight Tactical Fighter, the Soviet programme that produced the MiG-29 while the heavier PFI programme produced the Su-27.",
    },
    {
      term: "LERX",
      definition:
        "Leading-edge root extension. The blended forward wing section that adds lift and houses the engine intake ramps.",
    },
    {
      term: "IRST",
      definition:
        "Infrared search and track. A passive sensor that detects and follows targets by their heat rather than by radar.",
    },
    {
      term: "HOTAS",
      definition:
        "Hands-on-throttle-and-stick. Controls that let the pilot operate key systems without moving their hands from the throttle and stick.",
    },
  ],
  sources: [
    {
      label: "Wikipedia — Mikoyan MiG-29",
      href: "https://en.wikipedia.org/wiki/Mikoyan_MiG-29",
      note: "General reference and citations",
    },
    {
      label: "Wikimedia Commons — Mikoyan MiG-29 media",
      href: "https://commons.wikimedia.org/wiki/Category:Mikoyan_MiG-29",
      note: "Freely licensed photographs",
    },
  ],
  referenceNote:
    "Figures on this page are the published data for the baseline MiG-29. Individual variants and export models differ, and are marked accordingly.",
};

export default mig29;
