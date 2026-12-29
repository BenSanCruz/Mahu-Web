import { useMemo, useState } from "react";
import "./App.css";

const CHARACTERS = [
  {
    name: "King",
    rarity: "SSR",
    baseRole: "Atacante",
    baseElement: "Sagrado",
    weapons: ["Bastón", "Grimorio", "Varita"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Vuelo",
      description: "Vuela a gran velocidad hacia una ubicación específica."
    },
    story:
      "Miembro de <Los Capitales Pecados Siete> que porta la marca de la Pereza. También es conocido como Harlequin, el rey de las Hadas. Tras perder todo lo que le era querido durante los 700 años que pasó lejos del bosque, abandonó el nombre Harlequin y ahora vive como King, miembro de <Los Capitales Pecados Siete>.",
    masteries: [
      {
        weapon: "Bastón",
        role: "Atacante",
        element: "Sagrado",
        skills: [
          {
            slot: "Ataque normal",
            name: "Bastón Perforante",
            meta: "4 golpes · Daño 140% · Medidor +21 · Magia +7",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Enjambre Sagrado",
            meta: "CD 12 s · 2 golpes · Daño 245% · Coste 133 T·116 M",
            desc: "Otorga cargas de Floración iguales a los enemigos golpeados por el 1.er golpe por 20 s, máx. 15 (+2% daño por carga; con Plena Floración, +40% daño). Floración: +1% ATK por carga; al máximo se consume y otorga Plena Floración 20 s (+25% ATK y +10% Ruptura de DEF)."
          },
          {
            slot: "Ataque especial",
            name: "Bastón de Tempestad",
            meta: "CD 7.5 s · 1 golpe · Coste 76 T·33 M",
            desc: "+1 carga de Floración 20 s, máx. 15, luego 166% ATK; al máximo activa Plena Floración 20 s."
          },
          {
            slot: "Definitiva",
            name: "Resplandor Brillante",
            meta: "CD 10 s · 2 golpes · Daño 433% · Cargas 3",
            desc: "+2% daño por carga de Floración; con Plena Floración, +50% daño y +50% Prob. Crít. Ataque Combinado base: +30% eficiencia de carga de Magia aliada 40 s; al máximo activa Plena Floración 20 s."
          },
          {
            slot: "Relevo",
            name: "Persecución de Abejas",
            meta: "5 golpes · Daño 114% · Coste 225 M",
            desc: "+15% Prob. Crít. 20 s."
          },
          {
            slot: "Pasiva",
            name: "Rey Hada",
            meta: "1 golpe",
            desc: "+1 Floración 20 s al asestar crítico o atacar Estallido, máx. 15; al máximo activa Plena Floración 20 s."
          }
        ]
      },
      {
        weapon: "Grimorio",
        role: "Guardián",
        element: "Físico",
        skills: [
          {
            slot: "Ataque normal",
            name: "Puño Guardián",
            meta: "4 golpes · Daño 72% DEF · Medidor +38 · Magia +17",
            desc: "20% de probabilidad de aplicar Marca del Bosque 40 s, máx. 10 (+2% daño recibido por carga); 1.er 11%, 2.º 12%, 3.º 18%, 4.º 31%."
          },
          {
            slot: "Habilidad normal",
            name: "Protector del Bosque",
            meta: "CD 16 s · 1 golpe · Daño 151% · Coste 285 T·335 M",
            desc: "+3 cargas de Marca del Bosque 40 s, máx. 10."
          },
          {
            slot: "Ataque especial",
            name: "Escudo Guardián",
            meta: "1 golpe · Daño 65%",
            desc: "Inmune a Reacciones, -65% daño recibido, aplica Marca del Bosque cada 1 s hasta 5 s; al llegar al máximo, termina con 97% ATK, cura 15% PS máx. + 150% ATK y +5% daño por carga de Marca del Bosque."
          },
          {
            slot: "Definitiva",
            name: "Protección del Bosque",
            meta: "CD 10 s · 1 golpe · Cargas 4",
            desc: "Protección del Bosque 20 s a aliados: Barrera 18% PS máx. y cura 0.8% PS máx. + 25% ATK cada 2 s."
          },
          {
            slot: "Relevo",
            name: "Arco Superior",
            meta: "1 golpe · Daño 70% · Coste 650 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Protección del Árbol Sagrado",
            meta: "1 golpe · Daño 30%",
            desc: "-20% daño recibido aliado y +30% eficiencia de curación si los PS restantes son <=30%."
          }
        ]
      },
      {
        weapon: "Varita",
        role: "Soporte",
        element: "Tierra",
        skills: [
          {
            slot: "Ataque normal",
            name: "Disparo de Tierra",
            meta: "6 golpes · Daño 52% · Medidor +59 · Magia +13",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Poder de Hada",
            meta: "CD 20 s · 1 golpe · Daño 130% · Coste 600 T·260 M",
            desc: "Hada del Bosque 40 s a aliados: +20% daño de Tierra."
          },
          {
            slot: "Ataque especial",
            name: "Postura Curativa",
            meta: "1 golpe",
            desc: "Restaura 80 de Medidor de Magia cada 1 s y +6% DEF aliada 20 s mientras se mantiene, máx. 5."
          },
          {
            slot: "Definitiva",
            name: "Tajo Afilado",
            meta: "CD 15 s · 1 golpe · Daño 167% · Cargas 1",
            desc: "Cada golpe restaura 100 de Medidor de Magia."
          },
          {
            slot: "Relevo",
            name: "Impacto de Tierra",
            meta: "1 golpe · Daño 62% · Coste 350 M",
            desc: "Restaura 200 de Medidor de Magia."
          },
          {
            slot: "Pasiva",
            name: "Protección de Hada",
            meta: "1 golpe",
            desc: "+5% ATK y DEF de aliados de Tierra por cada Punto de Magia, máx. 7."
          }
        ]
      }
    ]
  },
  {
    name: "Lancelot",
    rarity: "SSR",
    baseRole: "Atacante",
    baseElement: "Sagrado",
    weapons: ["Bastón", "Espada larga", "Guanteletes"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Forma de Zorro",
      description:
        "Lancelot se transforma en un zorro; al transformarse, los intentos de captura tienen una probabilidad de Impulso de Suerte del 30%, lo que amplifica la Tasa de Captura en un 50% respecto a la base."
    },
    story:
      "Hijo de Ban y Elaine, desapareció hace tres años tras ser arrastrado a un espacio misterioso, pero regresó hace poco. Gracias a la sangre de hada que heredó, puede leer la mente de los demás y transformarse en distintas formas.",
    masteries: [
      {
        weapon: "Bastón",
        role: "Atacante",
        element: "Sagrado",
        skills: [
          {
            slot: "Ataque normal",
            name: "Lanza Encadenada",
            meta: "10 golpes · Daño 160% · Medidor +5 · Magia +2",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Lanza Sagrada",
            meta: "CD 17.8 s · 1 golpe · Daño 140% · Coste 75 T·67 M",
            desc: "Convierte la Habilidad normal en Definitiva: Lanza de Estallido (325% ATK; +75% daño de Definitiva 20 s vs Estallido), se elimina tras 1 uso."
          },
          {
            slot: "Ataque especial",
            name: "Embestida de Luz",
            meta: "CD 10.6 s · 1 golpe · Daño 73% · Coste 20 T·14 M",
            desc: "Usarlo 2 veces convierte el Ataque especial en Definitiva: Embestida Divina (251% ATK; +60% Daño Crít. 20 s vs Estallido), se elimina tras 1 uso."
          },
          {
            slot: "Definitiva",
            name: "Camino Brillante",
            meta: "CD 10 s · 2 golpes · Daño 353% · Cargas 2",
            desc: "Usar un Ataque Combinado con su Definitiva como base reinicia todos los enfriamientos de habilidades del héroe."
          },
          {
            slot: "Relevo",
            name: "Caída de Luz",
            meta: "2 golpes · Daño 138% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Perspicacia",
            meta: "1 golpe · Daño 450%",
            desc: "Usar ambas Definitivas (Embestida Divina y Lanza de Estallido) convierte los Ataques normales en Definitiva: Luz Veloz (450% ATK; +100% daño vs Estallido), se elimina tras 1 uso."
          }
        ]
      },
      {
        weapon: "Espada larga",
        role: "Atacante",
        element: "Físico",
        skills: [
          {
            slot: "Ataque normal",
            name: "Destello Encadenado",
            meta: "7 golpes · Daño 165% · Medidor +1 · Magia +1",
            desc: "1.er 12%, 2.º 18%, 3.º 29%, 4.º 45%, 5.º 61%; Réplica: 105% ATK, 1.er golpe +12% daño de Habilidad normal 10 s, máx. 6."
          },
          {
            slot: "Habilidad normal",
            name: "Tajo Celestial",
            meta: "Sin resolver en la captura",
            desc: "1.er–6.º golpe y Tajo Cruzado / Perforación sin resolver en la captura."
          },
          {
            slot: "Ataque especial",
            name: "Postura Iai",
            meta: "CD 8 s · 1 golpe · Daño 85% · Coste 28 T·22 M",
            desc: "Inmune a Reacciones; atacar con carga perfecta activa Colmillo Cayente (85% ATK; +30% daño recibido desde el héroe 10 s)."
          },
          {
            slot: "Definitiva",
            name: "Destello Instantáneo",
            meta: "CD 10 s · 5 golpes · Daño 435% · Cargas 2",
            desc: "Otorga la pasiva Ojo de la Mente."
          },
          {
            slot: "Relevo",
            name: "Hoja de Tormenta",
            meta: "1 golpe · Daño 133% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Ojo de la Mente",
            meta: "1 golpe",
            desc: "Una Postura Iai perfecta convierte Ataque normal en Réplica, Ataque especial en Colmillo Cayente y Habilidad normal en Tajo Cruzado; 3 usos reinician Postura Iai; al usar Habilidad de relevo, sus golpes finales suman +130% ATK 15 s."
          }
        ]
      },
      {
        weapon: "Guanteletes",
        role: "Soporte",
        element: "Tierra",
        skills: [
          {
            slot: "Ataque normal",
            name: "Disparo Escalonado",
            meta: "8 golpes · Daño 75% · Medidor +14 · Magia +3",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Lluvia de Flechas",
            meta: "1 golpe",
            desc: "Dura 4 s / 8 s según carga; 5% / 7% ATK cada 0.3 s y -24% DEF de Tierra 40 s; carga máxima restaura 1 Punto de Relevo."
          },
          {
            slot: "Ataque especial",
            name: "Disparo Ancla",
            meta: "CD 20 s · 1 golpe · Daño 72% · Coste 416 T·88 M",
            desc: "Ancla 20 s: 10% ATK de Tierra/s, +10% daño recibido ante Habilidad especial/normal de Tierra, 120% ATK al retirarse."
          },
          {
            slot: "Definitiva",
            name: "Gran Grieta",
            meta: "CD 10 s · 1 golpe · Daño 250% · Cargas 2",
            desc: "Crítico asegurado contra objetivos con Ancla."
          },
          {
            slot: "Relevo",
            name: "Flecha de Estallido",
            meta: "1 golpe · Daño 59% · Coste 350 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Lectura del Corazón",
            meta: "1 golpe",
            desc: "En combate restaura 10 + 0.4% ATK de Medidor de Relevo cada 0.5 s, máx. 100; +15% Daño Crít. de Tierra 10 s por relevo aliado, máx. 4; esquivar inflige 48% ATK."
          }
        ]
      }
    ]
  },
  {
    name: "Mannie",
    rarity: "SSR",
    baseRole: "Soporte",
    baseElement: "Sagrado",
    weapons: ["Bastón", "Espadas duales", "Espada larga"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Resonancia Estelar",
      description:
        "Resalta los Fragmentos Estelares cercanos al resonar con ellos; el efecto se activa al obtener al héroe."
    },
    story:
      "Sacerdotisa Mannie de los Dracos. Su aspecto es distinto al de los demás Dracos, pero le da un aire de virtud.",
    masteries: [
      {
        weapon: "Bastón",
        role: "Soporte",
        element: "Sagrado",
        skills: [
          {
            slot: "Ataque normal",
            name: "Luz de Sacerdotisa",
            meta: "5 golpes · Daño 83% · Medidor +55 · Magia +12",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Juicio Sagrado",
            meta: "CD 21 s · 1 golpe · Daño 168% · Coste 623 T·270 M",
            desc: "Castigo 15 s (daño Sagrado igual al 3% del daño infligido cada 0.4 s); crítico asegurado contra enemigos con Castigo."
          },
          {
            slot: "Ataque especial",
            name: "Bendición de Sacerdotisa",
            meta: "CD 15 s · 1 golpe · Coste 390 T·90 M",
            desc: "Sacerdotisa Draco 15 s a aliados en rango: +30% Daño Crít. y +25% eficiencia de carga de Magia."
          },
          {
            slot: "Definitiva",
            name: "Explosión Destello",
            meta: "CD 10 s · 2 golpes · Daño 93% · Cargas 3",
            desc: "Reinicia los enfriamientos de Habilidad normal aliados; 1.er golpe aplica Rastro Estelar 30 s (-20% a todas las Resistencias Elementales) y 20% ATK cada 1 s por 5 s."
          },
          {
            slot: "Relevo",
            name: "Luz Sagrada",
            meta: "1 golpe · Daño 87% · Coste 350 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Sacerdotisa Dragón",
            meta: "1 golpe · Daño 30%",
            desc: "+30% daño de Definitiva aliada vs Castigo; Ataque normal restaura +15 Medidor de Magia; usar Definitiva otorga +30% daño de Ataque Combinado aliado 10 s."
          }
        ]
      },
      {
        weapon: "Espadas duales",
        role: "Soporte",
        element: "Hielo",
        skills: [
          {
            slot: "Ataque normal",
            name: "Hojas Voladoras",
            meta: "11 golpes · Daño 71% · Medidor +27 · Magia +6",
            desc: "25% de probabilidad de Congelación por Mordedura 20 s, máx. 10 (-2% DEF Crít. por carga; al máximo, crítico de Frío 20% ATK cada 1 s); 1.er 11%, 2.º 11%, 3.º 18%, 4.º 31%."
          },
          {
            slot: "Habilidad normal",
            name: "Destrucción de Alma Helada",
            meta: "CD 26.9 s · 5 golpes · Daño 113% · Coste 758 T·328 M",
            desc: "Cada golpe aplica Congelación por Mordedura 20 s; +10% daño por carga."
          },
          {
            slot: "Ataque especial",
            name: "Embestida de Espiga Helada",
            meta: "CD 13.6 s · 2 golpes · Daño 73% · Coste 355 T·75 M",
            desc: "-15% Resistencia al Frío 40 s, máx. 2."
          },
          {
            slot: "Definitiva",
            name: "Campo Nevado del Vacío",
            meta: "CD 10 s · 2 golpes · Daño 225% · Cargas 3",
            desc: "Cada golpe aplica Congelación por Mordedura 20 s y luego +15% ATK de Frío aliado 40 s."
          },
          {
            slot: "Relevo",
            name: "Nieve Blanca",
            meta: "1 golpe · Daño 61% · Coste 350 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Sacerdotisa de la Escarcha",
            meta: "1 golpe · Daño 35%",
            desc: "+35% daño de Frío aliado contra enemigos al máximo de Congelación por Mordedura."
          }
        ]
      },
      {
        weapon: "Espada larga",
        role: "Atacante",
        element: "Hielo",
        skills: [
          {
            slot: "Ataque normal",
            name: "Danza de Espada",
            meta: "5 golpes · Daño 126%",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Liberación de Escarcha",
            meta: "CD 31 s · 1 golpe · Daño 120% · Coste 264 T·230 M",
            desc: "Escarcha 20 s (ráfagas de espada en Ataques normales por 45% ATK); 15 Ataques normales convierten Habilidad normal en Golpe de Escarcha (350% ATK, inmune a Reacciones, se elimina tras 1 uso)."
          },
          {
            slot: "Ataque especial",
            name: "Torbellino de Hoja Helada",
            meta: "CD 10 s · 1 golpe · Daño 33% · Cargas 3",
            desc: "+10 golpes si el objetivo está Cristalizado."
          },
          {
            slot: "Definitiva",
            name: "Barrera de Sacerdotisa",
            meta: "CD 10 s · 1 golpe · Daño 33% · Cargas 3",
            desc: "Área 10 s: +40% daño de Frío propio y 33% ATK cada 1 s."
          },
          {
            slot: "Relevo",
            name: "Hoja Helada",
            meta: "2 golpes · Daño 104% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Sacerdotisa de la Espada",
            meta: "1 golpe · Daño 18%",
            desc: "+18% Prob. Crít. y +45% Daño Crít. contra enemigos con Estallido Frío activo."
          }
        ]
      }
    ]
  },
  {
    name: "Melascula",
    rarity: "SSR",
    baseRole: "Guardián",
    baseElement: "Oscuridad",
    weapons: ["Espada y escudo", "Estoque", "Lanza"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Capullo de Vida",
      description:
        "Con Melascula en el equipo, la Energía Vital se carga cada vez que muere un monstruo que haya recibido daño, hasta un máximo de 5 cargas; usar una Habilidad de Aventura consume toda la Energía Vital y recupera un 10% de PS máx. por carga consumida."
    },
    story:
      "Demonio perteneciente a <Los Diez Mandamientos>, una fuerza de élite bajo el mando directo del Rey Demonio. Porta el Mandamiento de la «Fe». Su forma verdadera es la de una serpiente gigante, tras adquirir una magia inmensa habitando en el miasma del Reino Demoníaco durante tres siglos.",
    masteries: [
      {
        weapon: "Espada y escudo",
        role: "Guardián",
        element: "Oscuridad",
        skills: [
          {
            slot: "Ataque normal",
            name: "Aguja de Víbora",
            meta: "17 golpes · Daño 68% DEF · Medidor +15 · Magia +8",
            desc: "-5% Resistencia a la Oscuridad 40 s, máx. 5; 1.er 10%, 2.º 12%, 3.º 16%, 4.º 30%."
          },
          {
            slot: "Habilidad normal",
            name: "Cazador Víbora",
            meta: "CD 22.5 s · 1 golpe · Coste 381 T·449 M",
            desc: "Invoca una serpiente que persigue enemigos haciendo 6% DEF cada 0.3 s por 10 s, provoca y aplica Veneno 30 s, máx. 10 (+3% daño de Oscuridad y -4% DEF Crít.)."
          },
          {
            slot: "Ataque especial",
            name: "Sifón de Almas",
            meta: "CD 25 s · 2 golpes · Daño 70% DEF · Coste 348 T·201 M",
            desc: "Inmune a Reacciones al usarla; barreras 120% DEF 15 s a aliados y cura 230% DEF."
          },
          {
            slot: "Definitiva",
            name: "Veneno Mortal",
            meta: "CD 30 s · 1 golpe · Daño 10% DEF hasta 290% · Cargas 3",
            desc: "Cada 5 golpes otorga barreras 200% DEF 20 s a aliados cercanos; cada golpe vs Veneno al máximo +10% eficiencia de barrera aliada 5 s, máx. 20."
          },
          {
            slot: "Relevo",
            name: "Lluvia de Veneno",
            meta: "8 golpes · Daño 59% · Coste 650 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Abrazo de Víbora",
            meta: "1 golpe · Daño 8%",
            desc: "Si un aliado tiene barrera, +8% DEF en ATK de Oscuridad (máx. 4500) y restaura 0.2% DEF de Medidor de Magia (máx. 100) cada 1 s."
          }
        ]
      },
      {
        weapon: "Estoque",
        role: "Soporte",
        element: "Oscuridad",
        skills: [
          {
            slot: "Ataque normal",
            name: "Llamado de la Muerte",
            meta: "7 golpes · Daño 72% · Medidor +22 · Magia +4",
            desc: "5 impactos otorgan Devorador de Almas 20 s (-4% Resistencia Crít. 40 s, máx. 5; restaura 0.4% ATK de Medidor de Relevo, máx. 100, CD 0.5 s); 1.er 11%, 2.º 11%, 3.º 18%, 4.º 32%."
          },
          {
            slot: "Ataque especial",
            name: "Oleada de Almas",
            meta: "CD 10 s · 1 golpe · Daño 321% · Cargas 3",
            desc: "Con Devorador de Almas y Espíritu Sombrío activos, aplica Desgarro de Almas 100 s (-40 Resistencia a Ruptura y -50% DEF)."
          },
          {
            slot: "Definitiva",
            name: "Floración Negra",
            meta: "CD 19.3 s · 1 golpe · Daño 74% · Coste 402 T·85 M",
            desc: "+40 Daño Crít. con Devorador de Almas; con Espíritu Sombrío, +15% daño recibido 10 s."
          },
          {
            slot: "Relevo",
            name: "Mano de Oscuridad",
            meta: "1 golpe · Daño 63% · Coste 350 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Sed de Almas",
            meta: "1 golpe · Daño 30%",
            desc: "Con Devorador de Almas y Espíritu Sombrío, -30% consumo de Magia y +120% daño de Definitiva; con Estallido aliado, +40% Daño Crít. aliado 30 s."
          }
        ]
      },
      {
        weapon: "Lanza",
        role: "Atacante",
        element: "Fuego",
        skills: [
          {
            slot: "Ataque normal",
            name: "Luz del Fuego Kármico",
            meta: "6 golpes · Daño 159% · Medidor +7 · Magia +3",
            desc: "10 golpes sin Velo Oscuro reinician CD de Habilidad normal; 1.er 23%, 2.º 25%, 3.º 42%, 4.º 69%."
          },
          {
            slot: "Habilidad normal",
            name: "Alcance Demoníaco",
            meta: "CD 20 s · 1 golpe · Daño 249% · Coste 160 T·140 M",
            desc: "Aplica Velo Oscuro 15 s, máx. 10 (-1% Prob. de Bloqueo y +5% daño de Fuego de Melascula)."
          },
          {
            slot: "Ataque especial",
            name: "Brecha de la Puerta Infernal",
            meta: "CD 15 s · 1 golpe · Daño 68% hasta 340% · Coste 55 T·24 M",
            desc: "Cada golpe vs Estallido de Fuego +500 ATK de Fuego 12 s, máx. 10."
          },
          {
            slot: "Definitiva",
            name: "Anillo de Reposo",
            meta: "CD 10 s · 1 golpe · Daño 45% hasta 540% · Cargas 2",
            desc: "Muda 10 s (+20% daño adicional), reinicia CD de Ataque especial y lo reduce 95% por 9 s."
          },
          {
            slot: "Relevo",
            name: "Agarre Infernal",
            meta: "1 golpe · Daño 135% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Marca del Espíritu Vengativo",
            meta: "1 golpe",
            desc: "Cada golpe vs Velo Oscuro añade +1 carga 15 s, máx. 10; +5% Daño Crít. y +4% ATK de Fuego por carga."
          }
        ]
      }
    ]
  },
  {
    name: "Meliodas",
    rarity: "SSR",
    baseRole: "Atacante",
    baseElement: "Oscuridad",
    weapons: ["Espada larga", "Hacha", "Espadas duales"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Astucia del Capitán",
      description: "Permite dobles saltos y carreras por paredes."
    },
    story:
      "Dueño de la taberna móvil <Boar Hat> y líder de <Los Capitales Pecados Siete>, buscados por el crimen de intentar derrocar al reino. Actualmente viaja con Elizabeth, la tercera princesa de Liones, en busca de los miembros de <Los Capitales Pecados Siete> dispersos por la tierra.",
    masteries: [
      {
        weapon: "Espada larga",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          {
            slot: "Ataque normal",
            name: "Tajo Oscuro",
            meta: "8 golpes · Daño 160% · Medidor +11 · Magia +4",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Ataque Encadenado",
            meta: "CD 27 s · 6 golpes · Daño 286% · Coste 197 T·173 M",
            desc: "Cada golpe contra un enemigo con Estallido de Oscuridad activo reduce el enfriamiento en 2 s por cada 1 carga de Prisa."
          },
          {
            slot: "Ataque especial",
            name: "Embestida Abisal",
            meta: "CD 17 s · 2 golpes · Daño 93% · Coste 133 T·57 M",
            desc: "Otorga Prisa por 7 s (aumenta el daño de Maestro de Velocidad en un 25% y el ATK de Oscuridad en un 15%; máx. 2 cargas); reinicia el enfriamiento al atacar a un enemigo con Estallido de Oscuridad activo."
          },
          {
            slot: "Definitiva",
            name: "Cruz Ardiente",
            meta: "CD 10 s · 3 golpes · Daño 449% · Cargas 3",
            desc: "Atacar a enemigos con Estallido de Oscuridad activo aumenta el daño en un 100%; el último golpe elimina el Estallido de Oscuridad del objetivo; usar un Ataque Combinado con su Definitiva como base aplica Apertura por 20 s (+50% daño recibido de Maestro de Velocidad)."
          },
          {
            slot: "Relevo",
            name: "Fuerza Oscura",
            meta: "1 golpe · Daño 133% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Maestro de Velocidad",
            meta: "1 golpe · Daño 200%",
            desc: "Reduce la duración de Estallido de Oscuridad en 2 s e inflige un 200% de ATK adicional al impactar la Habilidad normal sobre un objetivo con Estallido de Oscuridad activo."
          }
        ]
      },
      {
        weapon: "Hacha",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          {
            slot: "Ataque normal",
            name: "Hacha Oscura",
            meta: "5 golpes · Daño 164% · Medidor +21 · Magia +7",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Tajo Circular",
            meta: "CD 22 s · 2 golpes · Daño 184% · Coste 205 T·180 M",
            desc: "Se teletransporta detrás de un enemigo afectado por Energía Demoníaca en un radio de 24 m; golpear a un objetivo con Energía Demoníaca reinicia el enfriamiento de Habilidad normal y consume su Energía Demoníaca."
          },
          {
            slot: "Ataque especial",
            name: "Golpe Poderoso Abisal",
            meta: "2 golpes · Daño 140% / 302% · Coste 152 T·65 M",
            desc: "Cada proyectil de oscuridad aplica Energía Demoníaca por 10 s (120% ATK al retirarse)."
          },
          {
            slot: "Definitiva",
            name: "Espíritu de Lucha Demoníaco",
            meta: "CD 10 s · 1 golpe · Daño 407% · Cargas 3",
            desc: "Reinicia todos los enfriamientos de habilidades si el héroe tiene 3 o más cargas de Liberación Infernal."
          },
          {
            slot: "Relevo",
            name: "Arco de Poder",
            meta: "5 golpes · Daño 134% · Coste 225 M",
            desc: "Aplica Energía Demoníaca (120% ATK al retirarse)."
          },
          {
            slot: "Pasiva",
            name: "Maestro de Golpes",
            meta: "1 golpe",
            desc: "Aplicar Energía Demoníaca sobre un objetivo ya afectado elimina el efecto existente al instante; otorga Liberación Infernal por 10 s cada vez que se elimina (máx. 3; +30% daño de Oscuridad)."
          }
        ]
      },
      {
        weapon: "Espadas duales",
        role: "Atacante",
        element: "Oscuridad",
        skills: [
          {
            slot: "Ataque normal",
            name: "Tajo Dual Oscuro",
            meta: "13 golpes · Daño 162% · Medidor +12 · Magia +4",
            desc: "Si Poder Demoníaco está activo, cada golpe reduce en 1 s el enfriamiento de Habilidad normal; 1.er 24%, 2.º 26%, 3.º 43%, 4.º 69%."
          },
          {
            slot: "Habilidad normal",
            name: "Tajo Ardiente",
            meta: "CD 32 s · 6 golpes · Daño 267% · Coste 195 T·171 M",
            desc: "El último golpe inflige 200% ATK adicional a enemigos cercanos y cura 90% ATK si Poder Demoníaco está activo."
          },
          {
            slot: "Ataque especial",
            name: "Tajo Rápido Oscuro",
            meta: "CD 20 s · 3 golpes · Daño 160% · Coste 94 T·40 M",
            desc: "Aumenta en 3 s la duración de Estallido de Oscuridad por golpe si Poder Demoníaco está activo."
          },
          {
            slot: "Definitiva",
            name: "Tajo en X - Ráfaga",
            meta: "CD 10 s · 10 golpes · Daño 411% · Cargas 3",
            desc: "Cada golpe vs Fuego Infernal consume 1 carga y sube +15% daño; crítico asegurado en el último golpe si se consume al menos 1 carga; Ataque Combinado base consume todos los Puntos de Magia y cada uno aumenta el daño de Ataque Combinado en 30% por 10 s."
          },
          {
            slot: "Relevo",
            name: "Tajo en X",
            meta: "2 golpes · Daño 132% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Maestro de Espíritus",
            meta: "1 golpe",
            desc: "Otorga Poder Demoníaco por 20 s tras 5 golpes a enemigos con Estallido de Oscuridad (20% ATK en área cada 0.5 s e inflige Fuego Infernal por 10 s; +100% daño con Poder Demoníaco si el objetivo tiene cargas máximas de Fuego Infernal, máx. 10: -3% Resistencia Crít. por carga y -50% DEF Crít. al máximo)."
          }
        ]
      }
    ]
  },
  {
    name: "Merlin",
    rarity: "SSR",
    baseRole: "Atacante",
    baseElement: "Hielo",
    weapons: ["Grimorio", "Bastón", "Varita"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Armonía Elemental",
      description:
        "Dispara un proyectil imbuido con el poder de 5 elementos, controlable manualmente hacia su objetivo: Fuego, Viento, Rayo, Tierra y Frío."
    },
    story:
      "Miembro de <Los Capitales Pecados Siete> que porta la marca de la Gula. Aunque posee un vasto conocimiento, su hambre por aprender es insaciable. Sin importar el desafío, no se detendrá ante nada para descubrir las respuestas que busca.",
    masteries: [
      {
        weapon: "Grimorio",
        role: "Atacante",
        element: "Hielo",
        skills: [
          {
            slot: "Ataque normal",
            name: "Congelación Espacial",
            meta: "6 golpes · Daño 150% · Medidor +14 · Magia +5",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Semilla de Escarcha",
            meta: "CD 25 s · 1 golpe · Coste 195 T·171 M",
            desc: "Zona 5 s: 22% ATK cada 0.5 s y aplica Marcas de Escarcha 10 s; al máximo de Marcas, +10% ATK de Frío 20 s; Marca de Escarcha: +150 Medidor de Relevo al golpear (CD 3 s), y con Habilidad de relevo al máximo inflige +300% ATK de Merlin y se retira tras 3 activaciones."
          },
          {
            slot: "Ataque especial",
            name: "Intelecto Frío",
            meta: "CD 8 s · 1 golpe · Daño 50% · Coste 60 T·26 M",
            desc: "Reemplaza Ataque normal por Perforación Glacial 6 s (6% ATK hasta 312%; 15 golpes Congelan 6 s; 8 golpes aplican +1 Marca de Escarcha 10 s, máx. 4; Congelar: incapacitado, +80% daño recibido por habilidad y se retira)."
          },
          {
            slot: "Definitiva",
            name: "Descenso de Iceberg",
            meta: "CD 10 s · 2 golpes · Daño 394% · Cargas 2",
            desc: "+50% Daño Crít. 15 s; Ataque Combinado base: cada golpe no físico inflige +10% ATK, +50% Daño Crít. 15 s y restaura 1 Punto de Relevo."
          },
          {
            slot: "Relevo",
            name: "Barrido de Escarcha",
            meta: "1 golpe · Daño 150% · Coste 225 M",
            desc: "+30% daño por cada Marca de Escarcha."
          },
          {
            slot: "Pasiva",
            name: "Escarcha Infinita",
            meta: "1 golpe · Daño 40%",
            desc: "Si todos los aliados aciertan 1 Ataque normal contra un objetivo sin Marca, aplica Marca de Escarcha 10 s (máx. 4); al aplicarla por 1.ª vez, +40% ATK de Frío 15 s y +50% daño vs objetivos con Marca."
          }
        ]
      },
      {
        weapon: "Bastón",
        role: "Ruptor / Buster",
        element: "Fuego",
        skills: [
          {
            slot: "Ataque normal",
            name: "Cálculo de Ignición",
            meta: "4 golpes · Daño 96% · Medidor +12 · Magia +4",
            desc: ""
          },
          {
            slot: "Habilidad normal",
            name: "Carmesí Buscador",
            meta: "CD 16.5 s · 1 golpe · Coste 117 T·92 M",
            desc: "Zona rastreadora 12 s: 5% ATK cada 0.3 s; -1% Resistencia al Fuego 30 s (máx. 30) y +1 + 0.1% ATK de Medidor de Estallido (máx. 20)."
          },
          {
            slot: "Ataque especial",
            name: "Calor Ilusorio",
            meta: "CD 9.4 s · 2 golpes · Coste 59 T·23 M",
            desc: "Señuelo 5 s que provoca en rango y reduce -20% Resistencia a Estallido de Fuego 30 s cada 1 s; al expirar explota por 100% ATK."
          },
          {
            slot: "Definitiva",
            name: "Colapso Celestial",
            meta: "CD 10 s · 2 golpes · Daño 196% · Cargas 3",
            desc: "1.er golpe 196% ATK; 8% ATK/s en área por 10 s; +10% daño por Debilidad de Fuego vs Estallido de Fuego; Ataque Combinado base: +100 Magia/s por 10 s y +10% ATK por golpe no físico."
          },
          {
            slot: "Relevo",
            name: "Despliegue Infinito",
            meta: "7 golpes · Daño 86% · Coste 175 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Ignición Central",
            meta: "1 golpe",
            desc: "Al activar Estallido de Fuego, Ataque especial y Habilidad normal se reemplazan por Definitiva sin coste de Magia por 10 s (CD 10 s; 1 uso, no activa Ataques Combinados, +100% daño vs Estallido de Fuego)."
          }
        ]
      },
      {
        weapon: "Varita",
        role: "Atacante",
        element: "Rayo",
        skills: [
          {
            slot: "Ataque normal",
            name: "Electrocausar / Electrocauce",
            meta: "8 golpes · Daño 154% · Medidor +14 · Magia +5",
            desc: "Cada golpe vs Estallido de Rayo -1 s CD de Habilidad normal; 1.er 23%, 2.º 25%, 3.º 39%, 4.º 67%."
          },
          {
            slot: "Habilidad normal",
            name: "Juicio del Trueno",
            meta: "CD 19.9 s · 1 golpe · Daño 159% · Coste 160 T·140 M",
            desc: "2 usos en 7 s convierten Habilidad normal en Juicio Divino 5 s (329% ATK, último golpe -5 s CD, se elimina tras 1 uso)."
          },
          {
            slot: "Ataque especial",
            name: "Campo Electromagnético",
            meta: "CD 16.5 s · 1 golpe · Coste 111 T·48 M",
            desc: "Inmune a Reacciones; 16% ATK cada 0.5 s por 5 s; cada golpe -1 s CD Habilidad normal y +10% daño de Habilidad normal 20 s, máx. 5."
          },
          {
            slot: "Definitiva",
            name: "Domo de Plasma: Sobrecarga",
            meta: "CD 10 s · 2 golpes · Daño 406% · Cargas 2",
            desc: "Ataque Combinado base: +20% ATK en todo ATK Elemental (máx. 5000) 10 s y +10% ATK por golpe no físico."
          },
          {
            slot: "Relevo",
            name: "Rayo Eléctrico",
            meta: "1 golpe · Daño 124% · Coste 225 M",
            desc: ""
          },
          {
            slot: "Pasiva",
            name: "Cortocircuito",
            meta: "1 golpe",
            desc: "Ataque Combinado base otorga Sobrecarga 25 s (+50% daño de Rayo); con Sobrecarga, Juicio del Trueno aplica Vulnerable 10 s (+30% Ruptura de DEF)."
          }
        ]
      }
    ]
  },
  {
    name: "Seranox",
    rarity: "SSR",
    baseRole: "Ruptor / Buster",
    baseElement: "Fuego",
    weapons: ["Grimorio", "Estoque", "Nunchaku"],
    stats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, critRate: 10 },
    adventurePassive: {
      name: "Aleteo de Sueños",
      description:
        "El poder de «Mariposa de los Sueños» embota los sentidos de la mascota que montas, reduciendo el coste de aguante en un 20% al planear, volar, nadar o bucear sobre ella; aplica en formación de equipo."
    },
    story:
      "Apóstol del «Abismo» que sigue a Sarasik. Posee la capacidad de controlar los sentidos de un objetivo para hacer que caiga en cualquier ilusión que desee. Actúa según las órdenes de Sarasik, pero también tiene un lado salvaje y a veces hace lo que le place.",
    masteries: [
      {
        weapon: "Grimorio",
        role: "Ruptor / Buster",
        element: "Fuego",
        skills: [
          { slot: "Ataque normal", name: "Abanico de Mariposa Llameante", meta: "6 golpes · Daño 103% · Medidor +12 · Magia +4", desc: "" },
          { slot: "Habilidad normal", name: "Sombra de Mariposa", meta: "CD 18 s · 3 golpes · Daño 153% · Coste 490 T·90 M", desc: "" },
          { slot: "Ataque especial", name: "Ráfaga de Mariposa Ígnea", meta: "CD 9 s · 7 golpes · Coste 210 T·23 M", desc: "" },
          { slot: "Definitiva", name: "Sueño de Mariposa", meta: "CD 9 s · 7 golpes · Coste 210 T·23 M", desc: "" },
          { slot: "Relevo", name: "Embestida de Mariposa", meta: "3 golpes · Daño 82% · Coste 175 M", desc: "" },
          { slot: "Pasiva", name: "Mariposa de los Sueños", meta: "1 golpe", desc: "" }
        ]
      },
      {
        weapon: "Estoque",
        role: "Soporte",
        element: "Hielo",
        skills: [
          { slot: "Ataque normal", name: "Estocada Fantasma", meta: "6 golpes · Daño 74% · Medidor +43 · Magia +8", desc: "" },
          { slot: "Habilidad normal", name: "Maestra Glacial", meta: "CD 22 s · 7 golpes · Coste 561 T·243 M", desc: "" },
          { slot: "Ataque especial", name: "Piruetas de Escarcha", meta: "CD 10 s · 1 golpe · Daño 259% · Cargas 2", desc: "" },
          { slot: "Definitiva", name: "Réquiem de Escarcha", meta: "CD 10 s · 1 golpe · Daño 259% · Cargas 2", desc: "" },
          { slot: "Relevo", name: "Aluvión de Escarcha", meta: "1 golpe · Daño 62% · Coste 350 M", desc: "" },
          { slot: "Pasiva", name: "Musa de Escarcha", meta: "1 golpe", desc: "" }
        ]
      },
      {
        weapon: "Nunchaku",
        role: "Soporte",
        element: "Fuego",
        skills: [
          { slot: "Ataque normal", name: "Latigazo Ardiente", meta: "13 golpes · Daño 73% · Medidor +43 · Magia +8", desc: "" },
          { slot: "Habilidad normal", name: "Giro abrasador", meta: "CD 22 s · 8 golpes · Daño 301% · Coste 135 T·73 M", desc: "" },
          { slot: "Ataque especial", name: "Espiral Abrasadora", meta: "CD 10 s · 9 golpes · Daño 197% · Cargas 2", desc: "" },
          { slot: "Definitiva", name: "Final Infernal", meta: "CD 10 s · 9 golpes · Daño 197% · Cargas 2", desc: "" },
          { slot: "Relevo", name: "Llamarada de Ascuas", meta: "4 golpes · Daño 64% · Coste 350 M", desc: "" },
          { slot: "Pasiva", name: "Tizón", meta: "1 golpe", desc: "" }
        ]
      }
    ]
  },
  {
    name: "Slater",
    rarity: "SR",
    baseRole: "Atacante",
    baseElement: "Fuego",
    weapons: ["Gran espada", "Hacha", "Nunchaku"],
    stats: { hp: 1200, atk: 200, def: 160, spd: 500, accuracy: 50, block: 30, critRate: 5 },
    adventurePassive: {
      name: "Borrar Presencia",
      description:
        "Reinicia el aggro de los enemigos normales y evita que vuelvan a detectar mientras se usa Aguante."
    },
    story:
      "Antiguo capitán de <Rugidos Amanecer del>, una orden de caballeros que sirvió directamente bajo el rey. Mantiene una lealtad inquebrantable hacia el antiguo rey, Bartra, y sigue actuando conforme a su voluntad.",
    masteries: [
      {
        weapon: "Gran espada",
        role: "Atacante",
        element: "Fuego",
        skills: [
          { slot: "Ataque normal", name: "Espada Gigante", meta: "7 golpes · Daño 143% · Medidor +20 · Magia +7", desc: "" },
          {
            slot: "Habilidad normal",
            name: "Caída de Poder",
            meta: "CD 12 s · 5 golpes · Daño 278% · Coste 133 T·116 M",
            desc: "Aumenta en un 20% el daño infligido a enemigos Aturdidos."
          },
          { slot: "Ataque especial", name: "Golpe Final", meta: "CD 7.5 s · 3 golpes · Daño 186% · Coste 152 T·66 M", desc: "" },
          {
            slot: "Definitiva",
            name: "Aplastamiento de Poder",
            meta: "CD 10 s · 2 golpes · Daño 416% · Cargas 3",
            desc: "Si el enemigo tiene Estallido de Fuego activado, queda Aturdido por 5 s."
          },
          { slot: "Relevo", name: "Golpe", meta: "1 golpe · Daño 118% · Coste 225 M", desc: "" },
          {
            slot: "Pasiva",
            name: "Llama Ardiente",
            meta: "1 golpe · Daño 15%",
            desc: "Atacar a un enemigo con Estallido de Fuego activado aumenta el daño en un 15% y potencia el Ataque especial durante 10 s para infligir un 242% de ATK."
          }
        ]
      },
      {
        weapon: "Hacha",
        role: "Soporte",
        element: "Físico",
        skills: [
          { slot: "Ataque normal", name: "Tajo de Hacha", meta: "5 golpes · Daño 51% · Medidor +30 · Magia +6", desc: "" },
          {
            slot: "Habilidad normal",
            name: "Carga de Hacha",
            meta: "CD 12 s · 2 golpes · Daño 121% · Coste 417 T·181 M",
            desc: "Otorga Sangrado Mejorado por 20 s (+20% daño de Sangrado infligido por el héroe)."
          },
          {
            slot: "Ataque especial",
            name: "Golpe Cargado",
            meta: "1 golpe · Daño 64% (64% / 110%)",
            desc: "Aplica Sangrado por 20 s (daño de Viento igual al 10% del daño infligido cada 1 s; -20% eficiencia de curación y -6% adicional por golpe crítico, máx. 10); con carga completa, -20% Resistencia Crít. por 30 s."
          },
          {
            slot: "Definitiva",
            name: "Arco Sangriento",
            meta: "CD 10 s · 5 golpes · Daño 190% · Cargas 3",
            desc: "El último golpe es crítico y aplica Herida Profunda por 15 s (+25% daño recibido) si el objetivo está Sangrando."
          },
          { slot: "Relevo", name: "Corte de Hacha", meta: "3 golpes · Daño 63% · Coste 350 M", desc: "" },
          {
            slot: "Pasiva",
            name: "Mancha de Sangre",
            meta: "1 golpe · Daño 30%",
            desc: "Cuando un aliado ataca a un enemigo Sangrando, su Daño Crít. aumenta en un 30%."
          }
        ]
      },
      {
        weapon: "Nunchaku",
        role: "Ruptor / Buster",
        element: "Físico",
        skills: [
          { slot: "Ataque normal", name: "Golpe Triple", meta: "4 golpes · Daño 102% · Medidor +21 · Magia +7", desc: "" },
          {
            slot: "Habilidad normal",
            name: "Estocada Encadenada",
            meta: "CD 16.2 s · 4 golpes · Daño 171% · Coste 140 T·111 M",
            desc: "+30 Medidor de Estallido por cada impacto a un enemigo Aturdido."
          },
          {
            slot: "Ataque especial",
            name: "Puñalada Encadenada",
            meta: "CD 10.5 s · 1 golpe · Daño 93% · Coste 81 T·31 M",
            desc: "Aturde por 5 s."
          },
          {
            slot: "Definitiva",
            name: "Furia de Hierro",
            meta: "CD 10 s · 1 golpe · Daño 252% · Cargas 3",
            desc: "Aumenta en un 40% el daño de Habilidad de relevo de todos los aliados por 30 s."
          },
          {
            slot: "Relevo",
            name: "Ola de Cuchillas",
            meta: "1 golpe · Daño 86% · Coste 175 M",
            desc: "+100 Medidor de Estallido al atacar a enemigos Aturdidos."
          },
          {
            slot: "Pasiva",
            name: "Máscara Rugiente",
            meta: "Sin coste",
            desc: "Restaura 2 Puntos de Relevo cuando el héroe activa un Estallido."
          }
        ]
      }
    ]
  },
  {
    name: "Tioreh",
    rarity: "SR",
    baseRole: "Soporte",
    baseElement: "Fuego",
    weapons: ["Grimorio", "Varita", "Bastón"],
    stats: { hp: 1200, atk: 200, def: 160, spd: 500, accuracy: 50, block: 30, critRate: 5 },
    adventurePassive: {
      name: "Lianas del Árbol Sagrado",
      description: "Invoca lianas sagradas para moverse rápidamente una distancia determinada."
    },
    story:
      "Séptimo hijo de King, el Rey Hada, y Diane, la Reina Gigante. Incapaz de resistir su anhelo y curiosidad por el mundo exterior, dejó el Bosque del Rey Hada para viajar al Reino de Liones. Aunque su audacia a veces puede causar malentendidos, posee un corazón cálido y amable.",
    masteries: [
      {
        weapon: "Grimorio",
        role: "Soporte",
        element: "Fuego",
        skills: [
          {
            slot: "Ataque normal",
            name: "Descarga Ígnea",
            meta: "10 golpes · Daño 62% · Medidor +57 · Magia +12",
            desc: "1.er 10%, 2.º 11%, 3.º 16%, 4.º 25%; Ataques normales potenciados: 95% ATK (1.er 14%, 2.º 15%, 3.º 24%, 4.º 42%)."
          },
          {
            slot: "Habilidad normal",
            name: "Eyección de Fuego",
            meta: "CD 20.8 s · 10 golpes · Daño 350% · Coste 618 T·268 M",
            desc: "Inflige 350% ATK mientras se mantiene la postura; reduce -15% Resistencia al Fuego por 40 s; usarla de nuevo cancela la postura por 86% ATK; +10% daño cada 5 golpes contra objetivos con Combustión, máx. 15."
          },
          {
            slot: "Ataque especial",
            name: "Rayo de León",
            meta: "CD 15 s · 1 golpe · Coste 381 T·81 M",
            desc: "Potencia Ataques normales por 10 s a 233% ATK (1.er 34%, 2.º 37%, 3.º 61%, 4.º 101%) y aplica Combustión por 20 s en cada golpe (-20% ATK)."
          },
          {
            slot: "Definitiva",
            name: "Aliento de Dragón",
            meta: "CD 10 s · 2 golpes · Daño 180% · Cargas 2",
            desc: "+20% daño contra enemigos con Combustión."
          },
          { slot: "Relevo", name: "Golpe de Fuego", meta: "1 golpe · Daño 65% · Coste 350 M", desc: "" },
          {
            slot: "Pasiva",
            name: "Bendición de los Espíritus: Dragón",
            meta: "1 golpe · Daño 8%",
            desc: "Cuando un aliado ataca a un enemigo con Resistencia al Fuego reducida, su Prob. Crít. aumenta en un 8%."
          }
        ]
      },
      {
        weapon: "Varita",
        role: "Guardián",
        element: "Fuego",
        skills: [
          { slot: "Ataque normal", name: "Llama Feérica", meta: "5 golpes · Daño 110% · Medidor +33 · Magia +15", desc: "" },
          {
            slot: "Habilidad normal",
            name: "Zorro Curativo",
            meta: "CD 28 s · 1 golpe · Coste 565 T·666 M",
            desc: "Restaura a los aliados en rango un 0.35% de HP máx. + 14% de ATK cada 0.7 s por 10 s."
          },
          {
            slot: "Ataque especial",
            name: "Abrazo de Oso",
            meta: "1 golpe",
            desc: "Por cada 1 s que se mantiene la postura, aumenta en un 5% la DEF de todos los aliados por 40 s, máx. 3."
          },
          {
            slot: "Definitiva",
            name: "León Ardiente",
            meta: "CD 10 s · 1 golpe · Daño 227% · Cargas 2",
            desc: "Aplica Quemadura por 20 s (máx. 5; 3% ATK de Fuego cada 1 s y -0.15% DEF por cada activación, máx. 100)."
          },
          { slot: "Relevo", name: "Niebla de Fuego", meta: "1 golpe · Daño 72% · Coste 650 M", desc: "" },
          {
            slot: "Pasiva",
            name: "Bendición de los Espíritus: Zorro",
            meta: "1 golpe · Daño 30%",
            desc: "Usar la Habilidad de relevo restaura un 15% de HP si el HP restante es del 30% o menor; CD 60 s."
          }
        ]
      },
      {
        weapon: "Bastón",
        role: "Soporte",
        element: "Tierra",
        skills: [
          { slot: "Ataque normal", name: "Estrella Fugaz", meta: "6 golpes · Daño 74% · Medidor +54 · Magia +12", desc: "" },
          {
            slot: "Habilidad normal",
            name: "Invocación: Oveja",
            meta: "CD 25 s · 1 golpe · Daño 138% · Coste 646 T·279 M",
            desc: "Crea 5 Lanas en el área; +100 Medidor de Estallido a enemigos que las pisen e inflige daño igual al 20% de DEF."
          },
          {
            slot: "Ataque especial",
            name: "Floración Celestial",
            meta: "CD 10.2 s · 1 golpe · Coste 290 T·62 M",
            desc: "Durante 5 s, cada 1 s aumenta en un 3% el daño de Tierra de los aliados en rango por 40 s, máx. 5."
          },
          {
            slot: "Definitiva",
            name: "Aterrizaje de Oso",
            meta: "CD 10 s · 1 golpe · Daño 161% · Cargas 2",
            desc: "Atacar a un enemigo con Estallido de Tierra activado inflige un 80% de DEF adicional."
          },
          { slot: "Relevo", name: "Círculo de Tierra", meta: "1 golpe · Daño 62% · Coste 350 M", desc: "" },
          {
            slot: "Pasiva",
            name: "Bendición de los Espíritus: Oso",
            meta: "1 golpe",
            desc: "Aumenta en un 25% la DEF de todos los aliados por 40 s cuando un aliado activa Estallido de Tierra."
          }
        ]
      }
    ]
  }
];

