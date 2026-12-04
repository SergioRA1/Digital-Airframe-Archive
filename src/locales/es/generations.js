// Texto en español para src/data/generations.js, superpuesto al inglés con
// localise(). Misma forma que la exportación inglesa, solo texto.

export default {
  generations: {
    eyebrow: "GENERACIONES",
    title: ["Generaciones", "de cazas"],
    intro:
      "Los cazas a reacción suelen clasificarse por generaciones, desde los primeros reactores subsónicos hasta los aviones que hoy están en desarrollo. Esta página explica cada una y sitúa en esa escala los aviones del hangar.",
    notice:
      "Las generaciones son una clasificación informal usada por la comunidad aeronáutica, no un estándar oficial. Las definiciones y las fechas varían según el autor, y los periodos son solo orientativos.",
    sections: [
      {
        label: "PRIMERA GENERACIÓN",
        era: "Años 40–50",
        heading: "Los primeros reactores",
        summary:
          "La primera generación abarca los primeros cazas a reacción subsónicos, de finales de la guerra y de la posguerra inmediata. Se parecían mucho a los cazas de motor de pistón a los que sustituyeron, y muchos tenían alas sin flecha. Los cañones seguían siendo el armamento principal.",
        traits: [
          "Propulsión por turborreactor subsónica",
          "Alas sin flecha en muchos modelos",
          "Cañones como armamento principal",
          "Se generalizan el asiento eyector y los frenos aerodinámicos",
        ],
        examples: "Me 262, Gloster Meteor, He 162, MiG-15, F-86 Sabre",
      },
      {
        label: "SEGUNDA GENERACIÓN",
        era: "Años 50–60",
        heading: "Supersónicos y armados con misiles",
        summary:
          "La segunda generación estuvo marcada por las lecciones de Corea y por la planificación de una guerra nuclear. Los motores con postcombustión hicieron normal el vuelo supersónico en vuelo nivelado. Los radares pequeños y los primeros misiles aire-aire empezaron a complementar el cañón.",
        traits: [
          "Velocidad supersónica en vuelo nivelado",
          "Diseños en flecha, en delta y con regla de área",
          "Radar a bordo y primeros misiles aire-aire",
          "Interceptores y cazabombarderos especializados",
        ],
        examples:
          "English Electric Lightning, MiG-21F, F-105 Thunderchief, Su-7B",
      },
      {
        label: "TERCERA GENERACIÓN",
        era: "Años 60–70",
        heading: "Maniobra y ataque de precisión",
        summary:
          "La tercera generación renovó el interés por la maniobrabilidad y por el ataque al suelo. El combate sobre Vietnam demostró que los duelos aéreos seguían ocurriendo, a pesar de los misiles. La aviónica analógica empezó a sustituir a los instrumentos antiguos de cabina y llegaron las armas guiadas de precisión.",
        traits: [
          "Nuevo énfasis en la maniobrabilidad",
          "Aviónica analógica y mejores radares",
          "Bombas guiadas por láser y pods de puntería",
          "Se prueba el despegue vertical, con las toberas orientables probadas con éxito en el Harrier",
        ],
        examples: "F-4 Phantom, F-111, A-6 Intruder, A-7 Corsair II",
      },
      {
        label: "CUARTA GENERACIÓN",
        era: "Años 70–2000",
        heading: "Polivalencia y mandos eléctricos",
        summary:
          "Los cazas de cuarta generación se diseñaron como aviones polivalentes desde el principio, con aviónica y armas cada vez más integradas. La teoría de energía y maniobrabilidad dio forma a diseños ágiles, y los mandos de vuelo eléctricos hicieron posible la estabilidad estática relajada.",
        traits: [
          "Diseños polivalentes desde el origen",
          "Mandos de vuelo eléctricos (fly-by-wire)",
          "Radar Doppler de impulsos, HUD y HOTAS",
          "Materiales compuestos y mantenimiento más sencillo",
        ],
        examples: "F-15 Eagle, F-16 Fighting Falcon, F/A-18 Hornet, Su-27, MiG-29",
      },
      {
        label: "GENERACIÓN 4,5",
        era: "Años 90–2000",
        heading: "El paso intermedio",
        summary:
          "La generación 4,5 abarca diseños o rediseños de cuarta generación con electrónica y materiales muy mejorados. Se sitúan entre la cuarta y la quinta generación y llevan parte de la tecnología de la quinta. La mayoría son aviones polivalentes pensados para un campo de batalla en red.",
        traits: [
          "Aviónica digital y materiales avanzados",
          "Reducción moderada de la firma radar",
          "Radares AESA y misiles de alcance visual",
          "Toberas orientables y algo de supercrucero",
        ],
        examples:
          "Eurofighter Typhoon, Dassault Rafale, Saab JAS 39 Gripen, F/A-18E/F Super Hornet, F-15E Strike Eagle",
      },
      {
        label: "QUINTA GENERACIÓN",
        era: "Años 2000–2020",
        heading: "Sigilo y fusión de sensores",
        summary:
          "Los cazas de quinta generación se diseñaron desde el principio para un campo de batalla en red, con firmas muy bajas en varios espectros. Las armas van en bodegas internas para mantener baja la firma. Los sensores y los enlaces de datos se fusionan para dar al piloto una sola imagen.",
        traits: [
          "Firma radar muy baja en todos los ángulos",
          "Bodegas internas de armas",
          "Radar AESA y datos de sensores fusionados",
          "Supercrucero en algunos modelos",
        ],
        examples: "F-22 Raptor, F-35 Lightning II, Chengdu J-20, Sukhoi Su-57",
      },
      {
        label: "SEXTA GENERACIÓN",
        era: "Años 2020–presente",
        heading: "En desarrollo",
        summary:
          "Los aviones de sexta generación aún están en desarrollo y varios países trabajan en programas. China ha volado prototipos y Estados Unidos ha elegido un diseño para su programa de dominio aéreo. Todavía no hay ningún caza de sexta generación en servicio.",
        traits: [
          "Programas de desarrollo, no modelos en servicio",
          "Programas de desarrollo y relevos previstos",
          "Proyectos multinacionales en Europa y Asia",
          "Detalles en gran parte sin desvelar",
        ],
        examples: "Chengdu J-36, Shenyang J-50, Boeing F-47",
      },
    ],
    sourcesHeading: "Fuentes",
    sources: [
      {
        label: "Wikipedia — Fighter aircraft: generations",
      },
    ],
  },
};
