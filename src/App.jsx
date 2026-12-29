import React, { useMemo, useState } from "react";

const YOUTUBE_URL = "https://www.youtube.com/@Mahu-";

const STYLES_CSS = `
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #0b0d12;
  color: #f1f5f9;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.mahu-header {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(16, 19, 27, 0.96);
  border-bottom: 1px solid rgba(245, 158, 11, 0.25);
}

.mahu-header-inner {
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.mahu-kicker {
  margin: 0;
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: #fbbf24;
}

.mahu-title {
  margin: 4px 0 0;
  font-size: 24px;
  color: #fef3c7;
}

.mahu-yt-link {
  color: #fde68a;
  text-decoration: none;
  border: 1px solid rgba(251, 191, 36, 0.45);
  background: rgba(245, 158, 11, 0.12);
  padding: 8px 14px;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
}

.mahu-main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px 16px;
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: 24px;
}

@media (max-width: 960px) {
  .mahu-main {
    grid-template-columns: 1fr;
  }
}

.mahu-panel {
  background: #121622;
  border: 1px solid #1e293b;
  border-radius: 20px;
  padding: 16px;
}

.mahu-search {
  width: 100%;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid #334155;
  background: #0b0d12;
  color: #f8fafc;
  font-size: 14px;
  margin-bottom: 10px;
}

.mahu-filters {
  display: flex;
  gap: 8px;
}

.mahu-filter-btn {
  flex: 1;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid #334155;
  background: #1e293b;
  color: #e2e8f0;
  font-weight: 700;
  font-size: 12px;
  cursor: pointer;
}

.mahu-filter-btn.is-active {
  background: #fbbf24;
  color: #090d16;
  border-color: #fbbf24;
}

.mahu-cards-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.mahu-char-card {
  padding: 0;
  overflow: hidden;
  border-radius: 16px;
  border: 1px solid #1e293b;
  background: #121622;
  color: inherit;
  text-align: left;
  cursor: pointer;
}

.mahu-char-card.is-active {
  border-color: #fbbf24;
  box-shadow: 0 0 0 1px rgba(251, 191, 36, 0.5);
}

.mahu-card-img-wrap {
  width: 100%;
  aspect-ratio: 4 / 3;
  background: #090b10;
  overflow: hidden;
}

.mahu-card-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: top;
  display: block;
}

.mahu-card-body {
  padding: 10px 12px;
}

.mahu-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  font-weight: 700;
}

.mahu-rarity-tag {
  font-size: 10px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(251, 191, 36, 0.16);
  color: #fde68a;
}

.mahu-card-sub {
  margin: 4px 0 0;
  font-size: 12px;
  color: #94a3b8;
}

.mahu-detail {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.mahu-hero {
  display: grid;
  grid-template-columns: 300px 1fr;
  overflow: hidden;
  border-radius: 24px;
  border: 1px solid #1e293b;
  background: #121622;
}

@media (max-width: 760px) {
  .mahu-hero {
    grid-template-columns: 1fr;
  }
}

.mahu-hero-img {
  width: 100%;
  height: 100%;
  max-height: 400px;
  object-fit: cover;
  object-position: top;
  display: block;
  background: #090b10;
}

.mahu-hero-body {
  padding: 22px;
}

.mahu-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.mahu-badge {
  font-size: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid #334155;
  background: #0b0d12;
  color: #e2e8f0;
}

.mahu-badge.rarity {
  background: #fbbf24;
  color: #090d16;
  border-color: #fbbf24;
  font-weight: 700;
}

.mahu-hero-name {
  margin: 0 0 8px;
  font-size: 30px;
  color: #fef3c7;
}

.mahu-story {
  margin: 0 0 16px;
  font-size: 14px;
  line-height: 1.55;
  color: #cbd5e1;
}

.mahu-stats {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
  margin-bottom: 16px;
}

@media (max-width: 640px) {
  .mahu-stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.mahu-stat {
  background: #0b0d12;
  border: 1px solid #1e293b;
  border-radius: 12px;
  padding: 8px 6px;
  text-align: center;
}

.mahu-stat-label {
  font-size: 10px;
  color: #94a3b8;
}

.mahu-stat-val {
  font-size: 14px;
  font-weight: 700;
  color: #fde68a;
  margin-top: 2px;
}

.mahu-adventure {
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.28);
  border-radius: 16px;
  padding: 14px;
}

.mahu-adventure-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fbbf24;
}

.mahu-adventure p {
  margin: 6px 0 0;
  font-size: 14px;
  color: #e2e8f0;
}

.mahu-masteries {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
}

.mahu-mastery-btn {
  padding: 10px 14px;
  border-radius: 14px;
  border: 1px solid #334155;
  background: #0b0d12;
  color: #e2e8f0;
  text-align: left;
  cursor: pointer;
}

.mahu-mastery-btn.is-active {
  border-color: #fbbf24;
  background: rgba(251, 191, 36, 0.14);
  color: #fef3c7;
}

.mahu-mastery-sub {
  font-size: 11px;
  color: #94a3b8;
  margin-top: 2px;
}

.mahu-skills {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.mahu-skill {
  background: #0b0d12;
  border: 1px solid #1e293b;
  border-radius: 16px;
  padding: 14px;
}

.mahu-skill-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.mahu-skill-type {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  color: #fbbf24;
}

.mahu-skill-name {
  margin: 2px 0 0;
  font-size: 17px;
  color: #f8fafc;
}

.mahu-skill-meta {
  font-size: 12px;
  color: #cbd5e1;
  background: #121622;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 4px 8px;
}

.mahu-skill-desc {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: #cbd5e1;
}
`;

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
          { type: "Ataque normal", name: "Hendedor de Sombras", meta: "4 golpes · Daño 160% · Medidor +21 · Magia +6", description: "Ataque básico con hacha de atributo Oscuridad." },
          { type: "Habilidad normal", name: "Golpe Oscuro", meta: "CD 14 s · 2 golpes · Daño 188% · Coste 147 T·129 M", description: "Inflige daño igual al 188% del Ataque al enemigo y lo atrae hacia el centro." },
          { type: "Ataque especial", name: "Aplastador del Abismo", meta: "1 golpe · Daño 166%", description: "Inflige daño igual al 166% / 237% del Ataque según el nivel de carga (100% adicional en sobrecarga). Al cargar, golpear cuando el arma brilla resulta en golpe crítico." },
          { type: "Definitiva", name: "Enjambre Mortal", meta: "CD 10 s · 1 golpe · Cargas 2", description: "Aumenta el daño de Oscuridad del héroe en un 30% durante 20 s y luego inflige daño igual al 380% del Ataque." },
          { type: "Habilidad de relevo", name: "Tajo de Hacha Oscura", meta: "2 golpes · Daño 129% · Coste 225 M", description: "Ataque de relevo con hacha." },
          { type: "Pasiva", name: "Alborotador", meta: "1 golpe · Daño 45%", description: "Atacar a un enemigo con Estallido de Oscuridad activado aumenta el Daño Crítico en un 45%." },
        ],
      },
      {
        weapon: "Maestría de Espadas dobles",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Tajo Sombrío Dual", meta: "12 golpes · Daño 162% · Medidor +10 · Magia +3", description: "Ataque básico rápido con espadas dobles." },
          { type: "Habilidad normal", name: "Aniquilación", meta: "CD 20.9 s · 2 golpes · Daño 263% · Coste 197 T·173 M", description: "Inflige daño igual al 263% del Ataque. Los ataques por la espalda reinician el enfriamiento del Ataque especial." },
          { type: "Ataque especial", name: "Tajo Abismal Dual", meta: "CD 14 s · 1 golpe · Coste 115 T·49 M", description: "Aumenta el daño de Oscuridad del héroe en un 10% durante 20 s (máx. 3 veces), luego se teletransporta detrás del enemigo e inflige daño igual al 165% del Ataque." },
          { type: "Definitiva", name: "El Fin", meta: "CD 10 s · 5 golpes · Daño 326% · Cargas 3", description: "Inflige daño igual al 326% del Ataque. Cada golpe inflige un 32% adicional del Ataque a enemigos con Estallido de Oscuridad activado. El golpe final elimina el Estallido de Oscuridad del objetivo." },
          { type: "Habilidad de relevo", name: "Danza de Espadas", meta: "4 golpes · Daño 120% · Coste 225 M", description: "Ataque de relevo con espadas dobles." },
          { type: "Pasiva", name: "Blitz", meta: "1 golpe · Daño 35%", description: "Los ataques por la espalda aumentan el daño en un 35%." },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Soporte",
        element: "Oscuridad",
        skills: [
          { type: "Ataque normal", name: "Puño Oscuro", meta: "5 golpes · Daño 74% · Medidor +54 · Magia +11", description: "Ataque básico a distancia con grimorio." },
          { type: "Habilidad normal", name: "El Pícaro", meta: "CD 20 s · 1 golpe · Coste 600 T·260 M", description: "Crea un señuelo en la posición del héroe para provocar a los enemigos cercanos durante 5 s y entra en sigilo durante 10 s. Al desaparecer, explota y aturde durante 3 s." },
          { type: "Ataque especial", name: "Activación de Estallido Oscuro", meta: "CD 15 s · 1 golpe · Coste 381 T·81 M", description: "Potencia los Ataques normales durante 10 s (111% de daño). Golpear 4 veces con ellos reduce la Resistencia a Oscuridad en un 15% por 40 s (1.er: 17%, 2.º: 18%, 3.º: 28%, 4.º: 48%)." },
          { type: "Definitiva", name: "Escenario Solitario", meta: "CD 10 s · 2 golpes · Daño 191% · Cargas 3", description: "Inflige daño igual al 191% del Ataque a enemigos en rango durante 10 s. Cada golpe aplica Maldición por 15 s (15% de daño de Oscuridad cada 3 s y -15% de Resistencia a Oscuridad) y aumenta en 1 s la duración del Estallido de Oscuridad." },
          { type: "Habilidad de relevo", name: "Llamarada Oscura", meta: "1 golpe · Daño 56% · Coste 350 M", description: "Ataque de relevo con grimorio." },
          { type: "Pasiva", name: "Mofa", meta: "1 golpe · Daño 20%", description: "Cuando un aliado ataca a un enemigo maldito, su daño de Oscuridad aumenta en un 20%." },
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
          { type: "Habilidad normal", name: "Tajo de Tormenta", meta: "CD 17.5 s · 1 golpe · Daño 151% · Coste 123 T·97 M", description: "Inflige daño igual al 151% del Ataque. Atacar a un enemigo afectado por Grieta Dimensional elimina la acumulación y hace 3 golpes adicionales del 50% del Ataque como golpes críticos." },
          { type: "Ataque especial", name: "Persecución de Inscripción: Cadena Perforante", meta: "1 golpe · Daño 10%", description: "Inmune a Reacciones mientras mantiene la postura e inflige 10% del Ataque, aumentando el Medidor de Estallido en 10 + 0.3% del Ataque (máx. 60) cada 3 golpes. Golpe final: 46% del Ataque (contra Grieta Espacial, +50 + 1% del Ataque, máx. 200)." },
          { type: "Definitiva", name: "Inscripción Rúnica: Colapso", meta: "CD 10 s · 10 golpes · Daño 342% · Cargas 2", description: "Inflige daño igual al 342% del Ataque. Contra Grieta Espacial: +10 + 0.2% del Ataque al Medidor (máx. 40). Contra Grieta Dimensional: crítico asegurado y +20% de daño de Viento recibido durante 30 s." },
          { type: "Habilidad de relevo", name: "Ráfaga de Inscripciones", meta: "8 golpes · Daño 89% · Coste 175 M", description: "Ataque de relevo con estoque." },
          { type: "Pasiva", name: "Inscripción de Grieta", meta: "1 golpe", description: "Golpear 5 veces a un enemigo sin Grieta Espacial aplica Grieta Espacial por 20 s (-20% de Resistencia a Estallido de Viento). Activar Estallido de Viento la convierte en Grieta Dimensional por 15 s (10% del Ataque crítico cada 2 s y 105% crítico al removerse)." },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Guardián",
        element: "Hielo",
        skills: [
          { type: "Ataque normal", name: "Proyección Rúnica", meta: "6 golpes · Daño 81% · Medidor +29 · Magia +15", description: "Inflige daño igual al 81% del Ataque y otorga a los aliados 1 acumulación de Piedra Rúnica por 30 s cada 5 golpes (máx. 3; cura 10% PS máx. + 60% ATQ al golpear, CD 5 s; al máximo, +10% daño de Frío y +1.5% PS máx. como ATQ de Frío, máx. 1000)." },
          { type: "Habilidad normal", name: "Runa de Escarcha: Despliegue", meta: "CD 18 s · 2 golpes · Daño 76% · Coste 314 T·370 M", description: "Inflige daño igual al 76% del Ataque. Con Despertar Rúnico dura 2.5 s (45% del Ataque cada 0.5 s). Golpear 5 veces Congela durante 6 s." },
          { type: "Habilidad de relevo", name: "Runa de Escarcha: Impacto Demoledor", meta: "6 golpes · Daño 74% · Coste 650 M", description: "Ataque de relevo con grimorio de escarcha." },
          { type: "Pasiva", name: "Resonancia de Runa de Escarcha", meta: "1 golpe", description: "Aumenta el daño de Frío de todos los aliados en un 6% y reduce el daño recibido en un 3% por cada Piedra Rúnica o Guardián Rúnico." },
        ],
      },
      {
        weapon: "Maestría de Bastón",
        role: "Atacante",
        element: "Viento",
        skills: [
          { type: "Ataque normal", name: "Proyección Dimensional", meta: "10 golpes · Daño 149% · Medidor +14 · Magia +5", description: "Ataque básico con bastón." },
          { type: "Habilidad normal", name: "Ola Dimensional", meta: "CD 21.4 s · 1 golpe · Coste 170 T·149 M", description: "Crea una zona de 7.5 s (5% del Ataque cada 0.5 s atrayendo al centro). Si 2 zonas se superponen, activa Desgarro Dimensional (10 s, 9% del Ataque cada 0.3 s, atracción y Erosión Dimensional por 10 s: -10% DEF crítica)." },
          { type: "Ataque especial", name: "Mejora Dimensional", meta: "CD 25.8 s · 1 golpe · Coste 167 T·72 M", description: "Crea una zona de 15 s (+20% Prob. Crít. y +40% Daño Crítico; relanzar reemplaza la zona)." },
          { type: "Definitiva", name: "Dominación Dimensional", meta: "CD 10 s · 1 golpe · Cargas 3", description: "Entra en Despertar Dimensional por 12 s (potencia Ataques normales al 14% del Ataque hasta 1176% + 72% final; cada golpe reduce 0.5 s el CD de Habilidad normal y +1% Daño Crítico, máx. 50; +20% Prob. Crít. contra Erosión Dimensional)." },
          { type: "Habilidad de relevo", name: "Brecha Dimensional", meta: "1 golpe · Daño 139% · Coste 225 M", description: "Ataque de relevo con bastón." },
          { type: "Pasiva", name: "Resonancia de Runa Dimensional", meta: "1 golpe · Daño 25%", description: "Aumenta el daño de Viento en un 25% durante 20 s cada vez que se activa Ola Dimensional o Desgarro Dimensional (máx. 75%)." },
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
    story: "Un hada transportada desde un pasado distante. Se dice que creó un artefacto misterioso mientras investigaba con exploradores de diversas razas. Por lo que parece el destino, o simple azar, se cruza con Tristan y el grupo y se ve envuelta en una turbulencia que sacude toda Britannia.",
    adventurePassive: { name: "Toque Artesanal", description: "Desbloquea planos de fabricación exclusivos en mesas de trabajo y amplía la cola de fabricación consecutiva (el efecto se activa al obtener al héroe)." },
    masteries: [
      {
        weapon: "Maestría de Espada y escudo",
        role: "Atacante",
        element: "Tierra",
        skills: [
          { type: "Ataque normal", name: "Técnica Secreta de Hada: Golpes Salvajes", meta: "4 golpes · Daño 156% · Medidor +22 · Magia +6", description: "1.er: 23%, 2.º: 25%, 3.º: 41%, 4.º: 67%. Con [Daisy y Domby]: 198% del Ataque y cada golpe reduce el CD del Ataque especial en 2 s." },
          { type: "Habilidad normal", name: "¡Ayúdame, Domby!", meta: "CD 15 s · 1 golpe · Daño 253% · Coste 118 T·103 M", description: "Activa [Daisy y Domby]. Si ya está activo, inflige 253% del Ataque y luego elimina [Daisy y Domby]." },
          { type: "Ataque especial", name: "¡Bloquéalo, Domby!", meta: "CD 12 s · 1 golpe · Daño 90% · Coste 103 T·44 M", description: "Reduce el daño recibido en un 90% y otorga Carga de Energía por 20 s. Con [Daisy y Domby]: 98% / 270% según carga y 2 / 4 acumulaciones; consume 100 de Medidor Mágico cada 0.4 s para +10% de daño." },
          { type: "Definitiva", name: "¡Vete!", meta: "CD 10 s · 1 golpe · Daño 319% · Cargas 2", description: "Aplica Hada de la Tierra por 20 s (+30% de daño recibido del lanzador) y 5 acumulaciones de Carga de Energía. Con [Daisy y Domby]: 150% del Ataque." },
          { type: "Habilidad de relevo", name: "Aquí Viene Daisy", meta: "1 golpe · Daño 160% · Coste 225 M", description: "Ataque de relevo con espada y escudo." },
          { type: "Pasiva", name: "Mi Amigo Domby", meta: "1 golpe · Daño 50%", description: "Aumenta la eficiencia de carga mágica en un 50%. Con [Daisy y Domby]: inmune a Reacciones y obtiene Carga de Energía por 20 s consumiendo 50 de Medidor Mágico cada 0.5 s." },
        ],
      },
      {
        weapon: "Maestría de Grimorio",
        role: "Soporte",
        element: "Trueno",
        skills: [
          { type: "Ataque normal", name: "Bomba Frutal", meta: "4 golpes · Daño 75% · Medidor +53 · Magia +10", description: "Ataque básico con grimorio de trueno." },
          { type: "Habilidad normal", name: "Invocar Farola Eléctrica", meta: "CD 12 s · 1 golpe · Coste 417 T·181 M", description: "Invoca Farola Eléctrica por 20 s (6% del Ataque cada 1 s). Cada 5 golpes otorga Carga Eléctrica a aliados por 40 s (máx. 20)." },
          { type: "Ataque especial", name: "¡Despertar Eléctrico!", meta: "CD 8.4 s · 1 golpe · Coste 256 T·54 M", description: "+15% de Daño Crítico aliado por 40 s. Usarla sobre Farola Eléctrica sube su velocidad de ataque por 20 s." },
          { type: "Definitiva", name: "¡Aluvión Frutal!", meta: "CD 10 s · 2 golpes · Daño 178% · Cargas 2", description: "Inflige 178% del Ataque a enemigos en rango y reduce su DEF crítica un 50% por 10 s." },
          { type: "Habilidad de relevo", name: "Aquí Viene Daisy", meta: "1 golpe · Daño 54% · Coste 350 M", description: "Ataque de relevo con grimorio." },
          { type: "Pasiva", name: "Carga Estática", meta: "1 golpe", description: "Golpear con Ataque normal aplica Electroimán por 40 s (-20% Resistencia Crítica); +20% de daño cuando Farola Eléctrica golpea a objetivos con Electroimán." },
        ],
      },
      {
        weapon: "Maestría de Varita",
        role: "Soporte",
        element: "Viento",
        skills: [
          { type: "Ataque normal", name: "Orden del Hada", meta: "5 golpes · Daño 77% · Medidor +55 · Magia +11", description: "Ataque básico con varita." },
          { type: "Habilidad normal", name: "Bomba de Semillas", meta: "CD 18.2 s · 4 golpes · Daño 106% · Coste 559 T·242 M", description: "Cada golpe reduce Resistencia Crítica un 6% por 40 s (máx. 4; crítico asegurado contra Aturdidos)." },
          { type: "Ataque especial", name: "Fruta Destello", meta: "1 golpe", description: "11% del Ataque cada 0.8 s y +5% Prob. Crít. aliado por 40 s (máx. 4) hasta 5 s; al llegar al máximo, 32% del Ataque y Aturde por 4 s." },
          { type: "Definitiva", name: "Incensario Excéntrico", meta: "CD 10 s · 1 golpe · Cargas 3", description: "Por 10 s, -20% Resistencia a Viento y -30% Prob. de Bloqueo, aplica Semilla de Viento por 20 s cada segundo y 19% del Ataque." },
          { type: "Habilidad de relevo", name: "Aquí Viene Daisy", meta: "1 golpe · Daño 59% · Coste 350 M", description: "Ataque de relevo con varita." },
          { type: "Pasiva", name: "Chica Excéntrica", meta: "1 golpe", description: "Inflige Semilla de Viento por 20 s cada vez que el ataque de un aliado resulta en golpe crítico. Semilla de Viento: reduce la Resistencia a Viento un 5% por 20 s al recibir un golpe crítico (máx. 4) e inflige 80% del Ataque como daño de Viento (CD 3 s)." },
        ],
      },
    ],