export default function App() {
  const [query, setQuery] = useState("");
  const [rarityFilter, setRarityFilter] = useState("ALL");
  const [selectedName, setSelectedName] = useState(CHARACTERS[0].name);
  const [masteryIndex, setMasteryIndex] = useState(0);
  const [showJson, setShowJson] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHARACTERS.filter((c) => {
      const matchRarity = rarityFilter === "ALL" || c.rarity === rarityFilter;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.baseElement.toLowerCase().includes(q) ||
        c.baseRole.toLowerCase().includes(q) ||
        c.weapons.some((w) => w.toLowerCase().includes(q));
      return matchRarity && matchQuery;
    });
  }, [query, rarityFilter]);

  const activeCharacter =
    filtered.find((c) => c.name === selectedName) || filtered[0] || CHARACTERS[0];
  const activeMastery =
    activeCharacter.masteries[masteryIndex] || activeCharacter.masteries[0];

  const handleSelectCharacter = (name) => {
    setSelectedName(name);
    setMasteryIndex(0);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">7DS: Origin · Base de datos</p>
          <h1>Catálogo de Héroes</h1>
        </div>
        <div className="controls">
          <input
            type="search"
            placeholder="Buscar héroe, arma o elemento..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
          />
          <select
            value={rarityFilter}
            onChange={(e) => setRarityFilter(e.target.value)}
            className="select-input"
          >
            <option value="ALL">Todas las rarezas</option>
            <option value="SSR">SSR</option>
            <option value="SR">SR</option>
          </select>
          <button
            type="button"
            onClick={() => setShowJson((v) => !v)}
            className="toggle-btn"
          >
            {showJson ? "Ver ficha" : "Ver JSON"}
          </button>
        </div>
      </header>

      <div className="layout">
        <aside className="roster">
          {filtered.map((hero) => (
            <button
              key={hero.name}
              type="button"
              onClick={() => handleSelectCharacter(hero.name)}
              className={`roster-item ${
                hero.name === activeCharacter.name ? "is-active" : ""
              }`}
            >
              <span className="hero-name">{hero.name}</span>
              <span className={`badge rarity-${hero.rarity.toLowerCase()}`}>
                {hero.rarity} · {hero.baseElement}
              </span>
            </button>
          ))}
        </aside>

        <main className="detail-panel">
          {showJson ? (
            <pre className="json-view">
              {JSON.stringify(activeCharacter, null, 2)}
            </pre>
          ) : (
            <>
              <section className="hero-header">
                <div>
                  <div className="tags">
                    <span className={`badge rarity-${activeCharacter.rarity.toLowerCase()}`}>
                      {activeCharacter.rarity}
                    </span>
                    <span className="tag">{activeCharacter.baseRole}</span>
                    <span className="tag">{activeCharacter.baseElement}</span>
                  </div>
                  <h2>{activeCharacter.name}</h2>
                  <p className="story">{activeCharacter.story}</p>
                </div>

                <div className="adventure-box">
                  <span className="label">Pasiva de aventura</span>
                  <strong>{activeCharacter.adventurePassive.name}</strong>
                  <p>{activeCharacter.adventurePassive.description}</p>
                </div>
              </section>

              <section className="stats-grid">
                <div className="stat"><span>HP</span><strong>{activeCharacter.stats.hp}</strong></div>
                <div className="stat"><span>ATK</span><strong>{activeCharacter.stats.atk}</strong></div>
                <div className="stat"><span>DEF</span><strong>{activeCharacter.stats.def}</strong></div>
                <div className="stat"><span>SPD</span><strong>{activeCharacter.stats.spd}</strong></div>
                <div className="stat"><span>PREC.</span><strong>{activeCharacter.stats.accuracy}</strong></div>
                <div className="stat"><span>BLOQ.</span><strong>{activeCharacter.stats.block}</strong></div>
                <div className="stat"><span>CRÍT.</span><strong>{activeCharacter.stats.critRate}%</strong></div>
              </section>

              <section className="mastery-section">
                <div className="mastery-tabs">
                  {activeCharacter.masteries.map((m, idx) => (
                    <button
                      key={m.weapon}
                      type="button"
                      onClick={() => setMasteryIndex(idx)}
                      className={`tab-btn ${idx === masteryIndex ? "is-active" : ""}`}
                    >
                      {m.weapon} · {m.role} ({m.element})
                    </button>
                  ))}
                </div>

                <div className="skills-list">
                  {activeMastery.skills.map((skill) => (
                    <article key={skill.slot} className="skill-card">
                      <div className="skill-top">
                        <span className="skill-slot">{skill.slot}</span>
                        <h3>{skill.name}</h3>
                      </div>
                      <p className="skill-meta">{skill.meta}</p>
                      {skill.desc && <p className="skill-desc">{skill.desc}</p>}
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
