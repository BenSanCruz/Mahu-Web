import React, { useMemo, useState } from "react";

const YOUTUBE_URL = "https://www.youtube.com/@Mahu-";

const CHARACTERS = [
  {
    id: "ban",
    name: "Ban",
    rarity: "SSR",
    role: "Atacante",
    image: "/personajes/Ban.webp",
    elements: ["Físico", "Tierra", "Oscuridad"],
    weapons: ["Espadón", "Guanteletes", "Nunchakus"],
    stats: { hp: "2,000", atk: "250", def: "200", spd: "500", accuracy: "80", block: "50", crit: "10" },
    story: "Miembro de los 7 pecados capitales que porta la marca de la Avaricia. Obtuvo la inmortalidad tras beber de la Fuente de la Juventud en el Bosque del Rey Hada. Pese a su apariencia ruda, es un cocinero excepcional con un toque delicado.",
    adventurePassive: { name: "Cazador de Recompensas", description: "Pasiva de aventura registrada en el compendio de Ban." },
    masteries: [
      {
        weapon: "Maestría de Espadón",
        role: "Atacante",
        element: "Tierra",
        skills: [{ type: "Ataque normal", name: "Tajo de Tierra", description: "Maestría de Espadón registrada para Ban." }],
      },
      {
        weapon: "Maestría de Guanteletes",
        role: "Ruptor",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Puño Oscuro", meta: "10 golpes · Daño 129% · Medidor +12 · Magia +4", description: "Inflige daño igual al 129% del Ataque, con golpes críticos garantizados contra enemigos afectados por Brecha. 1.er golpe: 18%, 2.º: 20%, 3.º: 36%, 4.º: 55%." },
          { type: "Habilidad normal", name: '"Snatch"', meta: "CD 27.3 s · 2 golpes · Daño 79% · Coste 181 T·144 M", description: "El primer golpe inflige daño igual al 79% del Ataque y luego reduce la Defensa de Oscuridad en un 20% de la Defensa durante 30 s. Después, el golpe final inflige daño igual al 100% del Ataque y aumenta el Ataque de Oscuridad de todos los aliados en un 30% durante 30 s." },
          { type: "Ataque especial", name: "Uppercut Abismal", meta: "CD 10 s · 2 golpes · Daño 269% · Cargas 2", description: "Inflige daño igual al 269% del Ataque y aplica Brecha durante 6 s. Brecha: reduce toda la Resistencia a Estallido Elemental en 10 y aumenta el daño de Oscuridad recibido en un 150%." },
          { type: "Definitiva", name: "Estallido Negro", meta: "CD 19.6 s · 2 golpes · Daño 111% · Coste 111 T·43 M", description: "Inflige daño igual al 111% del Ataque. Usar un Ataque Combinado basado en la Definitiva del héroe potencia la Habilidad normal un 20% (se consume al usarla una vez): hace 25% de daño y congela la duración del Estallido de Oscuridad activo durante 30 s." },
          { type: "Habilidad de relevo", name: "Golpe de Emboscada", meta: "2 golpes · Daño 87% · Coste 175 M", description: "Ataque de relevo con guanteletes de Ban." },
          { type: "Pasiva", name: "Instinto Ladrón", meta: "1 golpe", description: 'Cada 10 golpes a un enemigo sin Estallido activo aplica "Snatch" durante 30 s y aumenta el Daño Crítico de Ataque normal en un 100% contra objetivos con "Snatch". Si hay Estallido de Oscuridad activo, aumenta el daño por debilidad de Oscuridad en un 10% durante 15 s; al recibir golpes del equipo, sube el Ataque de Oscuridad del equipo durante 10 s en 0.6% del ATQ de Ban por golpe (hasta 20 veces, máx. 3000).' },
        ],
      },
      {
        weapon: "Maestría de Nunchakus",
        role: "Atacante",
        element: "Físico",
        skills: [
          { type: "Ataque normal", name: "Cadena Triple", meta: "7 golpes · Daño 160% · Medidor +14 · Magia +5", description: "Inflige daño igual al 160% del Ataque y reduce el enfriamiento del Ataque especial en 1 s cada vez que golpea a un enemigo afectado por Cadena." },
          { type: "Habilidad normal", name: "Embestida Espiral", meta: "CD 18.6 s · 6 golpes · Daño 208% · Coste 151 T·132 M", description: "Inflige daño igual al 208% del Ataque al enemigo y aumenta todo el Ataque Elemental del héroe en un 30% durante 30 s." },
          { type: "Ataque especial", name: "Giro Rápido", meta: "CD 15.6 s · 8 golpes · Daño 404% · Coste 14 T·5 M", description: "Inmune a Reacciones al lanzar e inflige daño igual al 404% del Ataque. El Daño Crítico aumenta en un 20% por acumulación de Cadena." },
          { type: "Definitiva", name: "Cacería del Zorro", meta: "CD 10 s · 2 golpes · Daño 182% · Cargas 2", description: "Inflige daño igual al 182% del Ataque y aumenta el daño infligido en un 12% durante 10 s por acumulación de Cadena." },
          { type: "Habilidad de relevo", name: "Golpe en Cadena", meta: "5 golpes · Daño 125% · Coste 225 M", description: "Ataque de relevo con nunchakus de Ban." },
          { type: "Pasiva", name: "Ritmo Estimulante", meta: "1 golpe · Daño 90%", description: "Aumenta el Ataque del héroe en un 90% en todos los elementos excepto Físico. Cada 3 golpes inflige Cadena por 20 s (máx. 5)." },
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
    stats: { hp: "1,200", atk: "200", def: "160", spd: "500", accuracy: "50", block: "30", crit: "5" },
    story: "Aunque es un demonio, admira en secreto a los 7 pecados capitales que derrotaron al Rey Demonio y a los 10 mandamientos. Normalmente adopta la forma de un hombre alto y atlético, pero puede transformarse en un monstruo pequeño cuando la situación lo requiere.",
    adventurePassive: { name: "Reducir tamaño", description: "Se convierte en un pequeño demonio capaz de volar." },
    masteries: [
      {
        weapon: "Maestría de Hacha",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Hendedor de Sombras", meta: "4 golpes · Daño 160% · Medidor +21 · Magia +6", description: "Ataque básico con hacha de atributo Oscuridad." },
          { type: "Habilidad normal", name: "Golpe Oscuro", meta: "CD 14 s · 2 golpes · Daño 188% · Coste 147 T·129 M", description: "Inflige daño igual al 188% del Ataque al enemigo y lo atrae hacia el centro." },
          { type: "Ataque especial", name: "Aplastador del Abismo", meta: "1 golpe · Daño 166%", description: "Inflige 166% / 237% del Ataque según carga (100% adicional en sobrecarga)." },
          { type: "Definitiva", name: "Enjambre Mortal", meta: "CD 10 s · 1 golpe · Cargas 2", description: "+30% daño de Oscuridad por 20 s y luego 380% del Ataque." },
          { type: "Habilidad de relevo", name: "Tajo de Hacha Oscura", meta: "2 golpes · Daño 129% · Coste 225 M", description: "Ataque de relevo con hacha." },
          { type: "Pasiva", name: "Alborotador", meta: "1 golpe · Daño 45%", description: "+45% Daño Crítico contra Estallido de Oscuridad activo." },
        ],
      },
      {
        weapon: "Maestría de Espadas dobles",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Tajo Sombrío Dual", meta: "12 golpes · Daño 162% · Medidor +10 · Magia +3", description: "Ataque básico rápido con espadas dobles." },
          { type: "Habilidad normal", name: "Aniquilación", meta: "CD 20.9 s · 2 golpes · Daño 263% · Coste 197 T·173 M", description: "263% ATQ; ataques por la espalda reinician el CD del Ataque especial." },
          { type: "Ataque especial", name: "Tajo Abismal Dual", meta: "CD 14 s · 1 golpe · Coste 115 T·49 M", description: "+10% daño de Oscuridad por 20 s (máx. 3) y teletransporte a la espalda por 165% ATQ." },
          { type: "Definitiva", name: "El Fin", meta: "CD 10 s · 5 golpes · Daño 326% · Cargas 3", description: "326% ATQ + 32% extra por golpe con Estallido de Oscuridad; el golpe final lo elimina." },
          { type: "Habilidad de relevo", name: "Danza de Espadas", meta: "4 golpes · Daño 120% · Coste 225 M", description: "Ataque de relevo con espadas dobles." },
          { type: "Pasiva", name: "Blitz", meta: "1 golpe · Daño 35%", description: "Ataques por la espalda aumentan el daño en un 35%." },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Soporte",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Puño Oscuro", meta: "5 golpes · Daño 74% · Medidor +54 · Magia +11", description: "Ataque básico a distancia con grimorio." },
          { type: "Habilidad normal", name: "El Pícaro", meta: "CD 20 s · 1 golpe · Coste 600 T·260 M", description: "Señuelo que provoca 5 s y sigilo 10 s; al desaparecer explota y aturde 3 s." },
          { type: "Ataque especial", name: "Activación de Estallido Oscuro", meta: "CD 15 s · 1 golpe · Coste 381 T·81 M", description: "Potencia Ataques normales 10 s (111%); 4 golpes reducen Resistencia a Oscuridad 15% por 40 s." },
          { type: "Definitiva", name: "Escenario Solitario", meta: "CD 10 s · 2 golpes · Daño 191% · Cargas 3", description: "191% ATQ en rango por 10 s; aplica Maldición 15 s y +1 s a Estallido de Oscuridad." },
          { type: "Habilidad de relevo", name: "Llamarada Oscura", meta: "1 golpe · Daño 56% · Coste 350 M", description: "Ataque de relevo con grimorio." },
          { type: "Pasiva", name: "Mofa", meta: "1 golpe · Daño 20%", description: "Aliados hacen +20% daño de Oscuridad contra malditos." },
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
    stats: { hp: "2,000", atk: "250", def: "200", spd: "500", accuracy: "80", block: "50", crit: "10" },
    story: "Una erudita misteriosa de origen desconocido. Aunque a menudo habla y actúa en acertijos, posee un conocimiento muy superior al de los demás. Por razones desconocidas, permanece cerca de Tristan, ofreciéndole consejos crípticos pero perspicaces.",
    adventurePassive: { name: "Fractura Espacial", description: "Invoca un clon en una ubicación designada, tras lo cual puedes teletransportarte a ese lugar durante un tiempo determinado." },
    masteries: [
      {
        weapon: "Maestría de Estoque",
        role: "Ruptor",
        element: "Viento",
        skills: [
          { type: "Ataque normal", name: "Aluvión de Inscripciones", meta: "6 golpes · Daño 138% · Medidor +10 · Magia +4", description: "Ataque básico con estoque." },
          { type: "Habilidad normal", name: "Tajo de Tormenta", meta: "CD 17.5 s · 1 golpe · Daño 151% · Coste 123 T·97 M", description: "151% ATQ; contra Grieta Dimensional consume acumulación y hace 3 golpes críticos del 50%." },
          { type: "Ataque especial", name: "Persecución de Inscripción: Cadena Perforante", meta: "1 golpe · Daño 10%", description: "Inmune a Reacciones; 10% ATQ y sube Medidor de Estallido cada 3 golpes." },
          { type: "Definitiva", name: "Inscripción Rúnica: Colapso", meta: "CD 10 s · 10 golpes · Daño 342% · Cargas 2", description: "342% ATQ; crítico asegurado y +20% daño de Viento recibido contra Grieta Dimensional." },
          { type: "Habilidad de relevo", name: "Ráfaga de Inscripciones", meta: "8 golpes · Daño 89% · Coste 175 M", description: "Ataque de relevo con estoque." },
          { type: "Pasiva", name: "Inscripción de Grieta", meta: "1 golpe", description: "5 golpes aplican Grieta Espacial 20 s; Estallido de Viento la vuelve Grieta Dimensional 15 s." },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Guardián",
        element: "Hielo",
        skills: [
          { type: "Ataque normal", name: "Proyección Rúnica", meta: "6 golpes · Daño 81% · Medidor +29 · Magia +15", description: "81% ATQ y otorga Piedra Rúnica 30 s cada 5 golpes (máx. 3)." },
          { type: "Habilidad normal", name: "Runa de Escarcha: Despliegue", meta: "CD 18 s · 2 golpes · Daño 76% · Coste 314 T·370 M", description: "76% ATQ; con Despertar Rúnico 45% cada 0.5 s y Congela 6 s tras 5 golpes." },
          { type: "Habilidad de relevo", name: "Runa de Escarcha: Impacto Demoledor", meta: "6 golpes · Daño 74% · Coste 650 M", description: "Ataque de relevo con grimorio de escarcha." },
          { type: "Pasiva", name: "Resonancia de Runa de Escarcha", meta: "1 golpe", description: "+6% daño de Frío aliado y -3% daño recibido por Piedra/Guardián Rúnico." },
        ],
      },
      {
        weapon: "Maestría de Bastón",
        role: "Atacante",
        element: "Viento",
        skills: [
          { type: "Ataque normal", name: "Proyección Dimensional", meta: "10 golpes · Daño 149% · Medidor +14 · Magia +5", description: "Ataque básico con bastón." },
          { type: "Habilidad normal", name: "Ola Dimensional", meta: "CD 21.4 s · 1 golpe · Coste 170 T·149 M", description: "Zona 7.5 s; si 2 se superponen activa Desgarro Dimensional 10 s." },
          { type: "Ataque especial", name: "Mejora Dimensional", meta: "CD 25.8 s · 1 golpe · Coste 167 T·72 M", description: "Zona 15 s con +20% Prob. Crít. y +40% Daño Crítico." },
          { type: "Definitiva", name: "Dominación Dimensional", meta: "CD 10 s · 1 golpe · Cargas 3", description: "Despertar Dimensional 12 s potenciando Ataques normales." },
          { type: "Habilidad de relevo", name: "Brecha Dimensional", meta: "1 golpe · Daño 139% · Coste 225 M", description: "Ataque de relevo con bastón." },
          { type: "Pasiva", name: "Resonancia de Runa Dimensional", meta: "1 golpe · Daño 25%", description: "+25% daño de Viento por 20 s al activar zonas (máx. 75%)." },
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
    stats: { hp: "2,000", atk: "250", def: "200", spd: "500", accuracy: "80", block: "50", crit: "10" },
    story: "Un hada transportada desde un pasado distante. Se dice que creó un artefacto misterioso mientras investigaba con exploradores de diversas razas. Se cruza con Tristan y el grupo en Britannia.",
    adventurePassive: { name: "Toque Artesanal", description: "Desbloquea planos de fabricación exclusivos y amplía la cola de fabricación consecutiva." },
    masteries: [
      {
        weapon: "Maestría de Espada y escudo",
        role: "Atacante",
        element: "Tierra",
        skills: [
          { type: "Ataque normal", name: "Técnica Secreta de Hada: Golpes Salvajes", meta: "4 golpes · Daño 156% · Medidor +22 · Magia +6", description: "156% ATQ; con [Daisy y Domby] 198% y reduce CD del Ataque especial." },
          { type: "Habilidad normal", name: "¡Ayúdame, Domby!", meta: "CD 15 s · 1 golpe · Daño 253% · Coste 118 T·103 M", description: "Activa o consume [Daisy y Domby] por 253% ATQ." },
          { type: "Ataque especial", name: "¡Bloquéalo, Domby!", meta: "CD 12 s · 1 golpe · Daño 90% · Coste 103 T·44 M", description: "-90% daño recibido y Carga de Energía 20 s." },
          { type: "Definitiva", name: "¡Vete!", meta: "CD 10 s · 1 golpe · Daño 319% · Cargas 2", description: "Hada de la Tierra 20 s y 5 acumulaciones de Carga de Energía." },
          { type: "Habilidad de relevo", name: "Aquí Viene Daisy", meta: "1 golpe · Daño 160% · Coste 225 M", description: "Ataque de relevo con espada y escudo." },
          { type: "Pasiva", name: "Mi Amigo Domby", meta: "1 golpe · Daño 50%", description: "+50% eficiencia de carga mágica." },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Soporte",
        element: "Trueno",
        skills: [
          { type: "Ataque normal", name: "Bomba Frutal", meta: "4 golpes · Daño 75% · Medidor +53 · Magia +10", description: "Ataque básico con grimorio de trueno." },
          { type: "Habilidad normal", name: "Invocar Farola Eléctrica", meta: "CD 12 s · 1 golpe · Coste 417 T·181 M", description: "Invoca Farola Eléctrica 20 s." },
          { type: "Ataque especial", name: "¡Despertar Eléctrico!", meta: "CD 8.4 s · 1 golpe · Coste 256 T·54 M", description: "+15% Daño Crítico aliado 40 s." },
          { type: "Definitiva", name: "¡Aluvión Frutal!", meta: "CD 10 s · 2 golpes · Daño 178% · Cargas 2", description: "178% ATQ y -50% DEF crítica 10 s." },
          { type: "Habilidad de relevo", name: "Aquí Viene Daisy", meta: "1 golpe · Daño 54% · Coste 350 M", description: "Ataque de relevo con grimorio." },
          { type: "Pasiva", name: "Carga Estática", meta: "1 golpe", description: "Aplica Electroimán 40 s (-20% Resistencia Crítica)." },
        ],
      },
      {
        weapon: "Maestría de Varita",
        role: "Soporte",
        element: "Viento",
        skills: [
          { type: "Ataque normal", name: "Orden del Hada", meta: "5 golpes · Daño 77% · Medidor +55 · Magia +11", description: "Ataque básico con varita." },
          { type: "Habilidad normal", name: "Bomba de Semillas", meta: "CD 18.2 s · 4 golpes · Daño 106% · Coste 559 T·242 M", description: "Reduce Resistencia Crítica 6% por 40 s (máx. 4)." },
          { type: "Ataque especial", name: "Fruta Destello", meta: "1 golpe", description: "11% ATQ cada 0.8 s y +5% Prob. Crít. aliado." },
          { type: "Definitiva", name: "Incensario Excéntrico", meta: "CD 10 s · 1 golpe · Cargas 3", description: "-20% Resistencia a Viento y aplica Semilla de Viento." },
          { type: "Habilidad de relevo", name: "Aquí Viene Daisy", meta: "1 golpe · Daño 59% · Coste 350 M", description: "Ataque de relevo con varita." },
          { type: "Pasiva", name: "Chica Excéntrica", meta: "1 golpe", description: "Críticos aliados aplican Semilla de Viento 20 s." },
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
    stats: { hp: "2,000", atk: "250", def: "200", spd: "500", accuracy: "80", block: "50", crit: "10" },
    story: 'Un demonio de The Ten Commandments con el Mandamiento de Pureza y el poder "Combo Star".',
    adventurePassive: { name: "Estómago de Hierro", description: "Inmune al efecto Lleno; su velocidad nunca se reduce." },
    masteries: [
      {
        weapon: "Maestría de Espadón",
        role: "Soporte",
        element: "Fuego",
        skills: [
          { type: "Ataque normal", name: "Pelea de Espadas", meta: "9 golpes · Daño 65% · Medidor +43 · Magia +8", description: "Ataque básico con espadón." },
          { type: "Habilidad normal", name: "Golpe Desgarrador", meta: "CD 27 s · 4 golpes · Daño 114% · Coste 658 T·285 M", description: "Sube ATQ de Fuego aliado y hace 114% ATQ + 13% PS restantes." },
          { type: "Ataque especial", name: "Corte Cruzado", meta: "CD 16 s · 4 golpes · Daño 66% · Coste 340 T·72 M", description: "66% ATQ + 7% PS restantes y -20% DEF de Fuego 40 s." },
          { type: "Definitiva", name: "Terremoto Infernal", meta: "CD 10 s · 2 golpes · Cargas 2", description: "203% ATQ inicial + daño continuo por 10 s." },
          { type: "Habilidad de relevo", name: "Garra Ascendente", meta: "3 golpes · Daño 56% · Coste 350 M", description: "Ataque de relevo con espadón." },
          { type: "Pasiva", name: "Marca Ardiente", meta: "1 golpe · Daño 60%", description: "+60% Daño Crítico de Definitiva y Combinado para Fuego." },
        ],
      },
      {
        weapon: "Maestría de Hacha",
        role: "Soporte",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Asalto Nocturno", meta: "9 golpes · Daño 69% · Medidor +42 · Magia +7", description: "Ataque básico con hacha." },
          { type: "Habilidad normal", name: "Cruz Ascendente", meta: "CD 21 s · 2 golpes · Daño 206% · Coste 526 T·228 M", description: "206% ATQ y aplica Flor Nocturna 20 s." },
          { type: "Ataque especial", name: "Lanzamiento de Hacha", meta: "CD 10 s · 1 golpe · Daño 142% · Coste 227 T·48 M", description: "+50% daño de Habilidad normal para Oscuridad 15 s." },
          { type: "Definitiva", name: "Tajo del Ocaso", meta: "CD 10 s · 2 golpes · Daño 313% · Cargas 2", description: "+60% Daño Crítico contra Estallido de Oscuridad." },
          { type: "Habilidad de relevo", name: "Estocada Abismal", meta: "2 golpes · Daño 56% · Coste 350 M", description: "Ataque de relevo con hacha." },
          { type: "Pasiva", name: "Carga Oscura", meta: "1 golpe", description: "Reduce Resistencia a Oscuridad 3% por golpe (máx. 10)." },
        ],
      },
      {
        weapon: "Maestría de Guanteletes",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Embestida de Golpes", meta: "5 golpes · Daño 139% · Medidor +14 · Magia +5", description: "Ataque básico con guanteletes." },
          { type: "Habilidad normal", name: "Patada Persecutora", meta: "CD 25 s · 2 golpes · Daño 501% · Coste 92 T·83 M", description: "501% ATQ y aplica Duelo 15 s." },
          { type: "Ataque especial", name: "Embestida Salvaje", meta: "CD 17 s · 4 golpes · Daño 574% · Coste 23 T·7 M", description: "Inmune a Reacciones; 574% ATQ total." },
          { type: "Definitiva", name: '"Combo Star"', meta: "CD 10 s · 34 golpes · Daño 1150% · Cargas 2", description: "1150% ATQ y aturde 3 s." },
          { type: "Habilidad de relevo", name: "Impacto en Caída", meta: "1 golpe · Daño 120% · Coste 225 M", description: "Ataque de relevo con guanteletes." },
          { type: "Pasiva", name: "Amplificador de Combo", meta: "1 golpe", description: "Otorga Combo de Golpes 5 s (máx. 50)." },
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
    stats: { hp: "2,000", atk: "250", def: "200", spd: "500", accuracy: "80", block: "50", crit: "10" },
    story: "Miembro de The Seven Deadly Sins con la marca de la Envidia.",
    adventurePassive: { name: "Invocar Roca", description: "Reúne el poder de la tierra para invocar rocas desde el suelo." },
    masteries: [
      {
        weapon: "Maestría de Hacha",
        role: "Atacante",
        element: "Tierra",
        skills: [
          { type: "Ataque normal", name: "Hendedor de Tierra", meta: "4 golpes · Daño 109% · Medidor +23 · Magia +7", description: "Ataque básico con hacha." },
          { type: "Habilidad normal", name: "Tajo Cargado", meta: "CD 20 s · 1 golpe · Daño 205% · Coste 191 T·167 M", description: "205% ATQ; +50% Daño Crítico con Estallido de Tierra." },
          { type: "Ataque especial", name: "Impacto Sísmico", meta: "1 golpe · Daño 100%", description: "100% / 307% ATQ según carga." },
          { type: "Definitiva", name: "Ráfaga Rocosa", meta: "CD 10 s · 2 golpes · Daño 371% · Cargas 3", description: "371% ATQ y aplica Rompedor 10 s." },
          { type: "Habilidad de relevo", name: "Derribo", meta: "2 golpes · Daño 143% · Coste 225 M", description: "Crítico contra enemigos Petrificados." },
          { type: "Pasiva", name: "Chica Gigante", meta: "1 golpe · Daño 25%", description: "+25% daño contra Estallido de Tierra." },
        ],
      },
      {
        weapon: "Maestría de Guanteletes",
        role: "Ruptor",
        element: "Tierra",
        skills: [
          { type: "Ataque normal", name: "Puño de Tierra", meta: "6 golpes · Daño 103% · Medidor +21 · Magia +6", description: "103% ATQ; con Metal Pesado +20 Medidor por golpe." },
          { type: "Habilidad normal", name: "Embestida Marcial", meta: "CD 15 s · 1 golpe · Daño 181% · Coste 133 T·105 M", description: "181% ATQ y +30% DEF 30 s." },
          { type: "Ataque especial", name: "Patada Combinada", meta: "CD 5 s · 4 golpes · Daño 145% · Coste 30 T·10 M", description: "145% ATQ; con Metal Pesado +30 Medidor por golpe." },
          { type: "Definitiva", name: "Caída Metálica", meta: "CD 10 s · 1 golpe · Daño 278% · Cargas 3", description: "Metal Pesado 15 s y 278% ATQ." },
          { type: "Habilidad de relevo", name: "Derrumbe", meta: "1 golpe · Daño 88% · Coste 175 M", description: "Provoca 3 s." },
          { type: "Pasiva", name: "Arte Secreto de los Gigantes", meta: "1 golpe · Daño 10%", description: "+10% DEF como daño extra por golpe." },
        ],
      },
      {
        weapon: "Maestría de Nunchakus",
        role: "Guardián",
        element: "Tierra",
        skills: [
          { type: "Ataque normal", name: "Golpe de Tierra", meta: "11 golpes · Daño 87% · Medidor +38 · Magia +16", description: "Ataque básico con nunchakus." },
          { type: "Habilidad normal", name: "Arenas del Desierto", meta: "CD 30 s · 1 golpe · Coste 565 T·666 M", description: "-40% velocidad de movimiento y Petrifica 6 s tras 5 golpes." },
          { type: "Ataque especial", name: "Disparo de Tierra", meta: "CD 20 s · 1 golpe · Daño 96% · Coste 325 T·188 M", description: "96% ATQ; -30% ATQ enemigo con Corazón de la Tierra." },
          { type: "Definitiva", name: "Alzamiento Terrestre", meta: "CD 10 s · 1 golpe · Daño 219% · Cargas 2", description: "219% ATQ y -20% Resistencia a Tierra." },
          { type: "Habilidad de relevo", name: "Arte Aplastante", meta: "4 golpes · Daño 72% · Coste 650 M", description: "Ataque de relevo con nunchakus." },
          { type: "Pasiva", name: "Aliento de los Gigantes", meta: "1 golpe", description: "Otorga Corazón de la Tierra 20 s tras 20 golpes." },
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
    stats: { hp: "2,000", atk: "250", def: "200", spd: "500", accuracy: "80", block: "50", crit: "10" },
    story: "Rey de los Dracos devoto de su pueblo, decidido a resucitar al Dragón Anciano.",
    adventurePassive: { name: "Detección de Tesoros", description: "Resalta los cofres del tesoro cercanos." },
    masteries: [
      {
        weapon: "Maestría de Espadón",
        role: "Atacante",
        element: "Rayo",
        skills: [
          { type: "Ataque normal", name: "Hoja Relámpago", meta: "7 golpes · Daño 181% · Medidor +18 · Magia +6", description: "Ataque básico con espadón de rayo." },
          { type: "Habilidad normal", name: "Corriente Relámpago", meta: "CD 18 s · 3 golpes · Daño 276% · Coste 176 T·154 M", description: "276% ATQ y obtiene Magia del Rey 20 s." },
          { type: "Ataque especial", name: "Tajo Perforante", meta: "CD 7.5 s · 2 golpes · Daño 177% · Coste 76 T·33 M", description: "177% ATQ y reduce CD de Habilidad normal." },
          { type: "Definitiva", name: "Ira del Dragón de Rayo", meta: "CD 10 s · 3 golpes · Daño 461% · Cargas 2", description: "461% ATQ con escalado por Magia del Rey." },
          { type: "Habilidad de relevo", name: "Golpe del Dragón de Rayo", meta: "1 golpe · Daño 129% · Coste 225 M", description: "Obtiene Rey de los Dracos contra Estallido de Rayo." },
          { type: "Pasiva", name: "Rey de los Dragones", meta: "1 golpe", description: "+10% reducción de enfriamiento por Habilidad normal (máx. 3)." },
        ],
      },
      {
        weapon: "Maestría de Bastón",
        role: "Soporte",
        element: "Rayo",
        skills: [
          { type: "Ataque normal", name: "Vara de Rayo", meta: "9 golpes · Daño 84% · Medidor +27 · Magia +6", description: "Ataque básico con bastón de rayo." },
          { type: "Habilidad normal", name: "Lanza de Rayo", meta: "CD 13.2 s · 1 golpe · Daño 114% · Coste 445 T·192 M", description: "114% ATQ y aplica Descarga 10 s." },
          { type: "Ataque especial", name: "Tempestad de Rayo", meta: "CD 8.5 s · 4 golpes · Daño 61% · Coste 258 T·55 M", description: "61% ATQ; aplica Corriente Eléctrica y Parálisis." },
          { type: "Definitiva", name: "Sobrecarga de Rayo", meta: "CD 10 s · 18 golpes · Daño 191% · Cargas 3", description: "191% ATQ; crítico asegurado si está Paralizado." },
          { type: "Habilidad de relevo", name: "Golpe de Bastón de Rayo", meta: "3 golpes · Daño 62% · Coste 350 M", description: "Aplica Descarga 10 s al final." },
          { type: "Pasiva", name: "Autoridad Real", meta: "1 golpe", description: "Aplica Corriente Eléctrica 40 s (máx. 5)." },
        ],
      },
      {
        weapon: "Maestría de Espada larga",
        role: "Ruptor",
        element: "Rayo",
        skills: [
          { type: "Ataque normal", name: "Tajo Relámpago", meta: "4 golpes · Daño 101% · Medidor +21 · Magia +7", description: "Ataque básico con espada larga de rayo." },
          { type: "Habilidad normal", name: "Pulso", meta: "CD 20.9 s · 1 golpe · Coste 169 T·134 M", description: "Otorga Pulso a aliados 20 s." },
          { type: "Ataque especial", name: "Tajo de Rayo", meta: "CD 10.4 s · 5 golpes · Daño 105% · Coste 80 T·31 M", description: "105% ATQ y +20 Medidor de Estallido con Pulso." },
          { type: "Definitiva", name: "Hoja Fantasma", meta: "CD 10 s · 1 golpe · Daño 239% · Cargas 3", description: "239% ATQ y -30% Resistencia a Estallido de Rayo 30 s." },
          { type: "Habilidad de relevo", name: "Tajo de Trueno", meta: "1 golpe · Daño 88% · Coste 175 M", description: "Ataque de relevo con espada larga." },
          { type: "Pasiva", name: "El Rey en Armas", meta: "1 golpe · Daño 30%", description: "+30% eficiencia de Estallido de Rayo con Pulso activo." },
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
    stats: { hp: "1,200", atk: "200", def: "160", spd: "500", accuracy: "50", block: "30", crit: "5" },
    story: "Caballero Sagrado aprendiz de Liones que obtuvo el título a los trece años.",
    adventurePassive: { name: "Jardín de Vitalidad", description: "Restaura y aumenta temporalmente el Aguante del grupo." },
    masteries: [
      {
        weapon: "Maestría de Espada y escudo",
        role: "Guardián",
        element: "Tierra",
        skills: [
          { type: "Ataque normal", name: "Tajo de Guardia", meta: "7 golpes · Daño 115% · Medidor +33 · Magia +15", description: "Ataque básico con espada y escudo." },
          { type: "Habilidad normal", name: "Aplastamiento de Escudo", meta: "CD 16.2 s · 1 golpe · Daño 70% · Coste 325 T·383 M", description: "70% ATQ + 30% DEF adicional." },
          { type: "Ataque especial", name: "Campo de Escudo", meta: "1 golpe · Daño 50%", description: "Barrera 50% DEF e inmunidad a Reacciones." },
          { type: "Definitiva", name: "Jardín Puro", meta: "CD 10 s · 1 golpe · Cargas 2", description: "+20% DEF aliada y +100% DEF como PS máx. 20 s." },
          { type: "Habilidad de relevo", name: "Aterrizaje de Espada", meta: "1 golpe · Daño 72% · Coste 650 M", description: "Ataque de relevo con espada y escudo." },
          { type: "Pasiva", name: "Determinación Férrea", meta: "1 golpe · Daño 30%", description: "Barreras 18% PS máx. al caer a 30% PS o menos." },
        ],
      },
      {
        weapon: "Maestría de Hacha",
        role: "Soporte",
        element: "Físico",
        skills: [
          { type: "Ataque normal", name: "Tajo de Cuerpo Entero", meta: "7 golpes · Daño 83% · Medidor +47 · Magia +10", description: "Ataque básico con hacha." },
          { type: "Habilidad normal", name: "Grito de Batalla", meta: "CD 17.3 s · 1 golpe · Daño 121% · Coste 538 T·233 M", description: "121% ATQ y +300 Medidor de Relevo contra CC." },
          { type: "Ataque especial", name: "Impacto de Poder", meta: "1 golpe · Daño 71%", description: "71% / 119% ATQ; Aturde 5 s a carga máxima." },
          { type: "Definitiva", name: "Grito de Gigante", meta: "CD 10 s · 2 golpes · Daño 186% · Cargas 2", description: "186% ATQ; +30% daño contra CC." },
          { type: "Habilidad de relevo", name: "Uppercut de Hacha", meta: "1 golpe · Daño 63% · Coste 350 M", description: "Ataque de relevo con hacha." },
          { type: "Pasiva", name: "Sentido de Batalla", meta: "1 golpe", description: "-10% DEF enemiga 30 s contra CC." },
        ],
      },
      {
        weapon: "Maestría de Estoque",
        role: "Soporte",
        element: "Sagrado",
        skills: [
          { type: "Ataque normal", name: "Bayoneta Divina", meta: "7 golpes · Daño 61% · Medidor +18 · Magia +4", description: "Ataque básico con estoque." },
          { type: "Habilidad normal", name: "Voluntad Divina", meta: "CD 17.6 s · 1 golpe · Daño 136% · Coste 545 T·236 M", description: "136% ATQ y +50 Medidor Mágico por golpe." },
        ],
      },
    ],
  },
];

const boxStyle = { background: "#121622", border: "1px solid #1e293b", borderRadius: 16, padding: 16 };
const cardImgStyle = { width: "100%", height: 140, objectFit: "cover", objectPosition: "top", display: "block", background: "#090b10" };

export default function App() {
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState(CHARACTERS[0].id);
  const [activeMasteryIndex, setActiveMasteryIndex] = useState(0);

  const filteredCharacters = useMemo(() => {
    const q = search.toLowerCase();
    return CHARACTERS.filter((c) => {
      const okRarity = rarityFilter === "ALL" || c.rarity === rarityFilter;
      const okSearch =
        c.name.toLowerCase().includes(q) ||
        c.elements.some((e) => e.toLowerCase().includes(q)) ||
        c.weapons.some((w) => w.toLowerCase().includes(q));
      return okRarity && okSearch;
    });
  }, [search, rarityFilter]);

  const char = CHARACTERS.find((c) => c.id === selectedId) || CHARACTERS[0];
  const mastery = char.masteries[activeMasteryIndex] || char.masteries[0];

  return (
    <div style={{ minHeight: "100vh", background: "#0b0d12", color: "#f1f5f9", fontFamily: "system-ui, sans-serif" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 20, background: "#10131b", borderBottom: "1px solid rgba(245,158,11,0.25)", padding: "14px 16px" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: "0.2em", color: "#fbbf24", textTransform: "uppercase" }}>Seven Deadly Sins: Origin</div>
            <h1 style={{ margin: "2px 0 0", fontSize: 22, color: "#fef3c7" }}>MAHU — Compendio de Personajes</h1>
          </div>
          <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" style={{ color: "#fde68a", textDecoration: "none", border: "1px solid rgba(251,191,36,0.45)", background: "rgba(245,158,11,0.12)", padding: "8px 14px", borderRadius: 10, fontSize: 14, fontWeight: 600 }}>
            YouTube @Mahu-
          </a>
        </div>
      </header>

      <main style={{ maxWidth: 1280, margin: "0 auto", padding: "20px 16px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20, alignItems: "start" }}>
        <aside style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={boxStyle}>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por nombre, elemento o arma..." style={{ width: "100%", boxSizing: "border-box", padding: "10px 12px", borderRadius: 10, border: "1px solid #334155", background: "#0b0d12", color: "#f8fafc", marginBottom: 10 }} />
            <div style={{ display: "flex", gap: 8 }}>
              {["ALL", "SSR", "SR"].map((r) => (
                <button key={r} onClick={() => setRarityFilter(r)} style={{ flex: 1, padding: "8px", borderRadius: 10, border: "1px solid #334155", cursor: "pointer", fontWeight: 700, fontSize: 12, background: rarityFilter === r ? "#fbbf24" : "#1e293b", color: rarityFilter === r ? "#090d16" : "#e2e8f0" }}>
                  {r === "ALL" ? "Todos" : r}
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 12 }}>
            {filteredCharacters.map((c) => {
              const active = c.id === char.id;
              return (
                <button key={c.id} onClick={() => { setSelectedId(c.id); setActiveMasteryIndex(0); }} style={{ padding: 0, overflow: "hidden", borderRadius: 14, border: active ? "2px solid #fbbf24" : "1px solid #1e293b", background: "#121622", color: "#f1f5f9", textAlign: "left", cursor: "pointer" }}>
                  <img src={c.image} alt={c.name} style={cardImgStyle} />
                  <div style={{ padding: "8px 10px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 14 }}>
                      <span>{c.name}</span>
                      <span style={{ fontSize: 10, color: "#fde68a" }}>{c.rarity}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{c.elements.join(" · ")}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <section style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ ...boxStyle, padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <img src={char.image} alt={char.name} style={{ width: "100%", height: "100%", maxHeight: 360, objectFit: "cover", objectPosition: "top", display: "block", background: "#090b10" }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
                <span style={{ background: "#fbbf24", color: "#090d16", fontWeight: 700, fontSize: 11, padding: "3px 9px", borderRadius: 999 }}>{char.rarity}</span>
                <span style={{ border: "1px solid #334155", fontSize: 11, padding: "3px 9px", borderRadius: 999 }}>{char.role}</span>
                {char.elements.map((el) => <span key={el} style={{ border: "1px solid #334155", fontSize: 11, padding: "3px 9px", borderRadius: 999 }}>{el}</span>)}
              </div>
              <h2 style={{ margin: "0 0 8px", fontSize: 28, color: "#fef3c7" }}>{char.name}</h2>
              <p style={{ margin: "0 0 14px", fontSize: 14, lineHeight: 1.5, color: "#cbd5e1" }}>{char.story}</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(64px, 1fr))", gap: 6, marginBottom: 14 }}>
                {[["PS", char.stats.hp], ["ATQ", char.stats.atk], ["DEF", char.stats.def], ["VEL", char.stats.spd], ["PREC", char.stats.accuracy], ["BLOQ", char.stats.block], ["CRÍT %", char.stats.crit]].map(([k, v]) => (
                  <div key={k} style={{ background: "#0b0d12", border: "1px solid #1e293b", borderRadius: 10, padding: "6px 4px", textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: "#94a3b8" }}>{k}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#fde68a" }}>{v}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.28)", borderRadius: 12, padding: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#fbbf24", textTransform: "uppercase" }}>Pasiva de aventura · {char.adventurePassive.name}</div>
                <p style={{ margin: "4px 0 0", fontSize: 13 }}>{char.adventurePassive.description}</p>
              </div>
            </div>
          </div>

          <div style={boxStyle}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
              {char.masteries.map((m, i) => (
                <button key={m.weapon} onClick={() => setActiveMasteryIndex(i)} style={{ padding: "8px 12px", borderRadius: 12, border: i === activeMasteryIndex ? "1px solid #fbbf24" : "1px solid #334155", background: i === activeMasteryIndex ? "rgba(251,191,36,0.14)" : "#0b0d12", color: "#f8fafc", cursor: "pointer", textAlign: "left" }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{m.weapon}</div>
                  <div style={{ fontSize: 11, color: "#94a3b8" }}>{m.role} · {m.element}</div>
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {mastery.skills.map((s) => (
                <div key={`${mastery.weapon}-${s.type}-${s.name}`} style={{ background: "#0b0d12", border: "1px solid #1e293b", borderRadius: 12, padding: 12 }}>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 8 }}>
                    <div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#fbbf24", textTransform: "uppercase" }}>{s.type}</div>
                      <h3 style={{ margin: "2px 0 0", fontSize: 16 }}>{s.name}</h3>
                    </div>
                    {s.meta && <span style={{ fontSize: 11, color: "#cbd5e1", background: "#121622", border: "1px solid #334155", borderRadius: 8, padding: "4px 8px" }}>{s.meta}</span>}
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: 13, lineHeight: 1.5, color: "#cbd5e1" }}>{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
