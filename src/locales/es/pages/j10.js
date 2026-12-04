// Spanish text for src/pages/j10.js, laid over the English with localise().
// Same shape as the English module, text only.

export default {
  eyebrow: "Chengdu J-10C",
  tagline:
    "Un caza polivalente chino monomotor con configuración de ala delta con canards, la versión más avanzada de la familia J-10 y ya en servicio en varias fuerzas aéreas.",
  heroStats: [
    ["4.5", "Generación"],
    ["01", "Motor"],
    ["2013", "Primer vuelo"],
  ],
  next: {
    label: "PAC JF-17 Thunder",
  },

  designHeading: "Un ala delta con canards ligera y ágil.",
  designIntro:
    "El J-10 combina un ala delta con canards por delante, una configuración elegida por su maniobrabilidad y por su célula compacta de un solo motor. La versión C actualiza los sensores, el armamento y el motor.",
  designFeatures: [
    {
      kicker: "CONFIGURACIÓN",
      title: "Ala delta con canards",
      description:
        "Un ala delta con canards cerca de la cabina da al J-10 una gran maniobrabilidad. Chengdu atribuye la configuración de doble canard a su trabajo anterior en el cancelado J-9.",
      metric: "CONFIGURACIÓN",
      value: "DELTA CON CANARDS",
    },
    {
      kicker: "SENSORES",
      title: "Radar AESA",
      description:
        "El J-10C lleva un radar de control de tiro de barrido electrónico activo de fabricación nacional, un paso adelante respecto al radar Doppler de impulsos de los primeros J-10A.",
      metric: "RADAR",
      value: "AESA",
    },
    {
      kicker: "PROPULSIÓN",
      title: "Motor WS-10B",
      description:
        "El J-10C está propulsado por el turbofán chino Shenyang WS-10B. Las versiones anteriores del J-10 usaron el ruso Salyut AL-31FN como sustituto mientras se desarrollaba el WS-10.",
      metric: "MOTOR",
      value: "WS-10B",
    },
    {
      kicker: "ARMAMENTO",
      title: "Nuevos misiles",
      description:
        "La versión C lleva el misil de corto alcance PL-10 con buscador infrarrojo de imagen y el misil aire-aire de largo alcance PL-15, junto con municiones guiadas de precisión.",
      metric: "MISILES",
      value: "PL-10 · PL-15",
    },
  ],

  specHeading: "El perfil publicado.",
  specIntro:
    "Las cifras siguientes proceden de la tabla de especificaciones publicada del J-10C. Algunos valores de prestaciones son estimaciones citadas habitualmente y no cifras oficiales.",
  specNotice:
    "Las dimensiones y los pesos proceden de la tabla de especificaciones publicada del J-10C. Las cifras de prestaciones, como el techo de servicio, son estimaciones y están marcadas como tales.",
  specifications: [
    {
      label: "MISIÓN PRINCIPAL",
      value: "POLIVALENTE",
      unit: "CAZA",
      detail:
        "Un caza polivalente de peso medio empleado en defensa aérea y ataque, y descrito como un avión de generación 4.5.",
    },
    {
      label: "FABRICANTE",
      value: "CHENGDU",
      unit: "CAC · CHINA",
      detail:
        "Diseñado por el Chengdu Aircraft Design Institute y construido por Chengdu Aircraft Corporation.",
    },
    {
      label: "ORIGEN",
      value: "FAMILIA J-10",
      unit: "MEJORA DEL J-10B",
      detail:
        "Una versión mejorada del J-10B, a su vez desarrollado a partir del J-10A original.",
    },
    {
      label: "TRIPULACIÓN",
      value: "1",
      unit: "PILOTO",
      detail: "Una cabina monoplaza con tres pantallas multifunción y un visor frontal holográfico.",
    },
    {
      label: "PLANTA MOTRIZ",
      value: "1 × TURBOFÁN",
      unit: "WS-10B",
      detail:
        "Un único turbofán con postcombustión Shenyang WS-10B. Las versiones anteriores del J-10 usaron el ruso AL-31FN.",
    },
    {
      label: "EMPUJE POR MOTOR",
      value: "≈ 144",
      unit: "KILONEWTONS",
      imperial: {
        value: "≈ 32.372",
        unit: "LIBRAS",
      },
      detail:
        "Con postcombustión, el WS-10B da entre unos 135 y 144 kN. La cifra mostrada es el extremo superior del intervalo publicado.",
    },
    {
      label: "ARMAMENTO",
      value: "CAÑÓN DE 23 MM",
      unit: "11 PUNTOS DE ANCLAJE",
      detail:
        "Un cañón de dos tubos Gryazev-Shipunov GSh-23 bajo el lado de babor de la toma de aire, y once puntos de anclaje para hasta 5.600 kg de carga.",
    },
    {
      label: "LONGITUD",
      value: "≈ 16,9",
      unit: "METROS",
      imperial: {
        value: "≈ 55,4",
        unit: "PIES",
      },
      detail: "De la tabla de especificaciones publicada del J-10C.",
    },
    {
      label: "ENVERGADURA",
      value: "≈ 9,8",
      unit: "METROS",
      imperial: {
        value: "≈ 32,2",
        unit: "PIES",
      },
      detail: "De la tabla de especificaciones publicada del J-10C.",
    },
    {
      label: "PESO MÁXIMO AL DESPEGUE",
      value: "≈ 19.277",
      unit: "KILOGRAMOS",
      imperial: {
        value: "≈ 42.500",
        unit: "LIBRAS",
      },
      detail:
        "Una estimación. El peso bruto publicado es de 14.000 kg; el peso máximo al despegue no aparece en la fuente.",
    },
    {
      label: "VELOCIDAD MÁXIMA",
      value: "≈ MACH 1,8",
      unit: "EN ALTITUD",
      detail: "De la tabla de especificaciones publicada del J-10C.",
    },
    {
      label: "TECHO DE SERVICIO",
      value: "≈ 18.000",
      unit: "METROS",
      imperial: {
        value: "≈ 59.000",
        unit: "PIES",
      },
      detail:
        "Una estimación. La fuente no da techo de servicio; la cifra se deduce de la velocidad de ascenso publicada.",
    },
    {
      label: "RADIO DE COMBATE",
      value: "≈ 1.240",
      unit: "KILÓMETROS",
      imperial: {
        value: "≈ 770",
        unit: "MILLAS",
      },
      detail:
        "De la cifra publicada de alcance en combate. El radio real depende de la misión, de la carga y del repostaje.",
    },
    {
      label: "PRIMER VUELO",
      value: "DIC 2013",
      unit: "CHENGDU, CHINA",
      detail: "El J-10C realizó su primer vuelo en diciembre de 2013.",
    },
    {
      label: "ENTRADA EN SERVICIO",
      value: "ABR 2018",
      unit: "FUERZA AÉREA DEL EPL",
      detail: "El J-10C entró en servicio de combate en abril de 2018.",
    },
    {
      label: "PRODUCCIÓN",
      value: "2015",
      unit: "PRODUCCIÓN EN SERIE",
      detail: "La producción en serie del J-10C comenzó en 2015.",
    },
  ],

  historyHeading: "De una propuesta de 1981 a un debut en combate.",
  historyIntro:
    "El programa en nueve fechas, desde la primera propuesta de un caza chino de tercera generación hasta el debut en combate del J-10C sobre el sur de Asia.",
  milestones: [
    {
      title: "La propuesta",
      detail:
        "El comandante de la PLAAF, Zhang Tingfa, presenta a Deng Xiaoping una propuesta para un caza de tercera generación, y la Comisión Militar Central la acepta ese mismo año.",
    },
    {
      title: "Se elige el diseño de Chengdu",
      detail:
        "La propuesta de ala delta con canards de Chengdu, basada en su cancelado J-9, se elige frente a los diseños de Shenyang y Hongdu. Song Wencong se convierte en diseñador jefe.",
    },
    {
      title: "Programa aprobado",
      detail:
        "El Consejo de Estado y la Comisión Militar Central aprueban el programa, con el nombre en clave «Proyecto n.º 10».",
    },
    {
      title: "Primer vuelo",
      detail:
        "El piloto de pruebas Lei Qiang vuela el primer J-10, ensamblado en junio de 1997.",
    },
    {
      title: "Las unidades de instrucción reciben el J-10",
      detail:
        "Las unidades de instrucción del EPL reciben el J-10 antes de lo previsto, y en otoño siguen las pruebas de armamento.",
    },
    {
      title: "Presentación oficial",
      detail:
        "El Gobierno chino presenta el J-10 cuando la agencia de noticias Xinhua publica fotografías.",
    },
    {
      title: "Primer vuelo del J-10C",
      detail:
        "El J-10C mejorado realiza su primer vuelo. La producción en serie comienza en 2015.",
    },
    {
      title: "Servicio de combate",
      detail:
        "El J-10C entra en servicio de combate en la Fuerza Aérea del EPL.",
    },
    {
      title: "Pakistán incorpora el J-10CE",
      detail:
        "Los seis primeros cazas J-10CE para Pakistán aterrizan en la base aérea Minhas de la PAF el 4 de marzo de 2022 y se incorporan al Escuadrón n.º 15 el 11 de marzo de 2022.",
    },
  ],

  variantsHeading: "J-10C y J-10CE.",
  variantsIntro:
    "El J-10C es una versión monoplaza de la familia J-10. Una versión de exportación, el J-10CE, está en servicio en Pakistán.",
  variants: [
    {
      name: "Caza polivalente",
      status: "EN SERVICIO",
      caption: "Un J-10C en la jornada de puertas abiertas de una base aérea de la PLAAF, 2025",
      summary:
        "La versión monoplaza estándar, con un radar de control de tiro AESA de fabricación nacional, el motor WS-10B y misiles PL-10 y PL-15.",
      points: [
        "Polivalente monoplaza",
        "Radar AESA de fabricación nacional",
        "Motor WS-10B",
      ],
    },
    {
      name: "Versión de exportación",
      status: "EN SERVICIO",
      caption: "No hay ninguna fotografía con licencia libre disponible",
      summary:
        "La versión de exportación del J-10C, encargada por Pakistán y en servicio en la Fuerza Aérea de Pakistán desde 2022.",
      points: [
        "Designación de exportación",
        "Fuerza Aérea de Pakistán",
        "En servicio desde 2022",
      ],
    },
  ],

  compareIntro:
    "Dimensiones y fechas publicadas del J-10C junto a los demás aviones. Sus cifras proceden de la tabla de especificaciones publicada, con algunos valores de prestaciones estimados.",
  glossary: [
    {
      term: "Delta con canards",
      definition:
        "Una configuración alar con un gran ala delta y pequeñas superficies delanteras, o canards, por delante. Se usa en el J-10 por su maniobrabilidad.",
    },
    {
      term: "Radar AESA",
      definition:
        "Radar de barrido electrónico activo. Un radar cuyo haz se orienta electrónicamente en lugar de mover una antena.",
    },
    {
      term: "WS-10",
      definition:
        "Un turbofán con postcombustión chino construido por Shenyang. La versión WS-10B propulsa el J-10C.",
    },
    {
      term: "PL-15",
      definition:
        "Un misil aire-aire chino de largo alcance más allá del alcance visual que lleva el J-10C.",
    },
    {
      term: "J-10CE",
      definition:
        "La versión de exportación del J-10C, encargada por Pakistán y en servicio en la Fuerza Aérea de Pakistán.",
    },
  ],
  sources: [
    {
      label: "Wikipedia — Chengdu J-10",
      note: "Referencia general y citas",
    },
    {
      label: "Wikimedia Commons — archivos del J-10",
      note: "Fotografías con licencia libre",
    },
  ],
  referenceNote:
    "Las dimensiones y los pesos proceden de la tabla de especificaciones publicada del J-10C. Las cifras de prestaciones, como el techo de servicio, son estimaciones y están marcadas como tales.",
};
