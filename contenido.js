// ============================================================
//  CONTENIDO DEL CALENDARIO — edita solo este archivo
//  Todo lo que va entre [CORCHETES] es para que lo cambies tú.
// ============================================================

const CONTENIDO = {
  nombre: "Sofia",   // cómo la llamas: aparece en la portada
  firma: "Elias",
  anio: 2026,

  // El código del día 24, en orden. Cada dígito se revela un día:
  //   1.º → día 12   2.º → día 18 (solo se ve una vez)   3.º → día 21   4.º → día 23 (quiz)
  codigo: ["1", "4", "0", "2"],

  dias: {
    11: {
      tipo: "carta",
      titulo: "Bienvenida a tu calendario",
      texto: `Hola, Sofia:

Desde hoy hasta Nochebuena, cada día se abrirá una casilla nueva de este calendario. Algunas traen cosas que te quiero decir, otras son vales que puedes canjear cuando quieras, y otras traen pistas de tu regalo de Reyes.

Hay una regla importante: algunos días te daré un número. Son las piezas de un código secreto, y el día 24 lo necesitarás para abrir la última casilla. Apúntalos bien, porque alguno solo lo verás una vez.

No hagas trampas ni intentes abrir los días antes de tiempo (lo sabré).

Te quiero,`
    },

    12: {
      tipo: "digito",
      posicion: 1,
      texto: "Aquí tienes la primera pieza del código secreto. Guárdala: el día 24 te hará falta.",
      unaVez: true,   // solo se puede ver la primera vez que se abre
      texto: "Esta pieza del código solo la vas a ver ahora. Apúntala en algún sitio seguro, porque cuando cierres esta casilla no volverá a aparecer."

    },

    13: {
      tipo: "lista",
      titulo: "5 razones por las que te amo",
      items: [
        "La forma en la que me tratas",
        "Tus chistes, aunque son mas malos que las drogas",
        "El equipo inseparable que hacemos",
        "Contigo puedo ser yo mismo",
        "Tus pies"
      ],
      pie: "Y podría seguir, pero el calendario tiene que durar hasta el 24."
    },

    14: {
      tipo: "pista",
      titulo: "Primera pista del regalo de Reyes",
      texto: "Tiene pulmones pero no respira solo"
    },

    15: {
      tipo: "linea",
      titulo: "Nuestra historia",
      hitos: [
        { fecha: "[Fecha]", titulo: "[El día que nos conocimos]", texto: "[Cómo fue]" },
        { fecha: "[Fecha]", titulo: "[Nuestra primera cita]",     texto: "[Qué hicimos]" },
        { fecha: "[Fecha]", titulo: "[Cuando empezamos]",          texto: "[Qué pasó]" },
        { fecha: "[Fecha]", titulo: "[Un viaje o un recuerdo]",    texto: "[Qué recuerdas]" },
        { fecha: "Hoy",     titulo: "Y lo que nos queda",          texto: "[Algo que quieras decirle sobre el futuro]" }
      ]
    },

    16: {
      tipo: "vale",
      titulo: "Vale por una cita",
      texto: "Una cita en la que tú decides todo: el sitio, el plan y la hora. Yo solo digo que sí.",
      condiciones: "Canjeable cuando quieras. Sin quejas por mi parte (prometido)."
    },

    17: {
      tipo: "pista",
      titulo: "Segunda pista del regalo de Reyes",
      texto: "[Escribe aquí la segunda pista]"
    },

    18: {
      tipo: "digito",
      posicion: 2,
      unaVez: true,   // solo se puede ver la primera vez que se abre
      texto: "Esta pieza del código solo la vas a ver ahora. Apúntala en algún sitio seguro, porque cuando cierres esta casilla no volverá a aparecer."
    },

    19: {
      tipo: "vale",
      titulo: "Vale por una comida",
      texto: "Un día te cocino lo que tú quieras. Tú eliges el menú, yo me pongo el delantal.",
      condiciones: "Incluye recoger la cocina después."
    },

    20: {
      tipo: "canciones",
      titulo: "3 canciones que me recuerdan a ti",
      canciones: [
        // enlace: pega el enlace de Spotify o YouTube (o déjalo vacío "")
        { titulo: "[Canción 1]", artista: "[Artista]", porque: "[Por qué te recuerda a ella]", enlace: "" },
        { titulo: "[Canción 2]", artista: "[Artista]", porque: "[Por qué]", enlace: "" },
        { titulo: "[Canción 3]", artista: "[Artista]", porque: "[Por qué]", enlace: "" }
      ]
    },

    21: {
      tipo: "digito",
      posicion: 3,
      texto: "La tercera pieza. Ya casi lo tienes."
    },

    22: {
      tipo: "vale",
      titulo: "Vale por un masaje",
      texto: "Un masaje sin prisas, cuando tú lo pidas.",
      condiciones: "Válido cualquier día. Aceite y música relajante incluidos."
    },

    23: {
      tipo: "quiz",
      titulo: "¿Cuánto sabes de nosotros?",
      intro: "Acierta todas las preguntas y te daré la última pieza del código.",
      posicion: 4,
      // correcta: número de la opción buena, empezando por 0
      preguntas: [
        { pregunta: "[¿Dónde nos conocimos?]",          opciones: ["[Opción A]", "[Opción B]", "[Opción C]"], correcta: 0 },
        { pregunta: "[¿Qué comimos en nuestra primera cita?]", opciones: ["[Opción A]", "[Opción B]", "[Opción C]"], correcta: 1 },
        { pregunta: "[¿Cuál es nuestra canción?]",      opciones: ["[Opción A]", "[Opción B]", "[Opción C]"], correcta: 2 },
        { pregunta: "[¿Quién dijo \"te quiero\" primero?]", opciones: ["Tú", "Yo"], correcta: 1 },
        { pregunta: "[Otra pregunta]",                  opciones: ["[Opción A]", "[Opción B]", "[Opción C]"], correcta: 0 }
      ]
    },

    24: {
      tipo: "final",
      titulo: "Feliz Nochebuena",
      texto: `[Mensaje final. Por ejemplo: dónde está escondido el regalo, una última carta o un plan para esta noche.]`
    }
  }
};
