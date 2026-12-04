import { Crosshair, Gauge, Radar, Zap } from "lucide-react";

import { aircraft } from "../aircraft.js";
import { photos } from "../photos.js";

const silhouette = aircraft.find((entry) => entry.slug === "j-10").silhouette;

const j10 = {
  slug: "j-10",
  badge: "J10",
  footerLabel: "AIRFRAME / J-10C",
  eyebrow: "Chengdu J-10C",
  title: ["J-10C"],
  model: "017",
  tagline:
    "A single-engine Chinese multirole fighter with a canard delta layout, the most advanced version of the J-10 family and now in service with several air forces.",
  heroStats: [
    ["4.5", "Generation"],
    ["01", "Engine"],
    ["2013", "First flight"],
  ],
  silhouette,
  detail: {
    spine: "M608 60 L608 462 M700 262 L846 344 M516 262 L370 344",
    canopy: "M594 110 L608 70 L622 110 L618 176 L598 176 Z",
    exhaust: "M584 452 Q608 468 632 452",
  },
  next: {
    href: "#/jf-17",
    label: "PAC JF-17 Thunder",
  },

  designHeading: "A light, agile canard delta.",
  designIntro:
    "The J-10 pairs a delta wing with canards ahead of it, a layout chosen for manoeuvrability and a compact single-engine airframe. The C version updates the sensors, weapons and engine.",
  designFeatures: [
    {
      id: "01",
      icon: Crosshair,
      kicker: "LAYOUT",
      title: "Canard delta wing",
      description:
        "A delta wing with canards near the cockpit gives the J-10 strong manoeuvrability. Chengdu attributes the double canard layout to its earlier work on the cancelled J-9.",
      metric: "CONFIGURATION",
      value: "CANARD DELTA",
    },
    {
      id: "02",
      icon: Radar,
      kicker: "SENSORS",
      title: "AESA radar",
      description:
        "The J-10C carries an indigenous active electronically scanned array fire-control radar, a step up from the pulse-Doppler radar of the early J-10A.",
      metric: "RADAR",
      value: "AESA",
    },
    {
      id: "03",
      icon: Gauge,
      kicker: "PROPULSION",
      title: "WS-10B engine",
      description:
        "The J-10C is powered by the Chinese Shenyang WS-10B turbofan. Earlier J-10 versions used the Russian Salyut AL-31FN as a substitute while the WS-10 was developed.",
      metric: "ENGINE",
      value: "WS-10B",
    },
    {
      id: "04",
      icon: Zap,
      kicker: "WEAPONS",
      title: "New missiles",
      description:
        "The C version carries the PL-10 short-range missile with an imaging infrared seeker and the PL-15 long-range air-to-air missile, alongside precision-guided munitions.",
      metric: "MISSILES",
      value: "PL-10 · PL-15",
    },
  ],

  specHeading: "The published profile.",
  specIntro:
    "The figures below come from the published specification table for the J-10C. Some performance values are commonly cited estimates rather than official figures.",
  specNotice:
    "Dimensions and weights are from the published J-10C specification table. Performance figures such as service ceiling are estimates and are marked accordingly.",
  specifications: [
    {
      group: "IDENTITY",
      label: "PRIMARY ROLE",
      value: "MULTIROLE",
      unit: "FIGHTER",
      detail:
        "A medium-weight multirole fighter used for air defence and strike, and described as a 4.5 generation aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "MANUFACTURER",
      value: "CHENGDU",
      unit: "CAC · CHINA",
      detail:
        "Designed by the Chengdu Aircraft Design Institute and built by Chengdu Aircraft Corporation.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "ORIGIN",
      value: "J-10 FAMILY",
      unit: "J-10B UPGRADE",
      detail:
        "An upgraded version of the J-10B, itself developed from the original J-10A.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "CREW",
      value: "1",
      unit: "PILOT",
      detail: "A single-seat cockpit with three multi-function displays and a holographic head-up display.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "POWERPLANT",
      value: "1 × TURBOFAN",
      unit: "WS-10B",
      detail:
        "A single Shenyang WS-10B afterburning turbofan. Earlier J-10 versions used the Russian AL-31FN.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ENGINE THRUST",
      value: "≈ 144",
      unit: "KILONEWTONS",
      imperial: {
        value: "≈ 32,372",
        unit: "POUNDS",
      },
      detail:
        "With afterburner the WS-10B gives between about 135 and 144 kN. The figure shown is the upper end of the published range.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ARMAMENT",
      value: "23 MM CANNON",
      unit: "11 HARDPOINTS",
      detail:
        "A Gryazev-Shipunov GSh-23 twin-barrel cannon under the port side of the intake, and eleven hardpoints for up to 5,600 kg of stores.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "LENGTH",
      value: "≈ 16.9",
      unit: "METRES",
      imperial: {
        value: "≈ 55.4",
        unit: "FEET",
      },
      detail: "From the published J-10C specification table.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "WINGSPAN",
      value: "≈ 9.8",
      unit: "METRES",
      imperial: {
        value: "≈ 32.2",
        unit: "FEET",
      },
      detail: "From the published J-10C specification table.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "MAX TAKEOFF WEIGHT",
      value: "≈ 19,277",
      unit: "KILOGRAMS",
      imperial: {
        value: "≈ 42,500",
        unit: "POUNDS",
      },
      detail:
        "An estimate. The published gross weight is 14,000 kg; the maximum takeoff weight is not given in the source.",
      confidence: "ESTIMATE",
    },
    {
      group: "PERFORMANCE",
      label: "MAXIMUM SPEED",
      value: "≈ MACH 1.8",
      unit: "AT ALTITUDE",
      detail: "From the published J-10C specification table.",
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
      detail:
        "An estimate. No service ceiling is given in the source; the figure is inferred from the published rate of climb.",
      confidence: "ESTIMATE",
    },
    {
      group: "PERFORMANCE",
      label: "COMBAT RADIUS",
      value: "≈ 1,240",
      unit: "KILOMETRES",
      imperial: {
        value: "≈ 770",
        unit: "MILES",
      },
      detail:
        "From the published combat range figure. Real radius depends on mission, loadout and refuelling.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "FIRST FLIGHT",
      value: "DEC 2013",
      unit: "CHENGDU, CHINA",
      detail: "The J-10C made its first flight in December 2013.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "SERVICE ENTRY",
      value: "APR 2018",
      unit: "PLA AIR FORCE",
      detail: "The J-10C entered combat service in April 2018.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "PRODUCTION",
      value: "2015",
      unit: "SERIAL PRODUCTION",
      detail: "Serial production of the J-10C began in 2015.",
      confidence: "CONFIRMED",
    },
  ],

  historyHeading: "From a 1981 proposal to a combat debut.",
  historyIntro:
    "The programme in nine dates, from the first proposal for a Chinese third-generation fighter to the J-10C's combat debut over South Asia.",
  milestones: [
    {
      date: "1981",
      title: "The proposal",
      detail:
        "PLAAF Commander Zhang Tingfa submits a proposal to Deng Xiaoping for a third-generation fighter, and the Central Military Commission accepts it later that year.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "FEB 1984",
      title: "Chengdu's design chosen",
      detail:
        "Chengdu's canard delta proposal, based on its cancelled J-9, is selected over designs from Shenyang and Hongdu. Song Wencong becomes chief designer.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "1986",
      title: "Programme approved",
      detail:
        "The State Council and the Central Military Commission approve the programme, code-named \"No. 10 Project\".",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "23 MAR 1998",
      title: "First flight",
      detail:
        "Test pilot Lei Qiang flies the first J-10, assembled in June 1997.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "2003",
      title: "Training units receive the J-10",
      detail:
        "PLA training units receive the J-10 ahead of schedule, and weapons tests follow in the autumn.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "JAN 2007",
      title: "Officially unveiled",
      detail:
        "The Chinese government unveils the J-10 when photographs are published by the Xinhua News Agency.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "DEC 2013",
      title: "J-10C first flight",
      detail:
        "The upgraded J-10C makes its first flight. Serial production begins in 2015.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "APR 2018",
      title: "Combat service",
      detail:
        "The J-10C enters combat service with the PLA Air Force.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
    {
      date: "MAR 2022",
      title: "Pakistan inducts the J-10CE",
      detail:
        "The first six J-10CE fighters for Pakistan land at PAF Base Minhas on 4 March 2022 and are inducted into No. 15 Squadron on 11 March 2022.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      },
    },
  ],

  variantsHeading: "J-10C and J-10CE.",
  variantsIntro:
    "The J-10C is a single-seat version of the J-10 family. An export version, the J-10CE, is in service with Pakistan.",
  variants: [
    {
      code: "J-10C",
      name: "Multirole fighter",
      seats: "1",
      status: "IN SERVICE",
      photo: photos.j10_a,
      caption: "A J-10C at the 2025 PLAAF air base open day",
      summary:
        "The standard single-seat version, with an indigenous AESA fire-control radar, the WS-10B engine and PL-10 and PL-15 missiles.",
      points: [
        "Single-seat multirole",
        "Indigenous AESA radar",
        "WS-10B engine",
      ],
    },
    {
      code: "J-10CE",
      name: "Export version",
      seats: "1",
      status: "IN SERVICE",
      caption: "No freely licensed photograph is available",
      summary:
        "The export version of the J-10C, ordered by Pakistan and in service with the Pakistan Air Force from 2022.",
      points: [
        "Export designation",
        "Pakistan Air Force",
        "In service from 2022",
      ],
    },
  ],

  compareIntro:
    "Published dimensions and dates for the J-10C alongside the other aircraft. Its figures come from the published specification table, with some performance values estimated.",
  glossary: [
    {
      term: "Canard delta",
      definition:
        "A wing layout with a large delta wing and small foreplanes, or canards, ahead of it. It is used on the J-10 for manoeuvrability.",
    },
    {
      term: "AESA radar",
      definition:
        "Active electronically scanned array. A radar whose beam is steered electronically rather than by moving a dish.",
    },
    {
      term: "WS-10",
      definition:
        "A Chinese afterburning turbofan built by Shenyang. The WS-10B version powers the J-10C.",
    },
    {
      term: "PL-15",
      definition:
        "A Chinese long-range beyond-visual-range air-to-air missile carried by the J-10C.",
    },
    {
      term: "J-10CE",
      definition:
        "The export version of the J-10C, ordered by Pakistan and in service with the Pakistan Air Force.",
    },
  ],
  sources: [
    {
      label: "Wikipedia — Chengdu J-10",
      href: "https://en.wikipedia.org/wiki/Chengdu_J-10",
      note: "General reference and citations",
    },
    {
      label: "Wikimedia Commons — J-10 media",
      href: "https://commons.wikimedia.org/wiki/Category:Chengdu_J-10",
      note: "Freely licensed photographs",
    },
  ],
  referenceNote:
    "Dimensions and weights are from the published J-10C specification table. Performance figures such as service ceiling are estimates and are marked accordingly.",
};

export default j10;
