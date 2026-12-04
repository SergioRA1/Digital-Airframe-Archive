// Texto en español para src/pages/mig29.js, superpuesto al inglés con localise().
// Misma forma que el módulo inglés, solo texto.

export default {
  eyebrow: "Mikoyan MiG-29",
  tagline:
    "Un caza soviético bimotor de superioridad aérea de los años setenta, concebido para contrarrestar al F-15 y al F-16 y exportado a más de treinta países.",
  heroStats: [
    ["4", "Generación"],
    ["02", "Motores"],
    ["1977", "Primer vuelo"],
  ],
  next: {
    label: "Dassault Mirage 2000",
  },

  designHeading: "Un caza ligero y ágil de defensa puntual.",
  designIntro:
    "El MiG-29 se diseñó como contrapartida ligera del Su-27, de mayor tamaño. Combina un ala en flecha integrada con dos motores muy separados y destaca por su agilidad a baja velocidad.",
  designFeatures: [
    {
      kicker: "AGILIDAD",
      title: "Maniobra a alto ángulo de ataque",
      description:
        "Los mandos hidráulicos, las slats automáticas y un piloto automático de tres ejes ofrecen un excelente rendimiento en viraje instantáneo y sostenido y una resistencia general a la pérdida.",
      metric: "LÍMITE DE G",
      value: "+9 G",
    },
    {
      kicker: "SENSORES",
      title: "Radar e IRST",
      description:
        "El avión básico lleva el radar N019 Sapfir de búsqueda hacia abajo y un sistema de puntería óptico-electrónico con visor montado en el casco.",
      metric: "RADAR",
      value: "N019 SAPFIR",
    },
    {
      kicker: "PISTAS RUDIMENTARIAS",
      title: "Tomas de aire protegidas",
      description:
        "Las tomas principales pueden cerrarse por completo para el despegue y el aterrizaje, con el aire aspirado por rejillas en las extensiones de borde de ataque para evitar los residuos del suelo.",
      metric: "TOMAS",
      value: "RAMPA VARIABLE",
    },
    {
      kicker: "ARMAMENTO",
      title: "Cañón y misiles",
      description:
        "Un único cañón de 30 mm va en la raíz del ala izquierda, con pilones para misiles de medio alcance R-27 y de combate cercano R-73 y, en los modelos posteriores, armas aire-tierra.",
      metric: "PUNTOS DE ANCLAJE",
      value: "7",
    },
  ],

  specHeading: "El perfil publicado.",
  specIntro:
    "Las cifras siguientes son los datos publicados del MiG-29 básico. Las variantes posteriores difieren en motores, capacidad de combustible y aviónica.",
  specNotice:
    "Las cifras corresponden al MiG-29 básico según lo publicado. Las variantes individuales y los modelos de exportación difieren.",
  specifications: [
    {
      label: "MISIÓN PRINCIPAL",
      value: "SUPERIORIDAD AÉREA",
      unit: "POLIVALENTE EN MODELOS POSTERIORES",
      detail:
        "Diseñado como caza de superioridad aérea; muchos aviones se han adaptado después para uso polivalente.",
    },
    {
      label: "FABRICANTE",
      value: "MIKOYAN",
      unit: "UNIÓN SOVIÉTICA · RUSIA",
      detail: "Diseñado por la oficina de diseño Mikoyan.",
    },
    {
      label: "ORIGEN",
      value: "UNIÓN SOVIÉTICA",
      unit: "PROGRAMA LPFI",
      detail:
        "Desarrollado dentro del programa de caza táctico ligero avanzado, junto al Su-27, de mayor peso.",
    },
    {
      label: "TRIPULACIÓN",
      value: "1",
      unit: "PILOTO",
      detail: "El entrenador MiG-29UB lleva dos tripulantes.",
    },
    {
      label: "PLANTA MOTRIZ",
      value: "2 × TURBOFÁN",
      unit: "KLIMOV RD-33",
      detail: "Dos turbofanes con postcombustión RD-33 muy separados.",
    },
    {
      label: "EMPUJE POR MOTOR",
      value: "≈ 81,6",
      unit: "KILONEWTONS",
      imperial: {
        value: "≈ 18.340",
        unit: "LIBRAS",
      },
      detail:
        "Por motor con postcombustión. El empuje en seco es de unos 49,4 kN.",
    },
    {
      label: "ARMAMENTO",
      value: "CAÑÓN DE 30 MM",
      unit: "7 PUNTOS DE ANCLAJE",
      detail:
        "Un cañón GSh-30-1 en la raíz del ala izquierda, más seis estaciones subalares y una en el fuselaje para hasta 4.000 kg de carga.",
    },
    {
      label: "LONGITUD",
      value: "≈ 17,32",
      unit: "METROS",
      imperial: {
        value: "≈ 56,8",
        unit: "PIES",
      },
      detail: "Longitud total del avión básico.",
    },
    {
      label: "ENVERGADURA",
      value: "≈ 11,36",
      unit: "METROS",
      imperial: {
        value: "≈ 37,3",
        unit: "PIES",
      },
      detail: "La superficie alar es de unos 38 metros cuadrados.",
    },
    {
      label: "PESO MÁXIMO AL DESPEGUE",
      value: "18.000",
      unit: "KILOGRAMOS",
      imperial: {
        value: "≈ 39.683",
        unit: "LIBRAS",
      },
      detail: "Peso máximo al despegue del avión básico.",
    },
    {
      label: "VELOCIDAD MÁXIMA",
      value: "MACH 2,3+",
      unit: "EN ALTITUD",
      detail: "Unos 2.450 km/h en altitud.",
    },
    {
      label: "TECHO DE SERVICIO",
      value: "≈ 18.000",
      unit: "METROS",
      imperial: {
        value: "≈ 59.000",
        unit: "PIES",
      },
      detail: "Techo de servicio publicado.",
    },
    {
      label: "RADIO DE COMBATE",
      value: "≈ 700–900",
      unit: "KILÓMETROS",
      imperial: {
        value: "≈ 435–560",
        unit: "MILLAS",
      },
      detail:
        "Con dos misiles R-27 y cuatro R-73 en altitud. El alcance de traslado con un depósito externo es de unos 2.100 km.",
    },
    {
      label: "PRIMER VUELO",
      value: "6 OCT 1977",
      unit: "UNIÓN SOVIÉTICA",
      detail: "Primer vuelo del MiG-29A.",
    },
    {
      label: "ENTRADA EN SERVICIO",
      value: "1983",
      unit: "FUERZAS AÉREAS SOVIÉTICAS",
      detail: "Entró en servicio en las Fuerzas Aéreas Soviéticas.",
    },
    {
      label: "OPERADORES",
      value: "30+",
      unit: "PAÍSES",
      detail:
        "Más de treinta países han operado el modelo, lo que lo convierte en un avión de exportación muy popular.",
    },
  ],

  historyHeading: "De respuesta de la Guerra Fría a exportación global.",
  historyIntro:
    "El programa en nueve fechas, desde el requisito soviético de un nuevo caza hasta una gran flota mundial y el combate en Ucrania.",
  milestones: [
    {
      title: "Se emite el requisito soviético",
      detail:
        "El Estado Mayor soviético emite un requisito para un caza de primera línea avanzado. El programa se divide después, y la parte ligera pasa a Mikoyan.",
    },
    {
      title: "Empieza el diseño detallado",
      detail:
        "Comienza el diseño detallado del producto 9 de Mikoyan, designado MiG-29A.",
    },
    {
      title: "Primer vuelo",
      detail:
        "El MiG-29A realiza su primer vuelo. Al mes siguiente, satélites de reconocimiento de EE. UU. detectan aviones de preserie.",
    },
    {
      title: "Entra en servicio",
      detail:
        "El MiG-29 entra en servicio en las Fuerzas Aéreas Soviéticas.",
    },
    {
      title: "Primera aparición en Occidente",
      detail:
        "La Unión Soviética muestra el MiG-29 en Finlandia, la primera aparición pública del avión en Occidente.",
    },
    {
      title: "Exhibición en Farnborough",
      detail:
        "Dos MiG-29 se exhiben en el salón aeronáutico de Farnborough, en Reino Unido.",
    },
    {
      title: "Accidente en el Salón de París",
      detail:
        "El avión realiza exhibiciones en vuelo en el Salón Aeronáutico de París, donde uno se ve implicado en un accidente sin víctimas mortales durante el primer fin de semana.",
    },
    {
      title: "Guerra de Kargil",
      detail:
        "MiG-29 de la Fuerza Aérea India se emplean intensamente durante la guerra de Kargil, escoltando a los Mirage 2000 que atacan objetivos con bombas guiadas por láser.",
    },
    {
      title: "Guerra en Ucrania",
      detail:
        "Durante la invasión rusa de Ucrania, los MiG-29 ucranianos se emplean como cazas de superioridad aérea y, según informes, se han integrado con el misil AGM-88 HARM.",
    },
  ],

  variantsHeading: "Fulcrum-A, Fulcrum-C y más allá.",
  variantsIntro:
    "El MiG-29 se ha construido en muchas versiones. Estas son las principales familias, desde el avión de producción original hasta los modelos navales y polivalentes.",
  variants: [
    {
      name: "Fulcrum-A",
      status: "EN SERVICIO",
      caption: "Un MiG-29 de propiedad privada en vuelo en EAA AirVenture Oshkosh, 2026",
      summary:
        "La versión de producción inicial para la Fuerza Aérea Soviética, con el radar N019 y un sistema de puntería óptico-electrónico. Las versiones de exportación se rebajaron.",
      points: [
        "Versión de producción inicial",
        "Radar N019 Sapfir",
        "Entró en servicio en 1983",
      ],
    },
    {
      name: "Fulcrum-C",
      status: "EN SERVICIO",
      caption: "No hay ninguna fotografía con licencia libre disponible",
      summary:
        "Una actualización con una joroba dorsal ampliada para más combustible y un perturbador integrado, que le valió el apodo de Fatback.",
      points: [
        "Joroba dorsal ampliada",
        "Perturbador integrado",
        "Más combustible interno",
      ],
    },
    {
      name: "Variante naval",
      status: "EN SERVICIO",
      caption: "No hay ninguna fotografía con licencia libre disponible",
      summary:
        "Una versión embarcada con alas plegables, gancho de apontaje y tren de aterrizaje reforzado, basada en el MiG-29M. Sirve en las armadas india y rusa.",
      points: [
        "Alas plegables",
        "Gancho de apontaje",
        "Operaciones desde portaaviones",
      ],
    },
  ],

  compareIntro:
    "Dimensiones y fechas publicadas del MiG-29 junto a los demás aviones. Las cifras corresponden al avión básico.",
  glossary: [
    {
      term: "Fulcrum",
      definition:
        "El nombre en clave de la OTAN para la familia MiG-29. Algunos pilotos soviéticos lo consideraban una descripción halagadora del propósito del avión.",
    },
    {
      term: "LPFI",
      definition:
        "Caza táctico ligero avanzado, el programa soviético que produjo el MiG-29 mientras el programa PFI, de mayor peso, produjo el Su-27.",
    },
    {
      term: "LERX",
      definition:
        "Extensión de raíz de borde de ataque. La sección alar delantera integrada que añade sustentación y aloja las rampas de las tomas de aire de los motores.",
    },
    {
      term: "IRST",
      definition:
        "Búsqueda y seguimiento por infrarrojos. Un sensor pasivo que detecta y sigue objetivos por su calor en lugar de por radar.",
    },
    {
      term: "HOTAS",
      definition:
        "Manos en el acelerador y la palanca. Mandos que permiten al piloto operar sistemas clave sin apartar las manos del acelerador y la palanca.",
    },
  ],
  sources: [
    {
      label: "Wikipedia — Mikoyan MiG-29",
      note: "Referencia general y citas",
    },
    {
      label: "Wikimedia Commons — archivos del MiG-29",
      note: "Fotografías con licencia libre",
    },
  ],
  referenceNote:
    "Las cifras de esta página son los datos publicados del MiG-29 básico. Las variantes individuales y los modelos de exportación difieren, y se marcan como tales.",
};
