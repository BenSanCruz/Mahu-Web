import React, { useMemo, useState } from "react";

const YOUTUBE_URL = "https://www.youtube.com/@Mahu-";

const ELEMENT_STYLES = {
  Físico: "bg-stone-500/20 text-stone-200 border-stone-400/30",
  Tierra: "bg-amber-700/25 text-amber-200 border-amber-500/30",
  Oscuridad: "bg-purple-900/40 text-purple-200 border-purple-500/30",
  Viento: "bg-emerald-700/25 text-emerald-200 border-emerald-400/30",
  Hielo: "bg-cyan-700/25 text-cyan-200 border-cyan-400/30",
  Trueno: "bg-yellow-600/25 text-yellow-200 border-yellow-400/30",
  Rayo: "bg-yellow-600/25 text-yellow-200 border-yellow-400/30",
  Fuego: "bg-red-700/25 text-red-200 border-red-400/30",
  Sagrado: "bg-amber-200/15 text-amber-100 border-amber-200/30",
};

const CHARACTERS = [
  {
    id: "ban",
    name: "Ban",
    rarity: "SSR",
    role: "Atacante",
    image: "/personajes/Ban.webp",
    elements: ["Físico", "Tierra", "Oscuridad"],
    weapons: ["Espadón", "Guanteletes", "Nunchakus"],
    stats: {
      hp: "2,000",
      atk: "250",
      def: "200",
      spd: "500",
      accuracy: "80",
      block: "50",
      crit: "10",
    },
    story:
      "Miembro de los 7 pecados capitales que porta la marca de la Avaricia. Obtuvo la inmortalidad tras beber de la Fuente de la Juventud en el Bosque del Rey Hada. Pese a su apariencia ruda, es un cocinero excepcional con un toque delicado.",
    adventurePassive: {
      name: "Cazador de Recompensas",
      description: "Pasiva de aventura registrada en el compendio de Ban.",
    },
    masteries: [
      {
        weapon: "Maestría de Espadón",
        role: "Atacante",
        element: "Tierra",
        skills: [
          {
            type: "Ataque normal",
            name: "Tajo de Tierra",
            description: "Maestría de Espadón registrada para Ban.",
          },
        ],
      },
      {
        weapon: "Maestría de Guanteletes",
        role: "Ruptor",
        element: "Oscuridad",
        skills: [
          {
            type: "Ataque normal",
            name: "Puño Oscuro",
            meta: "10 golpes · Daño 129% · Medidor +12 · Magia +4",
            description:
              "Inflige daño igual al 129% del Ataque, con golpes críticos garantizados contra enemigos afectados por Brecha. 1.er golpe: 18%, 2.º: 20%, 3.º: 36%, 4.º: 55%.",
          },
          {
            type: "Habilidad normal",
            name: '"Snatch"',
            meta: "CD 27.3 s · 2 golpes · Daño 79% · Coste 181 T·144 M",
            description:
              "El primer golpe inflige daño igual al 79% del Ataque y luego reduce la Defensa de Oscuridad en un 20% de la Defensa durante 30 s. Después, el golpe final inflige daño igual al 100% del Ataque y aumenta el Ataque de Oscuridad de todos los aliados en un 30% durante 30 s.",
          },
          {
            type: "Ataque especial",
            name: "Uppercut Abismal",
            meta: "CD 10 s · 2 golpes · Daño 269% · Cargas 2",
            description:
              "Inflige daño igual al 269% del Ataque y aplica Brecha durante 6 s. Brecha: reduce toda la Resistencia a Estallido Elemental en 10 y aumenta el daño de Oscuridad recibido en un 150%.",
          },
          {
            type: "Definitiva",
            name: "Estallido Negro",
            meta: "CD 19.6 s · 2 golpes · Daño 111% · Coste 111 T·43 M",
            description:
              "Inflige daño igual al 111% del Ataque. Usar un Ataque Combinado basado en la Definitiva del héroe potencia la Habilidad normal un 20% (se consume al usarla una vez): hace 25% de daño y congela la duración del Estallido de Oscuridad activo durante 30 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Golpe de Emboscada",
            meta: "2 golpes · Daño 87% · Coste 175 M",
            description: "Ataque de relevo con guanteletes de Ban.",
          },
          {
            type: "Pasiva",
            name: "Instinto Ladrón",
            meta: "1 golpe",
            description:
              'Cada 10 golpes a un enemigo sin Estallido activo aplica "Snatch" durante 30 s y aumenta el Daño Crítico de Ataque normal en un 100% contra objetivos con "Snatch". Si hay Estallido de Oscuridad activo, aumenta el daño por debilidad de Oscuridad en un 10% durante 15 s; al recibir golpes del equipo, sube el Ataque de Oscuridad del equipo durante 10 s en 0.6% del ATQ de Ban por golpe (hasta 20 veces, máx. 3000). "Snatch" se elimina al terminar el Estallido de Oscuridad.',
          },
        ],
      },
      {
        weapon: "Maestría de Nunchakus",
        role: "Atacante",
        element: "Físico",
        skills: [
          {
            type: "Ataque normal",
            name: "Cadena Triple",
            meta: "7 golpes · Daño 160% · Medidor +14 · Magia +5",
            description:
              "Inflige daño igual al 160% del Ataque y reduce el enfriamiento del Ataque especial en 1 s cada vez que golpea a un enemigo afectado por Cadena. 1.er golpe: 23%, 2.º: 26%, 3.º: 41%, 4.º: 70%.",
          },
          {
            type: "Habilidad normal",
            name: "Embestida Espiral",
            meta: "CD 18.6 s · 6 golpes · Daño 208% · Coste 151 T·132 M",
            description:
              "Inflige daño igual al 208% del Ataque al enemigo y aumenta todo el Ataque Elemental del héroe en un 30% durante 30 s.",
          },
          {
            type: "Ataque especial",
            name: "Giro Rápido",
            meta: "CD 15.6 s · 8 golpes · Daño 404% · Coste 14 T·5 M",
            description:
              "Inmune a Reacciones al lanzar e inflige daño igual al 404% del Ataque. 1.er golpe: 69%, 2.º: 107%, 3.º: 228%. El Daño Crítico de este ataque aumenta en un 20% por cada acumulación de Cadena en el objetivo.",
          },
          {
            type: "Definitiva",
            name: "Cacería del Zorro",
            meta: "CD 10 s · 2 golpes · Daño 182% · Cargas 2",
            description:
              "Inflige daño igual al 182% del Ataque y aumenta el daño infligido en un 12% durante 10 s por cada acumulación de Cadena. Si impacta, realiza una acción adicional de 120% del Ataque más 100% del Ataque por cada acumulación de Cadena.",
          },
          {
            type: "Habilidad de relevo",
            name: "Golpe en Cadena",
            meta: "5 golpes · Daño 125% · Coste 225 M",
            description: "Ataque de relevo con nunchakus de Ban.",
          },
          {
            type: "Pasiva",
            name: "Ritmo Estimulante",
            meta: "1 golpe · Daño 90%",
            description:
              "Aumenta el Ataque del héroe en un 90% en todos los elementos excepto Físico. Cada 3 golpes al mismo enemigo inflige Cadena durante 20 s (máx. 5 veces). Cadena: aumenta la Fragmentación de Defensa de ataques recibidos de Ban en un 2% y la Probabilidad Crítica en un 6%.",
          },
        ],
      },
    ],
  },
  {
    id: "bug",
    name: "Bug",
    rarity: "SR",
    role: "Atacante",
    image: "/personajes/Bug.webp",
    elements: ["Oscuridad"],
    weapons: ["Hacha", "Espadas dobles", "Grimorio"],
    stats: {
      hp: "1,200",
      atk: "200",
      def: "160",
      spd: "500",
      accuracy: "50",
      block: "30",
      crit: "5",
    },
    story:
      "Aunque es un demonio, admira en secreto a los 7 pecados capitales que derrotaron al Rey Demonio y a los 10 mandamientos. Normalmente adopta la forma de un hombre alto y atlético, pero puede transformarse en un monstruo pequeño cuando la situación lo requiere.",
    adventurePassive: {
      name: "Reducir tamaño",
      description: "Se convierte en un pequeño demonio capaz de volar.",
    },
    masteries: [
      {
        weapon: "Maestría de Hacha",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          {
            type: "Ataque normal",
            name: "Hendedor de Sombras",
            meta: "4 golpes · Daño 160% · Medidor +21 · Magia +6",
            description: "Ataque básico con hacha de atributo Oscuridad.",
          },
          {
            type: "Habilidad normal",
            name: "Golpe Oscuro",
            meta: "CD 14 s · 2 golpes · Daño 188% · Coste 147 T·129 M",
            description: "Inflige daño igual al 188% del Ataque al enemigo y lo atrae hacia el centro.",
          },
          {
            type: "Ataque especial",
            name: "Aplastador del Abismo",
            meta: "1 golpe · Daño 166%",
            description:
              "Inflige daño igual al 166% / 237% del Ataque según el nivel de carga (100% adicional en sobrecarga). Al cargar, golpear cuando el arma brilla resulta en golpe crítico.",
          },
          {
            type: "Definitiva",
            name: "Enjambre Mortal",
            meta: "CD 10 s · 1 golpe · Cargas 2",
            description:
              "Aumenta el daño de Oscuridad del héroe en un 30% durante 20 s y luego inflige daño igual al 380% del Ataque.",
          },
          {
            type: "Habilidad de relevo",
            name: "Tajo de Hacha Oscura",
            meta: "2 golpes · Daño 129% · Coste 225 M",
            description: "Ataque de relevo con hacha.",
          },
          {
            type: "Pasiva",
            name: "Alborotador",
            meta: "1 golpe · Daño 45%",
            description:
              "Atacar a un enemigo con Estallido de Oscuridad activado aumenta el Daño Crítico en un 45%.",
          },
        ],
      },
      {
        weapon: "Maestría de Espadas dobles",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          {
            type: "Ataque normal",
            name: "Tajo Sombrío Dual",
            meta: "12 golpes · Daño 162% · Medidor +10 · Magia +3",
            description: "Ataque básico rápido con espadas dobles.",
          },
          {
            type: "Habilidad normal",
            name: "Aniquilación",
            meta: "CD 20.9 s · 2 golpes · Daño 263% · Coste 197 T·173 M",
            description:
              "Inflige daño igual al 263% del Ataque. Los ataques por la espalda reinician el enfriamiento del Ataque especial.",
          },
          {
            type: "Ataque especial",
            name: "Tajo Abismal Dual",
            meta: "CD 14 s · 1 golpe · Coste 115 T·49 M",
            description:
              "Aumenta el daño de Oscuridad del héroe en un 10% durante 20 s (máx. 3 veces), luego se teletransporta detrás del enemigo e inflige daño igual al 165% del Ataque.",
          },
          {
            type: "Definitiva",
            name: "El Fin",
            meta: "CD 10 s · 5 golpes · Daño 326% · Cargas 3",
            description:
              "Inflige daño igual al 326% del Ataque. Cada golpe inflige un 32% adicional del Ataque a enemigos con Estallido de Oscuridad activado. El golpe final elimina el Estallido de Oscuridad del objetivo.",
          },
          {
            type: "Habilidad de relevo",
            name: "Danza de Espadas",
            meta: "4 golpes · Daño 120% · Coste 225 M",
            description: "Ataque de relevo con espadas dobles.",
          },
          {
            type: "Pasiva",
            name: "Blitz",
            meta: "1 golpe · Daño 35%",
            description: "Los ataques por la espalda aumentan el daño en un 35%.",
          },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Soporte",
        element: "Oscuridad",
        skills: [
          {
            type: "Ataque normal",
            name: "Puño Oscuro",
            meta: "5 golpes · Daño 74% · Medidor +54 · Magia +11",
            description: "Ataque básico a distancia con grimorio.",
          },
          {
            type: "Habilidad normal",
            name: "El Pícaro",
            meta: "CD 20 s · 1 golpe · Coste 600 T·260 M",
            description:
              "Crea un señuelo en la posición del héroe para provocar a los enemigos cercanos durante 5 s y entra en sigilo durante 10 s. Al desaparecer, explota y aturde durante 3 s.",
          },
          {
            type: "Ataque especial",
            name: "Activación de Estallido Oscuro",
            meta: "CD 15 s · 1 golpe · Coste 381 T·81 M",
            description:
              "Potencia los Ataques normales durante 10 s (111% de daño). Golpear 4 veces con ellos reduce la Resistencia a Oscuridad en un 15% por 40 s (1.er: 17%, 2.º: 18%, 3.º: 28%, 4.º: 48%).",
          },
          {
            type: "Definitiva",
            name: "Escenario Solitario",
            meta: "CD 10 s · 2 golpes · Daño 191% · Cargas 3",
            description:
              "Inflige daño igual al 191% del Ataque a enemigos en rango durante 10 s. Cada golpe aplica Maldición por 15 s (15% de daño de Oscuridad cada 3 s y -15% de Resistencia a Oscuridad) y aumenta en 1 s la duración del Estallido de Oscuridad.",
          },
          {
            type: "Habilidad de relevo",
            name: "Llamarada Oscura",
            meta: "1 golpe · Daño 56% · Coste 350 M",
            description: "Ataque de relevo con grimorio.",
          },
          {
            type: "Pasiva",
            name: "Mofa",
            meta: "1 golpe · Daño 20%",
            description:
              "Cuando un aliado ataca a un enemigo maldito, su daño de Oscuridad aumenta en un 20%.",
          },
        ],
      },
    ],
  },
  {
    id: "clotho",
    name: "Clotho",
    rarity: "SSR",
    role: "Ruptor",
    image: "/personajes/Clotho.webp",
    elements: ["Viento", "Hielo"],
    weapons: ["Estoque", "Grimorio", "Bastón"],
    stats: {
      hp: "2,000",
      atk: "250",
      def: "200",
      spd: "500",
      accuracy: "80",
      block: "50",
      crit: "10",
    },
    story:
      "Una erudita misteriosa de origen desconocido. Aunque a menudo habla y actúa en acertijos, posee un conocimiento muy superior al de los demás. Por razones desconocidas, permanece cerca de Tristan, ofreciéndole consejos crípticos pero perspicaces.",
    adventurePassive: {
      name: "Fractura Espacial",
      description:
        "Invoca un clon en una ubicación designada, tras lo cual puedes teletransportarte a ese lugar durante un tiempo determinado.",
    },
    masteries: [
      {
        weapon: "Maestría de Estoque",
        role: "Ruptor",
        element: "Viento",
        skills: [
          {
            type: "Ataque normal",
            name: "Aluvión de Inscripciones",
            meta: "6 golpes · Daño 138% · Medidor +10 · Magia +4",
            description: "Ataque básico con estoque.",
          },
          {
            type: "Habilidad normal",
            name: "Tajo de Tormenta",
            meta: "CD 17.5 s · 1 golpe · Daño 151% · Coste 123 T·97 M",
            description:
              "Inflige daño igual al 151% del Ataque. Atacar a un enemigo afectado por Grieta Dimensional elimina la acumulación y hace 3 golpes adicionales del 50% del Ataque como golpes críticos.",
          },
          {
            type: "Ataque especial",
            name: "Persecución de Inscripción: Cadena Perforante",
            meta: "1 golpe · Daño 10%",
            description:
              "Inmune a Reacciones mientras mantiene la postura e inflige 10% del Ataque, aumentando el Medidor de Estallido en 10 + 0.3% del Ataque (máx. 60) cada 3 golpes. Golpe final: 46% del Ataque (contra Grieta Espacial, +50 + 1% del Ataque, máx. 200).",
          },
          {
            type: "Definitiva",
            name: "Inscripción Rúnica: Colapso",
            meta: "CD 10 s · 10 golpes · Daño 342% · Cargas 2",
            description:
              "Inflige daño igual al 342% del Ataque. Contra Grieta Espacial: +10 + 0.2% del Ataque al Medidor (máx. 40). Contra Grieta Dimensional: crítico asegurado y +20% de daño de Viento recibido durante 30 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Ráfaga de Inscripciones",
            meta: "8 golpes · Daño 89% · Coste 175 M",
            description: "Ataque de relevo con estoque.",
          },
          {
            type: "Pasiva",
            name: "Inscripción de Grieta",
            meta: "1 golpe",
            description:
              "Golpear 5 veces a un enemigo sin Grieta Espacial aplica Grieta Espacial por 20 s (-20% de Resistencia a Estallido de Viento). Activar Estallido de Viento la convierte en Grieta Dimensional por 15 s (10% del Ataque crítico cada 2 s y 105% crítico al removerse).",
          },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Guardián",
        element: "Hielo",
        skills: [
          {
            type: "Ataque normal",
            name: "Proyección Rúnica",
            meta: "6 golpes · Daño 81% · Medidor +29 · Magia +15",
            description:
              "Inflige daño igual al 81% del Ataque y otorga a los aliados 1 acumulación de Piedra Rúnica por 30 s cada 5 golpes (máx. 3; cura 10% PS máx. + 60% ATQ al golpear, CD 5 s; al máximo, +10% daño de Frío y +1.5% PS máx. como ATQ de Frío, máx. 1000).",
          },
          {
            type: "Habilidad normal",
            name: "Runa de Escarcha: Despliegue",
            meta: "CD 18 s · 2 golpes · Daño 76% · Coste 314 T·370 M",
            description:
              "Inflige daño igual al 76% del Ataque. Con Despertar Rúnico dura 2.5 s (45% del Ataque cada 0.5 s). Golpear 5 veces Congela durante 6 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Runa de Escarcha: Impacto Demoledor",
            meta: "6 golpes · Daño 74% · Coste 650 M",
            description: "Ataque de relevo con grimorio de escarcha.",
          },
          {
            type: "Pasiva",
            name: "Resonancia de Runa de Escarcha",
            meta: "1 golpe",
            description:
              "Aumenta el daño de Frío de todos los aliados en un 6% y reduce el daño recibido en un 3% por cada Piedra Rúnica o Guardián Rúnico.",
          },
        ],
      },
      {
        weapon: "Maestría de Bastón",
        role: "Atacante",
        element: "Viento",
        skills: [
          {
            type: "Ataque normal",
            name: "Proyección Dimensional",
            meta: "10 golpes · Daño 149% · Medidor +14 · Magia +5",
            description: "Ataque básico con bastón.",
          },
          {
            type: "Habilidad normal",
            name: "Ola Dimensional",
            meta: "CD 21.4 s · 1 golpe · Coste 170 T·149 M",
            description:
              "Crea una zona de 7.5 s (5% del Ataque cada 0.5 s atrayendo al centro). Si 2 zonas se superponen, activa Desgarro Dimensional (10 s, 9% del Ataque cada 0.3 s, atracción y Erosión Dimensional por 10 s: -10% DEF crítica).",
          },
          {
            type: "Ataque especial",
            name: "Mejora Dimensional",
            meta: "CD 25.8 s · 1 golpe · Coste 167 T·72 M",
            description:
              "Crea una zona de 15 s (+20% Prob. Crít. y +40% Daño Crítico; relanzar reemplaza la zona).",
          },
          {
            type: "Definitiva",
            name: "Dominación Dimensional",
            meta: "CD 10 s · 1 golpe · Cargas 3",
            description:
              "Entra en Despertar Dimensional por 12 s (potencia Ataques normales al 14% del Ataque hasta 1176% + 72% final; cada golpe reduce 0.5 s el CD de Habilidad normal y +1% Daño Crítico, máx. 50; +20% Prob. Crít. contra Erosión Dimensional).",
          },
          {
            type: "Habilidad de relevo",
            name: "Brecha Dimensional",
            meta: "1 golpe · Daño 139% · Coste 225 M",
            description: "Ataque de relevo con bastón.",
          },
          {
            type: "Pasiva",
            name: "Resonancia de Runa Dimensional",
            meta: "1 golpe · Daño 25%",
            description:
              "Aumenta el daño de Viento en un 25% durante 20 s cada vez que se activa Ola Dimensional o Desgarro Dimensional (máx. 75%).",
          },
        ],
      },
    ],
  },
  {
    id: "daisy",
    name: "Daisy",
    rarity: "SSR",
    role: "Atacante",
    image: "/personajes/Daysi.webp",
    elements: ["Tierra", "Trueno", "Viento"],
    weapons: ["Espada y escudo", "Grimorio", "Varita"],
    stats: {
      hp: "2,000",
      atk: "250",
      def: "200",
      spd: "500",
      accuracy: "80",
      block: "50",
      crit: "10",
    },
    story:
      "Un hada transportada desde un pasado distante. Se dice que creó un artefacto misterioso mientras investigaba con exploradores de diversas razas. Por lo que parece el destino, o simple azar, se cruza con Tristan y el grupo y se ve envuelta en una turbulencia que sacude toda Britannia.",
    adventurePassive: {
      name: "Toque Artesanal",
      description:
        "Desbloquea planos de fabricación exclusivos en mesas de trabajo y amplía la cola de fabricación consecutiva (el efecto se activa al obtener al héroe).",
    },
    masteries: [
      {
        weapon: "Maestría de Espada y escudo",
        role: "Atacante",
        element: "Tierra",
        skills: [
          {
            type: "Ataque normal",
            name: "Técnica Secreta de Hada: Golpes Salvajes",
            meta: "4 golpes · Daño 156% · Medidor +22 · Magia +6",
            description:
              "1.er: 23%, 2.º: 25%, 3.º: 41%, 4.º: 67%. Con [Daisy y Domby]: 198% del Ataque y cada golpe reduce el CD del Ataque especial en 2 s.",
          },
          {
            type: "Habilidad normal",
            name: "¡Ayúdame, Domby!",
            meta: "CD 15 s · 1 golpe · Daño 253% · Coste 118 T·103 M",
            description:
              "Activa [Daisy y Domby]. Si ya está activo, inflige 253% del Ataque y luego elimina [Daisy y Domby].",
          },
          {
            type: "Ataque especial",
            name: "¡Bloquéalo, Domby!",
            meta: "CD 12 s · 1 golpe · Daño 90% · Coste 103 T·44 M",
            description:
              "Reduce el daño recibido en un 90% y otorga Carga de Energía por 20 s. Con [Daisy y Domby]: 98% / 270% según carga y 2 / 4 acumulaciones; consume 100 de Medidor Mágico cada 0.4 s para +10% de daño.",
          },
          {
            type: "Definitiva",
            name: "¡Vete!",
            meta: "CD 10 s · 1 golpe · Daño 319% · Cargas 2",
            description:
              "Aplica Hada de la Tierra por 20 s (+30% de daño recibido del lanzador) y 5 acumulaciones de Carga de Energía. Con [Daisy y Domby]: 150% del Ataque.",
          },
          {
            type: "Habilidad de relevo",
            name: "Aquí Viene Daisy",
            meta: "1 golpe · Daño 160% · Coste 225 M",
            description: "Ataque de relevo con espada y escudo.",
          },
          {
            type: "Pasiva",
            name: "Mi Amigo Domby",
            meta: "1 golpe · Daño 50%",
            description:
              "Aumenta la eficiencia de carga mágica en un 50%. Con [Daisy y Domby]: inmune a Reacciones y obtiene Carga de Energía por 20 s consumiendo 50 de Medidor Mágico cada 0.5 s.",
          },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Soporte",
        element: "Trueno",
        skills: [
          {
            type: "Ataque normal",
            name: "Bomba Frutal",
            meta: "4 golpes · Daño 75% · Medidor +53 · Magia +10",
            description: "Ataque básico con grimorio de trueno.",
          },
          {
            type: "Habilidad normal",
            name: "Invocar Farola Eléctrica",
            meta: "CD 12 s · 1 golpe · Coste 417 T·181 M",
            description:
              "Invoca Farola Eléctrica por 20 s (6% del Ataque cada 1 s). Cada 5 golpes otorga Carga Eléctrica a aliados por 40 s (máx. 20).",
          },
          {
            type: "Ataque especial",
            name: "¡Despertar Eléctrico!",
            meta: "CD 8.4 s · 1 golpe · Coste 256 T·54 M",
            description:
              "+15% de Daño Crítico aliado por 40 s. Usarla sobre Farola Eléctrica sube su velocidad de ataque por 20 s.",
          },
          {
            type: "Definitiva",
            name: "¡Aluvión Frutal!",
            meta: "CD 10 s · 2 golpes · Daño 178% · Cargas 2",
            description:
              "Inflige 178% del Ataque a enemigos en rango y reduce su DEF crítica un 50% por 10 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Aquí Viene Daisy",
            meta: "1 golpe · Daño 54% · Coste 350 M",
            description: "Ataque de relevo con grimorio.",
          },
          {
            type: "Pasiva",
            name: "Carga Estática",
            meta: "1 golpe",
            description:
              "Golpear con Ataque normal aplica Electroimán por 40 s (-20% Resistencia Crítica); +20% de daño cuando Farola Eléctrica golpea a objetivos con Electroimán.",
          },
        ],
      },
      {
        weapon: "Maestría de Varita",
        role: "Soporte",
        element: "Viento",
        skills: [
          {
            type: "Ataque normal",
            name: "Orden del Hada",
            meta: "5 golpes · Daño 77% · Medidor +55 · Magia +11",
            description: "Ataque básico con varita.",
          },
          {
            type: "Habilidad normal",
            name: "Bomba de Semillas",
            meta: "CD 18.2 s · 4 golpes · Daño 106% · Coste 559 T·242 M",
            description:
              "Cada golpe reduce Resistencia Crítica un 6% por 40 s (máx. 4; crítico asegurado contra Aturdidos).",
          },
          {
            type: "Ataque especial",
            name: "Fruta Destello",
            meta: "1 golpe",
            description:
              "11% del Ataque cada 0.8 s y +5% Prob. Crít. aliado por 40 s (máx. 4) hasta 5 s; al llegar al máximo, 32% del Ataque y Aturde por 4 s.",
          },
          {
            type: "Definitiva",
            name: "Incensario Excéntrico",
            meta: "CD 10 s · 1 golpe · Cargas 3",
            description:
              "Por 10 s, -20% Resistencia a Viento y -30% Prob. de Bloqueo, aplica Semilla de Viento por 20 s cada segundo y 19% del Ataque.",
          },
          {
            type: "Habilidad de relevo",
            name: "Aquí Viene Daisy",
            meta: "1 golpe · Daño 59% · Coste 350 M",
            description: "Ataque de relevo con varita.",
          },
          {
            type: "Pasiva",
            name: "Chica Excéntrica",
            meta: "1 golpe",
            description:
              "Inflige Semilla de Viento por 20 s cada vez que el ataque de un aliado resulta en golpe crítico. Semilla de Viento: reduce la Resistencia a Viento un 5% por 20 s al recibir un golpe crítico (máx. 4) e inflige 80% del Ataque como daño de Viento (CD 3 s).",
          },
        ],
      },
    ],
  },
  {
    id: "derieri",
    name: "Derieri",
    rarity: "SSR",
    role: "Soporte",
    image: "/personajes/Derieri.webp",
    elements: ["Fuego", "Oscuridad"],
    weapons: ["Espadón", "Hacha", "Guanteletes"],
    stats: {
      hp: "2,000",
      atk: "250",
      def: "200",
      spd: "500",
      accuracy: "80",
      block: "50",
      crit: "10",
    },
    story:
      'Un demonio de The Ten Commandments, una unidad de élite del Rey Demonio. Se le otorgó el Mandamiento de 「Pureza」 y usa el poder mágico de "Combo Star". A menudo habla en frases cortas y entrecortadas, por lo que su compañero Monspeet actúa con frecuencia como su intérprete no oficial.',
    adventurePassive: {
      name: "Estómago de Hierro",
      description:
        "Posee una capacidad digestiva inigualable. Se vuelve inmune al efecto Lleno, así que no importa cuánto coma, su velocidad de movimiento nunca se reduce.",
    },
    masteries: [
      {
        weapon: "Maestría de Espadón",
        role: "Soporte",
        element: "Fuego",
        skills: [
          {
            type: "Ataque normal",
            name: "Pelea de Espadas",
            meta: "9 golpes · Daño 65% · Medidor +43 · Magia +8",
            description: "Ataque básico con espadón.",
          },
          {
            type: "Habilidad normal",
            name: "Golpe Desgarrador",
            meta: "CD 27 s · 4 golpes · Daño 114% · Coste 658 T·285 M",
            description:
              "Sube el ATQ de Fuego aliado un 30% del ATQ del héroe (máx. 3000) por 40 s, luego inflige 114% ATQ + 13% de PS restantes aliados.",
          },
          {
            type: "Ataque especial",
            name: "Corte Cruzado",
            meta: "CD 16 s · 4 golpes · Daño 66% · Coste 340 T·72 M",
            description:
              "66% ATQ + 7% PS restantes aliados; reduce la DEF de Fuego enemiga un 20% por 40 s.",
          },
          {
            type: "Definitiva",
            name: "Terremoto Infernal",
            meta: "CD 10 s · 2 golpes · Cargas 2",
            description:
              "Primer golpe: 203% ATQ + 21% PS restantes aliados; luego 20% ATQ + 3% PS restantes aliados cada 1 s por 10 s. Cada golpe sube +30% el daño de Definitiva o Ataque Combinado recibido por 20 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Garra Ascendente",
            meta: "3 golpes · Daño 56% · Coste 350 M",
            description: "Ataque de relevo con espadón.",
          },
          {
            type: "Pasiva",
            name: "Marca Ardiente",
            meta: "1 golpe · Daño 60%",
            description:
              "Con DEF de Fuego reducida, +60% Daño Crítico de Definitiva y Ataque Combinado para aliados de Fuego. Usar Ataque especial sube +20% PS máx. por 30 s.",
          },
        ],
      },
      {
        weapon: "Maestría de Hacha",
        role: "Soporte",
        element: "Oscuridad",
        skills: [
          {
            type: "Ataque normal",
            name: "Asalto Nocturno",
            meta: "9 golpes · Daño 69% · Medidor +42 · Magia +7",
            description: "Ataque básico con hacha.",
          },
          {
            type: "Habilidad normal",
            name: "Cruz Ascendente",
            meta: "CD 21 s · 2 golpes · Daño 206% · Coste 526 T·228 M",
            description:
              "206% ATQ y aplica Flor Nocturna por 20 s (30% del ATQ de Derieri como daño adicional de Oscuridad al recibir Habilidad normal de Oscuridad aliada).",
          },
          {
            type: "Ataque especial",
            name: "Lanzamiento de Hacha",
            meta: "CD 10 s · 1 golpe · Daño 142% · Coste 227 T·48 M",
            description:
              "+50% daño de Habilidad normal para aliados de Oscuridad por 15 s al atacar con Estallido de Oscuridad activo.",
          },
          {
            type: "Definitiva",
            name: "Tajo del Ocaso",
            meta: "CD 10 s · 2 golpes · Daño 313% · Cargas 2",
            description:
              "+60% Daño Crítico contra Estallido de Oscuridad; el golpe final lo elimina.",
          },
          {
            type: "Habilidad de relevo",
            name: "Estocada Abismal",
            meta: "2 golpes · Daño 56% · Coste 350 M",
            description: "Ataque de relevo con hacha.",
          },
          {
            type: "Pasiva",
            name: "Carga Oscura",
            meta: "1 golpe",
            description:
              "Cada golpe de Ataque normal reduce Resistencia a Oscuridad un 3% por 30 s (máx. 10). Al activar Estallido de Oscuridad aliado, +40% Daño Crítico para aliados de Oscuridad por 30 s.",
          },
        ],
      },
      {
        weapon: "Maestría de Guanteletes",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          {
            type: "Ataque normal",
            name: "Embestida de Golpes",
            meta: "5 golpes · Daño 139% · Medidor +14 · Magia +5",
            description: "Ataque básico con guanteletes.",
          },
          {
            type: "Habilidad normal",
            name: "Patada Persecutora",
            meta: "CD 25 s · 2 golpes · Daño 501% · Coste 92 T·83 M",
            description:
              "1.er: 186%, 2.º: 315%; aplica Duelo por 15 s (+30% daño recibido del lanzador y 10% ATQ al golpear).",
          },
          {
            type: "Ataque especial",
            name: "Embestida Salvaje",
            meta: "CD 17 s · 4 golpes · Daño 574% · Coste 23 T·7 M",
            description:
              "Inmune a Reacciones; 1.er: 93%, 2.º: 118%, 3.º: 157%, 4.º: 206%. Si acierta todo, -50% consumo mágico de Definitiva por 7 s.",
          },
          {
            type: "Definitiva",
            name: '"Combo Star"',
            meta: "CD 10 s · 34 golpes · Daño 1150% · Cargas 2",
            description:
              "1.er: 350%, 2.º: 380%, 3.º: 420%; aturde 3 s. Al máximo de Combo de Golpes pasa a Definitiva: Devastador (sin coste mágico, 650% ATQ).",
          },
          {
            type: "Habilidad de relevo",
            name: "Impacto en Caída",
            meta: "1 golpe · Daño 120% · Coste 225 M",
            description: "Ataque de relevo con guanteletes.",
          },
          {
            type: "Pasiva",
            name: "Amplificador de Combo",
            meta: "1 golpe",
            description:
              "Cada golpe otorga Combo de Golpes por 5 s (máx. 50; +10% daño de Duelo).",
          },
        ],
      },
    ],
  },
  {
    id: "diane",
    name: "Diane",
    rarity: "SSR",
    role: "Atacante",
    image: "/personajes/Diane.webp",
    elements: ["Tierra"],
    weapons: ["Hacha", "Guanteletes", "Nunchakus"],
    stats: {
      hp: "2,000",
      atk: "250",
      def: "200",
      spd: "500",
      accuracy: "80",
      block: "50",
      crit: "10",
    },
    story:
      "Miembro de The Seven Deadly Sins con la marca de la Envidia. En el pasado fue falsamente acusada de traición y se ocultó, estableciéndose finalmente en el Bosque de los Sueños Blancos. Siente afecto por Meliodas, el líder de The Seven Deadly Sins.",
    adventurePassive: {
      name: "Invocar Roca",
      description: "Reúne el poder de la tierra para invocar rocas desde el suelo.",
    },
    masteries: [
      {
        weapon: "Maestría de Hacha",
        role: "Atacante",
        element: "Tierra",
        skills: [
          {
            type: "Ataque normal",
            name: "Hendedor de Tierra",
            meta: "4 golpes · Daño 109% · Medidor +23 · Magia +7",
            description: "Ataque básico con hacha.",
          },
          {
            type: "Habilidad normal",
            name: "Tajo Cargado",
            meta: "CD 20 s · 1 golpe · Daño 205% · Coste 191 T·167 M",
            description:
              "205% ATQ; con Estallido de Tierra activo, +50% Daño Crítico por 20 s.",
          },
          {
            type: "Ataque especial",
            name: "Impacto Sísmico",
            meta: "1 golpe · Daño 100%",
            description:
              "100% / 307% ATQ según carga; carga máxima reinicia el CD al golpear a un objetivo con Rompedor.",
          },
          {
            type: "Definitiva",
            name: "Ráfaga Rocosa",
            meta: "CD 10 s · 2 golpes · Daño 371% · Cargas 3",
            description:
              "371% ATQ y aplica Rompedor por 10 s (aturde 4 s la primera vez, 150% DEF y +30% daño recibido del lanzador).",
          },
          {
            type: "Habilidad de relevo",
            name: "Derribo",
            meta: "2 golpes · Daño 143% · Coste 225 M",
            description: "Crítico contra enemigos Petrificados.",
          },
          {
            type: "Pasiva",
            name: "Chica Gigante",
            meta: "1 golpe · Daño 25%",
            description:
              "+25% daño contra Estallido de Tierra; aplica Rompedor por 10 s tras 5 golpes.",
          },
        ],
      },
      {
        weapon: "Maestría de Guanteletes",
        role: "Ruptor",
        element: "Tierra",
        skills: [
          {
            type: "Ataque normal",
            name: "Puño de Tierra",
            meta: "6 golpes · Daño 103% · Medidor +21 · Magia +6",
            description:
              "1.er: 15%, 2.º: 17%, 3.º: 27%, 4.º: 44%; con Metal Pesado, +20 al Medidor de Estallido por golpe.",
          },
          {
            type: "Habilidad normal",
            name: "Embestida Marcial",
            meta: "CD 15 s · 1 golpe · Daño 181% · Coste 133 T·105 M",
            description: "181% ATQ y +30% DEF por 30 s.",
          },
          {
            type: "Ataque especial",
            name: "Patada Combinada",
            meta: "CD 5 s · 4 golpes · Daño 145% · Coste 30 T·10 M",
            description:
              "1.er: 30%, 2.º: 45%, 3.º: 70%; con Metal Pesado, +30 al Medidor de Estallido por golpe.",
          },
          {
            type: "Definitiva",
            name: "Caída Metálica",
            meta: "CD 10 s · 1 golpe · Daño 278% · Cargas 3",
            description:
              "Obtiene Metal Pesado por 15 s y hace 278% ATQ (inmune a Reacciones, +50 Medidor enemigo y +3% Resistencia a Fragmentación al recibir golpes, máx. 10).",
          },
          {
            type: "Habilidad de relevo",
            name: "Derrumbe",
            meta: "1 golpe · Daño 88% · Coste 175 M",
            description: "Provoca por 3 s.",
          },
          {
            type: "Pasiva",
            name: "Arte Secreto de los Gigantes",
            meta: "1 golpe · Daño 10%",
            description:
              "+10% DEF como daño extra por golpe; alternar Ataques normales y especiales otorga Pasión por 10 s (+20 Medidor, máx. 5).",
          },
        ],
      },
      {
        weapon: "Maestría de Nunchakus",
        role: "Guardián",
        element: "Tierra",
        skills: [
          {
            type: "Ataque normal",
            name: "Golpe de Tierra",
            meta: "11 golpes · Daño 87% · Medidor +38 · Magia +16",
            description: "Ataque básico con nunchakus.",
          },
          {
            type: "Habilidad normal",
            name: "Arenas del Desierto",
            meta: "CD 30 s · 1 golpe · Coste 565 T·666 M",
            description:
              "Por 10 s, -40% velocidad de movimiento y 16% ATQ cada 1 s; 5 golpes Petrifican 6 s.",
          },
          {
            type: "Ataque especial",
            name: "Disparo de Tierra",
            meta: "CD 20 s · 1 golpe · Daño 96% · Coste 325 T·188 M",
            description:
              "96% ATQ; con Corazón de la Tierra, -30% ATQ enemigo por 40 s.",
          },
          {
            type: "Definitiva",
            name: "Alzamiento Terrestre",
            meta: "CD 10 s · 1 golpe · Daño 219% · Cargas 2",
            description:
              "219% ATQ; -20% Resistencia a Tierra por 40 s si el enemigo tiene velocidad reducida.",
          },
          {
            type: "Habilidad de relevo",
            name: "Arte Aplastante",
            meta: "4 golpes · Daño 72% · Coste 650 M",
            description: "Ataque de relevo con nunchakus.",
          },
          {
            type: "Pasiva",
            name: "Aliento de los Gigantes",
            meta: "1 golpe",
            description:
              "Tras 20 golpes otorga Corazón de la Tierra por 20 s a aliados (provoca 5 s la primera vez, barrera 15% PS máx. y cura 10% DEF cada 0.5 s).",
          },
        ],
      },
    ],
  },
  {
    id: "drake",
    name: "Drake",
    rarity: "SSR",
    role: "Atacante",
    image: "/personajes/Drake.webp",
    elements: ["Rayo"],
    weapons: ["Espadón", "Bastón", "Espada larga"],
    stats: {
      hp: "2,000",
      atk: "250",
      def: "200",
      spd: "500",
      accuracy: "80",
      block: "50",
      crit: "10",
    },
    story:
      "Como rey de los Dracos, siente un profundo amor y devoción por su pueblo. Al saber que su gente estaba condenada a perecer, juró resucitar al Dragón Anciano y guiar a los Dracos hacia una nueva era de prosperidad.",
    adventurePassive: {
      name: "Detección de Tesoros",
      description:
        "Resalta los cofres del tesoro cercanos detectando la tenue energía que permanece en ellos (el efecto se activa al obtener al héroe).",
    },
    masteries: [
      {
        weapon: "Maestría de Espadón",
        role: "Atacante",
        element: "Rayo",
        skills: [
          {
            type: "Ataque normal",
            name: "Hoja Relámpago",
            meta: "7 golpes · Daño 181% · Medidor +18 · Magia +6",
            description: "Ataque básico con espadón de rayo.",
          },
          {
            type: "Habilidad normal",
            name: "Corriente Relámpago",
            meta: "CD 18 s · 3 golpes · Daño 276% · Coste 176 T·154 M",
            description:
              "276% ATQ; obtiene Magia del Rey por 20 s en el primer golpe (máx. 3; +10% ATQ de Rayo y +5% Prob. Crít. por acumulación).",
          },
          {
            type: "Ataque especial",
            name: "Tajo Perforante",
            meta: "CD 7.5 s · 2 golpes · Daño 177% · Coste 76 T·33 M",
            description:
              "177% ATQ; reduce el CD de Habilidad normal en 1 s por golpe (+2 s si Estallido de Rayo está activo).",
          },
          {
            type: "Definitiva",
            name: "Ira del Dragón de Rayo",
            meta: "CD 10 s · 3 golpes · Daño 461% · Cargas 2",
            description:
              "461% ATQ; +30% daño por acumulación de Magia del Rey y -50% CD de Habilidad normal en el primer golpe.",
          },
          {
            type: "Habilidad de relevo",
            name: "Golpe del Dragón de Rayo",
            meta: "1 golpe · Daño 129% · Coste 225 M",
            description:
              "Obtiene Rey de los Dracos por ? s contra Estallido de Rayo activo.",
          },
          {
            type: "Pasiva",
            name: "Rey de los Dragones",
            meta: "1 golpe",
            description:
              "Usar Habilidad normal otorga +10% de reducción de enfriamiento por 10 s (máx. 3).",
          },
        ],
      },
      {
        weapon: "Maestría de Bastón",
        role: "Soporte",
        element: "Rayo",
        skills: [
          {
            type: "Ataque normal",
            name: "Vara de Rayo",
            meta: "9 golpes · Daño 84% · Medidor +27 · Magia +6",
            description: "Ataque básico con bastón de rayo.",
          },
          {
            type: "Habilidad normal",
            name: "Lanza de Rayo",
            meta: "CD 13.2 s · 1 golpe · Daño 114% · Coste 445 T·192 M",
            description:
              "114% ATQ; aplica Descarga por 10 s contra 3+ acumulaciones de Corriente Eléctrica.",
          },
          {
            type: "Ataque especial",
            name: "Tempestad de Rayo",
            meta: "CD 8.5 s · 4 golpes · Daño 61% · Coste 258 T·55 M",
            description:
              "61% ATQ; aplica 2 acumulaciones de Corriente Eléctrica por 40 s (máx. 5) y Parálisis si está en Descarga.",
          },
          {
            type: "Definitiva",
            name: "Sobrecarga de Rayo",
            meta: "CD 10 s · 18 golpes · Daño 191% · Cargas 3",
            description:
              "191% ATQ; +6% daño por golpe con 5+ Corriente Eléctrica y crítico asegurado si está Paralizado.",
          },
          {
            type: "Habilidad de relevo",
            name: "Golpe de Bastón de Rayo",
            meta: "3 golpes · Daño 62% · Coste 350 M",
            description: "El golpe final aplica Descarga por 10 s.",
          },
          {
            type: "Pasiva",
            name: "Autoridad Real",
            meta: "1 golpe",
            description:
              "Ataque normal aplica Corriente Eléctrica por 40 s (máx. 5); +5% ATQ de Rayo por acumulación para aliados y +15% Prob. Crít. si está Paralizado.",
          },
        ],
      },
      {
        weapon: "Maestría de Espada larga",
        role: "Ruptor",
        element: "Rayo",
        skills: [
          {
            type: "Ataque normal",
            name: "Tajo Relámpago",
            meta: "4 golpes · Daño 101% · Medidor +21 · Magia +7",
            description: "Ataque básico con espada larga de rayo.",
          },
          {
            type: "Habilidad normal",
            name: "Pulso",
            meta: "CD 20.9 s · 1 golpe · Coste 169 T·134 M",
            description:
              "Otorga Pulso a aliados por 20 s (3% ATQ cada 0.3 s y +30 Medidor de Estallido cada 5 golpes).",
          },
          {
            type: "Ataque especial",
            name: "Tajo de Rayo",
            meta: "CD 10.4 s · 5 golpes · Daño 105% · Coste 80 T·31 M",
            description:
              "105% ATQ; +20 Medidor de Estallido cada 3 golpes mientras Pulso esté activo.",
          },
          {
            type: "Definitiva",
            name: "Hoja Fantasma",
            meta: "CD 10 s · 1 golpe · Daño 239% · Cargas 3",
            description:
              "239% ATQ y reduce Resistencia a Estallido de Rayo un 30% por 30 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Tajo de Trueno",
            meta: "1 golpe · Daño 88% · Coste 175 M",
            description: "Ataque de relevo con espada larga.",
          },
          {
            type: "Pasiva",
            name: "El Rey en Armas",
            meta: "1 golpe · Daño 30%",
            description:
              "Aumenta la eficiencia de Estallido de Rayo en un 30% mientras Pulso esté activo.",
          },
        ],
      },
    ],
  },
  {
    id: "dredrin",
    name: "Dredrin",
    rarity: "SR",
    role: "Guardián",
    image: "/personajes/Dredrin.webp",
    elements: ["Tierra", "Físico", "Sagrado"],
    weapons: ["Espada y escudo", "Hacha", "Estoque"],
    stats: {
      hp: "1,200",
      atk: "200",
      def: "160",
      spd: "500",
      accuracy: "50",
      block: "30",
      crit: "5",
    },
    story:
      "Un Caballero Sagrado aprendiz del Reino de Liones; demostró una habilidad excepcional al obtener el título con apenas trece años. Es un alma gentil con un profundo afecto por las flores y las plantas.",
    adventurePassive: {
      name: "Jardín de Vitalidad",
      description:
        "Restaura y aumenta temporalmente el Aguante tuyo y de los miembros de tu grupo durante un tiempo determinado.",
    },
    masteries: [
      {
        weapon: "Maestría de Espada y escudo",
        role: "Guardián",
        element: "Tierra",
        skills: [
          {
            type: "Ataque normal",
            name: "Tajo de Guardia",
            meta: "7 golpes · Daño 115% · Medidor +33 · Magia +15",
            description: "Ataque básico con espada y escudo.",
          },
          {
            type: "Habilidad normal",
            name: "Aplastamiento de Escudo",
            meta: "CD 16.2 s · 1 golpe · Daño 70% · Coste 325 T·383 M",
            description:
              "70% ATQ; cada golpe añade 30% de DEF como daño adicional.",
          },
          {
            type: "Ataque especial",
            name: "Campo de Escudo",
            meta: "1 golpe · Daño 50%",
            description:
              "Barrera del 50% DEF e inmunidad a Reacciones hasta 10 s; recibir golpes sube DEF aliada un 5% por 40 s (máx. 5).",
          },
          {
            type: "Definitiva",
            name: "Jardín Puro",
            meta: "CD 10 s · 1 golpe · Cargas 2",
            description:
              "Sube DEF aliada un 20% y PS máx. en 100% de la DEF del héroe por 20 s.",
          },
          {
            type: "Habilidad de relevo",
            name: "Aterrizaje de Espada",
            meta: "1 golpe · Daño 72% · Coste 650 M",
            description: "Ataque de relevo con espada y escudo.",
          },
          {
            type: "Pasiva",
            name: "Determinación Férrea",
            meta: "1 golpe · Daño 30%",
            description:
              "Al recibir un golpe con 30% PS o menos, otorga Barreras del 18% PS máx. por 20 s (CD 60 s).",
          },
        ],
      },
      {
        weapon: "Maestría de Hacha",
        role: "Soporte",
        element: "Físico",
        skills: [
          {
            type: "Ataque normal",
            name: "Tajo de Cuerpo Entero",
            meta: "7 golpes · Daño 83% · Medidor +47 · Magia +10",
            description: "Ataque básico con hacha.",
          },
          {
            type: "Habilidad normal",
            name: "Grito de Batalla",
            meta: "CD 17.3 s · 1 golpe · Daño 121% · Coste 538 T·233 M",
            description:
              "121% ATQ; restaura 300 de Medidor de Relevo contra Petrificación, Congelación, Aturdimiento o Parálisis.",
          },
          {
            type: "Ataque especial",
            name: "Impacto de Poder",
            meta: "1 golpe · Daño 71%",
            description:
              "71% / 119% ATQ según carga; carga máxima Aturde 5 s.",
          },
          {
            type: "Definitiva",
            name: "Grito de Gigante",
            meta: "CD 10 s · 2 golpes · Daño 186% · Cargas 2",
            description:
              "186% ATQ; +30% daño contra Petrificación, Congelación, Aturdimiento o Parálisis.",
          },
          {
            type: "Habilidad de relevo",
            name: "Uppercut de Hacha",
            meta: "1 golpe · Daño 63% · Coste 350 M",
            description: "Ataque de relevo con hacha.",
          },
          {
            type: "Pasiva",
            name: "Sentido de Batalla",
            meta: "1 golpe",
            description:
              "Reduce DEF enemiga un 10% por 30 s contra Petrificación, Congelación, Aturdimiento o Parálisis.",
          },
        ],
      },
      {
        weapon: "Maestría de Estoque",
        role: "Soporte",
        element: "Sagrado",
        skills: [
          {
            type: "Ataque normal",
            name: "Bayoneta Divina",
            meta: "7 golpes · Daño 61% · Medidor +18 · Magia +4",
            description: "Ataque básico con estoque.",
          },
          {
            type: "Habilidad normal",
            name: "Voluntad Divina",
            meta: "CD 17.6 s · 1 golpe · Daño 136% · Coste 545 T·236 M",
            description: "136% ATQ; cada golpe restaura 50 de Medidor Mágico.",
          },
        ],
      },
    ],
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState(CHARACTERS[0].id);
  const [activeMasteryIndex, setActiveMasteryIndex] = useState(0);

  const filteredCharacters = useMemo(() => {
    return CHARACTERS.filter((char) => {
      const matchesRarity =
        rarityFilter === "ALL" || char.rarity === rarityFilter;
      const matchesSearch =
        char.name.toLowerCase().includes(search.toLowerCase()) ||
        char.elements.some((el) =>
          el.toLowerCase().includes(search.toLowerCase())
        ) ||
        char.weapons.some((wp) =>
          wp.toLowerCase().includes(search.toLowerCase())
        );
      return matchesRarity && matchesSearch;
    });
  }, [search, rarityFilter]);

  const selectedCharacter =
    CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];

  const activeMastery =
    selectedCharacter.masteries[activeMasteryIndex] ||
    selectedCharacter.masteries[0];

  const handleSelectCharacter = (id) => {
    setSelectedId(id);
    setActiveMasteryIndex(0);
  };

  return (
    <div className="min-h-screen bg-[#0b0d12] text-slate-100">
      <header className="border-b border-amber-500/20 bg-[#10131b]/95 backdrop-blur sticky top-0 z-20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-amber-400/90">
              Seven Deadly Sins: Origin
            </p>
            <h1 className="text-2xl font-bold tracking-wide text-amber-100">
              MAHU — Compendio de Personajes
            </h1>
          </div>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-sm font-medium text-amber-200 transition hover:bg-amber-500/20"
          >
            YouTube @Mahu-
          </a>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-12">
        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-slate-800 bg-[#121622] p-4 space-y-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por nombre, elemento o arma..."
              className="w-full rounded-xl border border-slate-700 bg-[#0b0d12] px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
            <div className="flex gap-2">
              {["ALL", "SSR", "SR"].map((rarity) => (
                <button
                  key={rarity}
                  onClick={() => setRarityFilter(rarity)}
                  className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    rarityFilter === rarity
                      ? "bg-amber-400 text-slate-950"
                      : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                  }`}
                >
                  {rarity === "ALL" ? "Todos" : rarity}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {filteredCharacters.map((char) => {
              const active = char.id === selectedCharacter.id;
              return (
                <button
                  key={char.id}
                  onClick={() => handleSelectCharacter(char.id)}
                  className={`group overflow-hidden rounded-2xl border text-left transition ${
                    active
                      ? "border-amber-400 bg-amber-500/10 ring-1 ring-amber-400/50"
                      : "border-slate-800 bg-[#121622] hover:border-slate-600"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <img
                      src={char.image}
                      alt={char.name}
                      className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-slate-100">
                        {char.name}
                      </span>
                      <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-300">
                        {char.rarity}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-400">
                      {char.elements.join(" · ")}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-[#121622]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-slate-950">
                <img
                  src={selectedCharacter.image}
                  alt={selectedCharacter.name}
                  className="h-full max-h-[420px] w-full object-cover object-top"
                />
              </div>
              <div className="space-y-4 p-6 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-amber-400 px-3 py-0.5 text-xs font-bold text-slate-950">
                    {selectedCharacter.rarity}
                  </span>
                  <span className="rounded-full border border-slate-700 px-3 py-0.5 text-xs text-slate-300">
                    {selectedCharacter.role}
                  </span>
                  {selectedCharacter.elements.map((el) => (
                    <span
                      key={el}
                      className={`rounded-full border px-3 py-0.5 text-xs ${
                        ELEMENT_STYLES[el] ||
                        "border-slate-700 bg-slate-800 text-slate-200"
                      }`}
                    >
                      {el}
                    </span>
                  ))}
                </div>

                <h2 className="text-3xl font-bold text-amber-100">
                  {selectedCharacter.name}
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  {selectedCharacter.story}
                </p>

                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {[
                    ["PS", selectedCharacter.stats.hp],
                    ["ATQ", selectedCharacter.stats.atk],
                    ["DEF", selectedCharacter.stats.def],
                    ["VEL", selectedCharacter.stats.spd],
                    ["PREC", selectedCharacter.stats.accuracy],
                    ["BLOQ", selectedCharacter.stats.block],
                    ["CRÍT %", selectedCharacter.stats.crit],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-slate-800 bg-[#0b0d12] p-2 text-center"
                    >
                      <div className="text-[10px] text-slate-400">{label}</div>
                      <div className="text-sm font-bold text-amber-200">
                        {val}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-amber-300">
                    Pasiva de aventura · {selectedCharacter.adventurePassive.name}
                  </div>
                  <p className="mt-1 text-sm text-slate-200">
                    {selectedCharacter.adventurePassive.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-[#121622] p-6 space-y-5">
            <div className="flex flex-wrap gap-2">
              {selectedCharacter.masteries.map((m, idx) => (
                <button
                  key={m.weapon}
                  onClick={() => setActiveMasteryIndex(idx)}
                  className={`rounded-xl border px-4 py-2 text-sm font-medium transition ${
                    idx === activeMasteryIndex
                      ? "border-amber-400 bg-amber-400/15 text-amber-200"
                      : "border-slate-700 bg-[#0b0d12] text-slate-300 hover:border-slate-500"
                  }`}
                >
                  <div>{m.weapon}</div>
                  <div className="text-[11px] text-slate-400">
                    {m.role} · {m.element}
                  </div>
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {activeMastery.skills.map((skill) => (
                <div
                  key={`${activeMastery.weapon}-${skill.type}-${skill.name}`}
                  className="rounded-2xl border border-slate-800 bg-[#0b0d12] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-400">
                        {skill.type}
                      </span>
                      <h3 className="text-lg font-bold text-slate-100">
                        {skill.name}
                      </h3>
                    </div>
                    {skill.meta && (
                      <span className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-300">
                        {skill.meta}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
