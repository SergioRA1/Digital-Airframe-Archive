import { Crosshair, Gauge, Radar, Zap } from "lucide-react";

import { aircraft } from "../aircraft.js";
import { photos } from "../photos.js";

const silhouette = aircraft.find((entry) => entry.slug === "jf-17").silhouette;

const jf17 = {
  slug: "jf-17",
  badge: "JF",
  footerLabel: "AIRFRAME / JF-17",
  eyebrow: "PAC JF-17 Thunder",
  title: ["JF-17"],
  model: "018",
  tagline:
    "A single-engine lightweight multirole fighter developed jointly by Pakistan and China, and the backbone of the Pakistan Air Force.",
  heroStats: [
    ["4", "Generation"],
    ["01", "Engine"],
    ["2003", "First flight"],
  ],
  silhouette,
  detail: {
    spine: "M608 60 L608 462 M700 262 L846 344 M516 262 L370 344",
    canopy: "M594 110 L608 70 L622 110 L618 176 L598 176 Z",
    exhaust: "M590 452 Q608 468 626 452",
  },
  next: {
    href: "#/mig-29",
    label: "Mikoyan MiG-29",
  },

  designHeading: "A small fighter built to a budget.",
  designIntro:
    "The JF-17 is a lightweight, single-engine aircraft designed to be affordable and easy to sustain. It replaces several older types in Pakistani service and is offered for export.",
  designFeatures: [
    {
      id: "01",
      icon: Crosshair,
      kicker: "PAYLOAD",
      title: "Seven hardpoints",
      description:
        "The aircraft carries air-to-air, air-to-surface and anti-ship weapons, guided and unguided bombs, and a twin-barrel cannon, on up to seven hardpoints.",
      metric: "HARDPOINTS",
      value: "7",
    },
    {
      id: "02",
      icon: Radar,
      kicker: "SENSORS",
      title: "AESA radar on Block 3",
      description:
        "The Block 3 version introduces an active electronically scanned array radar, a helmet-mounted display and sight, and an infrared search and track system.",
      metric: "RADAR",
      value: "AESA, BLOCK 3",
    },
    {
      id: "03",
      icon: Gauge,
      kicker: "ENGINE",
      title: "Single RD-93 turbofan",
      description:
        "A single Russian Klimov RD-93 afterburning turbofan powers the first two blocks. The Block 3 uses the more powerful RD-93MA.",
      metric: "POWERPLANT",
      value: "1 × TURBOFAN",
    },
    {
      id: "04",
      icon: Zap,
      kicker: "INDUSTRY",
      title: "Split production",
      description:
        "Fifty-eight per cent of the airframe is produced in Pakistan and forty-two per cent in China, with final assembly and serial production in Pakistan.",
      metric: "AIRFRAME SHARE",
      value: "58% PAKISTAN",
    },
  ],

  specHeading: "The published profile.",
  specIntro:
    "The figures below follow the manufacturer's marketing data for the JF-17 Block 3, as cited in the reference article.",
  specNotice:
    "Specifications are for the JF-17 Block 3. Earlier blocks differ in engine, radar and weight.",
  specifications: [
    {
      group: "IDENTITY",
      label: "PRIMARY ROLE",
      value: "MULTIROLE",
      unit: "LIGHTWEIGHT FIGHTER",
      detail:
        "Used for interception, ground attack, anti-ship and aerial reconnaissance.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "MANUFACTURER",
      value: "PAC / CAC",
      unit: "PAKISTAN · CHINA",
      detail:
        "Developed jointly by the Pakistan Aeronautical Complex and the Chengdu Aircraft Corporation.",
      confidence: "CONFIRMED",
    },
    {
      group: "IDENTITY",
      label: "ORIGIN",
      value: "JOINT PROGRAMME",
      unit: "PAKISTAN + CHINA",
      detail:
        "A Sino-Pakistani programme. The Chinese designation is FC-1 Xiaolong.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "CREW",
      value: "1",
      unit: "SINGLE SEAT",
      detail: "The JF-17B is a two-seat trainer and combat variant.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "POWERPLANT",
      value: "1 × TURBOFAN",
      unit: "RD-93MA",
      detail:
        "A single Klimov RD-93MA afterburning turbofan with full authority digital engine control. Earlier blocks used the RD-93.",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ENGINE THRUST",
      value: "≈ 91.2",
      unit: "KILONEWTONS",
      imperial: {
        value: "≈ 20,500",
        unit: "POUNDS",
      },
      detail:
        "With afterburner. The earlier RD-93 gave about 84.4 kN (18,974 lbf).",
      confidence: "CONFIRMED",
    },
    {
      group: "CONFIGURATION",
      label: "ARMAMENT",
      value: "23 MM CANNON",
      unit: "7 HARDPOINTS",
      detail:
        "One GSh-23 twin-barrel cannon and up to seven hardpoints for missiles, bombs and pods.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "LENGTH",
      value: "≈ 14.33",
      unit: "METRES",
      imperial: {
        value: "≈ 47.0",
        unit: "FEET",
      },
      detail: "Overall length of the single-seat aircraft.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "WINGSPAN",
      value: "≈ 9.44",
      unit: "METRES",
      imperial: {
        value: "≈ 31.0",
        unit: "FEET",
      },
      detail: "Wing area is about 24.43 square metres.",
      confidence: "CONFIRMED",
    },
    {
      group: "DIMENSIONS",
      label: "MAX TAKEOFF WEIGHT",
      value: "≈ 13,500",
      unit: "KILOGRAMS",
      imperial: {
        value: "≈ 29,762",
        unit: "POUNDS",
      },
      detail: "Maximum takeoff weight for the Block 3.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "MAXIMUM SPEED",
      value: "MACH 1.8",
      unit: "AT ALTITUDE",
      detail: "About 1,910 km/h.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "SERVICE CEILING",
      value: "≈ 16,916",
      unit: "METRES",
      imperial: {
        value: "≈ 55,500",
        unit: "FEET",
      },
      detail: "Maximum operating altitude.",
      confidence: "CONFIRMED",
    },
    {
      group: "PERFORMANCE",
      label: "COMBAT RADIUS",
      value: "≈ 900",
      unit: "KILOMETRES",
      imperial: {
        value: "≈ 560",
        unit: "MILES",
      },
      detail:
        "Combat range on internal fuel. With drop tanks the figure rises to about 1,741 km.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "FIRST FLIGHT",
      value: "AUG 2003",
      unit: "CHENGDU, CHINA",
      detail: "Maiden flight of the first prototype, PT-01.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "SERVICE ENTRY",
      value: "2007",
      unit: "PAKISTAN AIR FORCE",
      detail: "Inducted into the Pakistan Air Force in 2007.",
      confidence: "CONFIRMED",
    },
    {
      group: "PROGRAMME",
      label: "BLOCK 3 PRODUCTION",
      value: "DEC 2020",
      unit: "PAC KAMRA",
      detail:
        "Serial production of the Block 3 began at PAC Kamra on 30 December 2020.",
      confidence: "CONFIRMED",
    },
  ],

  historyHeading: "From Super 7 to workhorse.",
  historyIntro:
    "The programme in nine dates, from an early upgrade study to a combat-tested multirole fighter in several air forces.",
  milestones: [
    {
      date: "1988",
      title: "Super 7 study",
      detail:
        "China and Grumman carry out a nine-month preliminary design study of the Super 7, an upgrade of the Chengdu F-7.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "1991",
      title: "FC-1 project launched",
      detail:
        "After Grumman leaves the Super 7 project, the Fighter China-1 (FC-1) project is launched in its place.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "JUN 1999",
      title: "Development contract signed",
      detail:
        "The contract to jointly develop and produce the Chengdu FC-1/Super 7 is signed.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "31 MAY 2003",
      title: "Prototype rolled out",
      detail:
        "The first prototype, PT-01, is rolled out and transferred to the Chengdu Flight Test Centre.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "AUG 2003",
      title: "First flight",
      detail:
        "The maiden flight is made in late August 2003, with an official maiden flight in early September.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "2 MAR 2007",
      title: "First aircraft reach Pakistan",
      detail:
        "The first consignment of two small-batch-production aircraft arrives in Pakistan. They fly there for the first time on 10 March 2007.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "18 FEB 2010",
      title: "First squadron inducted",
      detail:
        "No. 26 Black Spiders is officially inducted into the PAF with an initial strength of 14 aircraft.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "27 APR 2017",
      title: "Two-seat JF-17B flies",
      detail:
        "The dual-seat JF-17B makes its first flight in Chengdu, China.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
    {
      date: "15 DEC 2019",
      title: "Block 3 first flight",
      detail:
        "The advanced single-seat Block 3 makes its first flight in Chengdu, China.",
      confidence: "CONFIRMED",
      source: {
        name: "Wikipedia",
        href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      },
    },
  ],

  variantsHeading: "Blocks 1 to 3 and the two-seater.",
  variantsIntro:
    "The JF-17 has been built in successive blocks, each adding capability, plus a two-seat version for training and combat.",
  variants: [
    {
      code: "JF-17",
      name: "Single-seat multirole",
      seats: "1",
      status: "IN SERVICE",
      photo: photos.jf17_a,
      caption: "A Pakistan Air Force JF-17, 2017",
      summary:
        "The standard single-seat aircraft, built in Blocks 1, 2 and 3. The Block 3 adds an AESA radar, a helmet-mounted display and sight, and an infrared search and track system.",
      points: [
        "Single-seat multirole",
        "Blocks 1, 2 and 3",
        "AESA radar on Block 3",
      ],
    },
    {
      code: "JF-17B",
      name: "Two-seat trainer",
      seats: "2",
      status: "IN SERVICE",
      caption: "No freely licensed photograph is available",
      summary:
        "A dual-seat version used for conversion training, lead-in fighter training, ground attack and reconnaissance. It has a larger dorsal spine and a more swept-back tail.",
      points: [
        "Two-seat cockpit",
        "Conversion and lead-in training",
        "Fuel in the vertical stabiliser",
      ],
    },
  ],

  compareIntro:
    "Published dimensions and dates for the JF-17 alongside the other aircraft. Figures follow the manufacturer's Block 3 data.",
  glossary: [
    {
      term: "Block",
      definition:
        "A production batch with a defined standard of equipment. Later blocks of the JF-17 add radar, engine and cockpit improvements.",
    },
    {
      term: "FC-1 Xiaolong",
      definition:
        "The Chinese designation for the same aircraft. FC-1 stands for Fighter China-1.",
    },
    {
      term: "DSI",
      definition:
        "Diverterless supersonic inlet. An intake design that diverts the boundary layer without moving ramps, used on the JF-17.",
    },
    {
      term: "AESA radar",
      definition:
        "Active electronically scanned array. A radar whose beam is steered electronically rather than by moving a dish.",
    },
    {
      term: "RD-93",
      definition:
        "A Russian afterburning turbofan derived from the RD-33 used on the MiG-29. It powers the first two blocks of the JF-17.",
    },
  ],
  sources: [
    {
      label: "Wikipedia — CAC/PAC JF-17 Thunder",
      href: "https://en.wikipedia.org/wiki/CAC/PAC_JF-17_Thunder",
      note: "General reference and citations",
    },
    {
      label: "Wikimedia Commons — JF-17 media",
      href: "https://commons.wikimedia.org/wiki/Category:CAC/PAC_JF-17_Thunder",
      note: "Freely licensed photographs",
    },
  ],
  referenceNote:
    "Specifications follow the manufacturer's marketing data for the JF-17 Block 3. Earlier blocks differ in engine, radar and weight.",
};

export default jf17;
