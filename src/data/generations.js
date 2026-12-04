// Text for the generations page. The Spanish lives in
// src/locales/es/generations.js. Generations are an informal classification:
// the explanations below follow the Wikipedia section on fighter generations.

export const generations = {
  eyebrow: "GENERATIONS",
  title: ["Fighter", "generations"],
  intro:
    "Jet fighters are often sorted into generations, from the first subsonic jets to the aircraft now in development. This page explains each one and places the aircraft in the hangar on that scale.",
  notice:
    "Generations are an informal classification used by the aviation community, not an official standard. Definitions and dates vary between authors, and the timeframes are only indicative.",
  sections: [
    {
      id: "1",
      label: "FIRST GENERATION",
      era: "1940s–1950s",
      heading: "The first jets",
      summary:
        "The first generation covers the early subsonic jet fighters of the late war and the early post-war years. They looked much like the piston fighters they replaced, and many had unswept wings. Guns and cannon were still the main armament.",
      traits: [
        "Subsonic turbojet power",
        "Unswept wings on many types",
        "Guns and cannon as main armament",
        "Ejection seats and air brakes become common",
      ],
      examples: "Me 262, Gloster Meteor, He 162, MiG-15, F-86 Sabre",
    },
    {
      id: "2",
      label: "SECOND GENERATION",
      era: "1950s–1960s",
      heading: "Supersonic and missile-armed",
      summary:
        "The second generation was shaped by lessons from Korea and by planning for a nuclear war. Afterburning engines made supersonic flight in level flight a normal capability. Small radars and early air-to-air missiles began to supplement the gun.",
      traits: [
        "Supersonic speed in level flight",
        "Swept, delta and area-ruled designs",
        "Onboard radar and early air-to-air missiles",
        "Specialised interceptors and fighter-bombers",
      ],
      examples:
        "English Electric Lightning, MiG-21F, F-105 Thunderchief, Su-7B",
    },
    {
      id: "3",
      label: "THIRD GENERATION",
      era: "1960s–1970s",
      heading: "Manoeuvre and precision attack",
      summary:
        "The third generation renewed the focus on manoeuvrability and on ground attack. Combat over Vietnam showed that dogfights still happened, despite the missile. Analogue avionics began to replace older cockpit instruments, and precision-guided weapons arrived.",
      traits: [
        "Renewed emphasis on manoeuvrability",
        "Analog avionics and better radars",
        "Laser-guided bombs and targeting pods",
        "Vertical takeoff tried, with thrust vectoring proven on the Harrier",
      ],
      examples: "F-4 Phantom, F-111, A-6 Intruder, A-7 Corsair II",
    },
    {
      id: "4",
      label: "FOURTH GENERATION",
      era: "1970s–2000s",
      heading: "Multirole and fly-by-wire",
      summary:
        "Fourth-generation fighters were designed as multirole aircraft from the start, with increasingly integrated avionics and weapons. Energy–manoeuvrability theory shaped agile designs, and fly-by-wire flight controls made relaxed static stability possible.",
      traits: [
        "Multirole designs from the start",
        "Fly-by-wire flight controls",
        "Pulse-Doppler radar, HUD and HOTAS",
        "Composite materials and easier maintenance",
      ],
      examples: "F-15 Eagle, F-16 Fighting Falcon, F/A-18 Hornet, Su-27, MiG-29",
    },
    {
      id: "4.5",
      label: "4.5 GENERATION",
      era: "1990s–2000s",
      heading: "The half step",
      summary:
        "Generation 4.5 covers fourth-generation designs, or redesigns, with much improved electronics and materials. They sit between the fourth and fifth generations and carry some fifth-generation technology. Most are multirole aircraft built for a network-centric battlefield.",
      traits: [
        "Advanced digital avionics and materials",
        "Modest radar signature reduction",
        "AESA radars and beyond-visual-range missiles",
        "Thrust vectoring and some supercruise",
      ],
      examples:
        "Eurofighter Typhoon, Dassault Rafale, Saab JAS 39 Gripen, F/A-18E/F Super Hornet, F-15E Strike Eagle",
    },
    {
      id: "5",
      label: "FIFTH GENERATION",
      era: "2000s–2020s",
      heading: "Stealth and sensor fusion",
      summary:
        "Fifth-generation fighters were designed from the start for a network-centric battlefield, with very low signatures across several spectra. Weapons are carried in internal bays to keep the signature low. Sensors and datalinks are fused to give the pilot a single picture.",
      traits: [
        "Very low, all-aspect radar signature",
        "Internal weapon bays",
        "AESA radar and fused sensor data",
        "Supercruise on some types",
      ],
      examples: "F-22 Raptor, F-35 Lightning II, Chengdu J-20, Sukhoi Su-57",
    },
    {
      id: "6",
      label: "SIXTH GENERATION",
      era: "2020s–present",
      heading: "In development",
      summary:
        "Sixth-generation aircraft are still being developed, and several countries are working on programmes. China has flown prototypes, and the United States has selected a design for its air-dominance programme. No sixth-generation fighter is in service yet.",
      traits: [
        "Development programmes, not service types",
        "Development programmes and planned replacements",
        "Multi-national projects in Europe and Asia",
        "Details largely undisclosed",
      ],
      examples: "Chengdu J-36, Shenyang J-50, Boeing F-47",
    },
  ],
  sourcesHeading: "Sources",
  sources: [
    {
      label: "Wikipedia — Fighter aircraft: generations",
      href: "https://en.wikipedia.org/wiki/Fighter_aircraft#Jet_generations",
    },
  ],
};
