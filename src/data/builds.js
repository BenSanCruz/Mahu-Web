export const BUILD_ELEMENTS = {
  physical: { label: "Físico", short: "FIS" },
  fire: { label: "Fuego", short: "FUE" },
  wind: { label: "Viento", short: "VIE" },
  earth: { label: "Tierra", short: "TIE" },
  lightning: { label: "Rayo", short: "RAY" },
  ice: { label: "Hielo", short: "HIE" },
  dark: { label: "Oscuridad", short: "OSC" },
  light: { label: "Luz", short: "LUZ" },
};

export const BUILD_ROLES = ["DPS", "Burst", "Apoyo", "Healer"];

export const SSR_BUILDS = [
  {
    id: "ban-physical",
    name: "Ban",
    variant: "DPS Físico",
    rarity: "SSR",
    element: "physical",
    role: "DPS",
    avatar: "/personajes/Ban.webp",
    gear: {
      setName: "Promoción a reina (Taranis)",
      level: 170,
      pieces: [
        "Pechera",
        "Calzas",
        "Cinturón",
        "Botas",
        "Pendientes",
        "Collar",
        "Anillo",
      ],
      notes:
        "Lleva el set completo. En el anillo prioriza probabilidad de crítico, ruptura de defensa y daño crítico.",
      scalingNote:
        "El ataque Físico cuenta al 100%; otros elementos al 90%. A igual número gana Físico, salvo bonos fijos potentes de compañeros.",
    },
    engravedGear: {
      name: "Cocinero provisional",
      level: 130,
      transcendence: [
        { step: "+5", label: "Daño crítico", value: "15,9%" },
        { step: "+10", label: "Aumento de ataque Físico", value: "39%" },
        { step: "+14", label: "Daño de la definitiva", value: "50%" },
      ],
      enchants: [
        "Probabilidad de crítico",
        "Movimiento definitivo o ataque especial",
        "Daño crítico",
      ],
      notes:
        "Intenta subir la pasiva a nivel 3 para que otros elementos cuenten al 100% como daño Físico.",
    },
    dupesPriority: {
      target: "P10",
      summary:
        "Cambia la rotación por completo: añade golpes a la definitiva, recarga más rápida del ataque especial y ruptura de defensa.",
      breakpoints:
        "P4/P5 jugables; P6 aporta perforación y ataque; P7 potencia el último golpe del especial; P9 sube la definitiva.",
    },
    teams: {
      main: [
        {
          name: "Gowther",
          role: "Apoyo Físico",
          avatar: "/personajes/Gowther.webp",
          weapon: "Grimorio de melodía de la tentación",
          altWeapon: "",
          set: "Resplandor entre las cenizas (Ferzen)",
          notes: "Gran compañero (especialmente en P6): aporta ataque, magia y petrificación.",
        },
        {
          name: "Melascula",
          role: "Apoyo de Oscuridad",
          avatar: "/personajes/Melascula.webp",
          weapon: "Estoque de aliento venenoso",
          altWeapon: "",
          set: "Agua Bendita de purificación (Cordin)",
          notes: "Comodín muy sólido: reduce defensa enemiga, da daño crítico y genera magia.",
        },
        {
          name: "Estia",
          role: "Healer de Sagrado",
          avatar: "/personajes/Estia.webp",
          weapon: "Varita ardiente",
          altWeapon: "Varita bendita",
          set: "Rugido indomable",
          notes: "Sustain, protección y daño crítico; con Varita ardiente abre el combate.",
        },
      ],
      alternatives: [
        {
          name: "Derieri",
          role: "Apoyo de Fuego",
          avatar: "/personajes/Derieri.webp",
          weapon: "",
          altWeapon: "",
          set: "",
          notes: "Opción de prueba por el bono fijo de ataque para Ban.",
        },
      ],
    },
  },
];

export const getSsrBuilds = () =>
  SSR_BUILDS.filter((entry) => entry.rarity === "SSR");
