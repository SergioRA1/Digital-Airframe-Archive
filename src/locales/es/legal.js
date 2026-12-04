// Spanish text for src/data/legal.js, laid over the English with localise().
// Same shape as the English export, text only.

export default {
  legal: {
    eyebrow: "LEGAL",
    title: ["Aviso legal", "y privacidad"],
    intro:
      "Quién gestiona Airframe Archive, cómo puede usarse su contenido y qué ocurre con los datos al visitarlo.",
    updated: "ACTUALIZADO EL 4 DIC 2026",
    sections: [
      {
        label: "01 / AVISO LEGAL",
        heading: "Sobre este sitio",
        paragraphs: [
          "Airframe Archive es una exposición digital independiente de aviones de combate modernos. La gestiona Sergio Rodriguez Anton, una persona particular en España, a quien se puede escribir a [zzsebb4@gmail.com](mailto:zzsebb4@gmail.com). No está afiliada a ningún fabricante, fuerza aérea ni gobierno.",
          "El sitio no tiene ánimo comercial. No hay ventas, ni publicidad, ni cuentas, ni registro, ni formularios.",
          "Las cifras proceden de fuentes públicas y se marcan como CONFIRMED (confirmado), REPORTED (según informes) o ESTIMATE (estimación). No son datos oficiales y pueden ser erróneos o estar desactualizados. El modelo de prestaciones de la página de comparación está simplificado y no refleja prestaciones reales.",
          "Todo el contenido es solo informativo. No se garantiza su exactitud y nada está pensado para uso operativo, profesional ni de seguridad.",
          "Los hitos citan sus fuentes con enlaces. Los enlaces externos se ofrecen solo a título informativo: el sitio no controla ni respalda su contenido y no se responsabiliza de él. Se retirará cualquier enlace que lleve a contenido ilícito.",
          "Las fotografías son de terceros. Cada una se muestra con su fotógrafo, licencia y fuente, en su mayoría de Wikimedia Commons con licencias libres como CC BY, CC BY-SA o dominio público. Esas licencias se aplican a las fotos. Las marcas y los nombres de los aviones pertenecen a sus titulares y se usan solo para identificar los aviones, sin implicar afiliación ni respaldo alguno. Si falta un crédito o es incorrecto, se corregirá a petición.",
        ],
      },
      {
        label: "02 / PRIVACIDAD",
        heading: "Qué ocurre con los datos",
        paragraphs: [
          "El sitio está alojado en GitHub Pages (GitHub, Inc., EE. UU.). Como cualquier servidor web, GitHub recibe la dirección IP de los visitantes y datos técnicos de la solicitud, como el navegador y la hora, para servir las páginas. Esto implica una transferencia a EE. UU. Véase la [declaración de privacidad de GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).",
          "Las fotografías se cargan directamente desde upload.wikimedia.org, así que la Wikimedia Foundation (EE. UU.) recibe la dirección IP y los datos de la solicitud cuando se carga una foto. Véase la [política de privacidad de Wikimedia](https://foundation.wikimedia.org/wiki/Policy:Privacy_policy).",
          "La base jurídica para servir las páginas y sus fotografías es el interés legítimo del titular en publicar la exposición (art. 6.1.f del RGPD). Para sus transferencias a EE. UU., GitHub declara cumplir el Marco de Privacidad de Datos UE-EE. UU. La Wikimedia Foundation trata los datos en EE. UU. según su propia política de privacidad.",
          "Las tipografías están alojadas en el propio sitio. No hay otros terceros, ni publicidad, ni complementos sociales, ni scripts de seguimiento.",
          "El titular no recoge ni almacena datos personales a través del propio sitio, así que no conserva ninguno. GitHub y Wikimedia conservan los datos de las solicitudes durante los plazos que fijan sus propias políticas, enlazadas arriba.",
          "Al abrir una incidencia en GitHub para informar de un error, se publican el nombre de usuario de GitHub y el mensaje. El titular los usa solo para responder al aviso, y se aplican los términos y la declaración de privacidad de GitHub.",
          "Según el RGPD, se tienen derechos de acceso, rectificación, supresión, limitación, oposición y portabilidad. Se pueden ejercer escribiendo a [zzsebb4@gmail.com](mailto:zzsebb4@gmail.com), o directamente ante GitHub o Wikimedia por el tratamiento que hacen ellos. También se puede presentar una reclamación ante la autoridad española de protección de datos, la [AEPD](https://www.aepd.es).",
        ],
        analyticsOff:
          "Las estadísticas de visitas están desactivadas. No se carga ningún servicio de estadísticas y no se recogen datos de visitas.",
        analyticsOn:
          "Las estadísticas de visitas usan GoatCounter ([privacidad](https://www.goatcounter.com/help/privacy)). Cada visita a una página envía una solicitud con la dirección y el título de la página, además del sitio de procedencia en la primera visita si es otro sitio. GoatCounter también recibe la dirección IP y la cadena del navegador, que se usan solo para contar visitas únicas y no se almacenan. No hay cookies. No se envía nada en localhost, ni cuando el navegador envía Do Not Track o Global Privacy Control.",
      },
      {
        label: "03 / COOKIES Y ALMACENAMIENTO",
        heading: "Cookies y almacenamiento del navegador",
        paragraphs: [
          "El sitio no instala cookies.",
          "Guarda dos elementos en el navegador, y ninguno se envía nunca a ningún sitio.",
          "El primero es la preferencia de idioma, en localStorage bajo la clave «airframe-language-choice». Solo se guarda después de elegir un idioma o descartar la sugerencia de idioma.",
          "El segundo es el indicador «airframe-booted» en sessionStorage, para que la animación de apertura se reproduzca una vez por pestaña. Se borra al cerrar la pestaña.",
          "Ambos son funcionales y están exentos de consentimiento según el art. 22.2 de la LSSI. Se pueden borrar en cualquier momento limpiando los datos del sitio en el navegador.",
          "Por eso no se muestra ningún aviso de cookies.",
        ],
      },
      {
        label: "04 / CONTACTO",
        heading: "Cómo ponerse en contacto",
        paragraphs: [
          "Para cualquier asunto sobre el sitio, incluidas las solicitudes de privacidad, se puede escribir a [zzsebb4@gmail.com](mailto:zzsebb4@gmail.com). El repositorio público de GitHub está en [SergioRA1/Digital-Airframe-Archive](https://github.com/SergioRA1/Digital-Airframe-Archive).",
          "Para informar de un error en los datos, se puede abrir una incidencia con el [formulario de error de datos](https://github.com/SergioRA1/Digital-Airframe-Archive/issues/new?template=data-error.yml). Para cualquier otra cosa, se puede usar la dirección de correo anterior o el repositorio.",
          "Las incidencias son públicas y se rigen por los términos y la declaración de privacidad de GitHub.",
          "Si alguna parte del sitio es difícil de usar con teclado, lector de pantalla u otra tecnología de apoyo, se puede comunicar por la misma vía y se corregirá en la medida de lo posible.",
        ],
      },
    ],
  },
};
