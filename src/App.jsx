import { useEffect, useRef, useState } from 'react'

import html2canvas from 'html2canvas'

import './App.css'



const YOUTUBE_URL = 'https://www.youtube.com/@MAHU'



const personajes = [

  {

    id: 'jericho',

    nombre: 'Jericho',

    imagen: 'Jericho.webp',

    rol: 'Ruptor / Guardián / Atacante',

    elemento: 'Hielo',

    arma: 'Espadas dobles / Lanza / Estoque',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Ice Field', descripcion: 'Congela el agua en un radio definido mientras consume Aguante.' },

    historia: 'Fue Caballero Sagrado de Liones y mentora de Lancelot, hijo de Ban y Elaine. Por motivos desconocidos se convirtió en Caballero Sagrado de Camelot bajo el mando del rey Arturo, entrando en conflicto abierto con Liones.',

    maestrias: [

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Ruptor',

        elemento: 'Ice',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dual Ice Cut', meta: '5 golpes · Daño 87% · Medidor +21 · Magia +6', descripcion: 'Ataque básico con espadas dobles de Hielo.' },

          { tipo: 'Habilidad normal', nombre: 'Weapon Enchantment', meta: 'CD 30 s · 2 golpes · Coste 226 T·179 M', descripcion: 'Obtiene Sable Helado durante 10 s e inflige 161% del Ataque. Con Sable Helado, los Ataques normales teletransportan tras el objetivo (+15% ATQ y +20 Medidor de Estallido).' },

          { tipo: 'Ataque especial', nombre: 'Ice Twin Dance', meta: 'CD 13.6 s · 6 golpes · Daño 101% · Coste 97 T·38 M', descripcion: 'Inflige 101% del Ataque. El golpe final aumenta el Medidor de Estallido en 300 mientras Sable Helado está activo.' },

          { tipo: 'Definitiva', nombre: 'Ice Needle', meta: 'CD 10 s · 7 golpes · Daño 246% · Cargas 3', descripcion: 'Inflige 246% del Ataque. Cada golpe inflige 40% adicional del daño realizado mientras Sable Helado está activo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Frozen Slash', meta: '1 golpe · Daño 87% · Coste 175 M', descripcion: 'Inflige 87% del Ataque. Aplica Congelar si el objetivo tiene Estallido de Frío activo.' },

          { tipo: 'Pasiva', nombre: 'Frozen Edge', meta: '1 golpe', descripcion: 'Activar el Estallido de Frío del héroe reduce la Resistencia al Frío del enemigo en un 25% durante 30 s y restaura 1 Punto de Relevo.' },

        ],

      },

      {

        arma: 'Maestría de Lanza (Lance Mastery)',

        rol: 'Guardián',

        elemento: 'Ice',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Ice Stab', meta: '5 golpes · Daño 89% · Medidor +38 · Magia +16', descripcion: 'Ataque básico con lanza de Hielo.' },

          { tipo: 'Habilidad normal', nombre: 'Ice Rock', meta: 'CD 35.4 s · 1 golpe · Daño 148% · Coste 565 T·666 M', descripcion: 'Inflige 148% del Ataque. El golpe final otorga Barreras del 20% de PS máx. por 20 s; si el aliado ya tenía Barrera, +20% daño de Frío aliado por 40 s.' },

          { tipo: 'Ataque especial', nombre: 'Ice Wave', meta: 'CD 10 s · 1 golpe · Daño 214% · Cargas 3', descripcion: 'Inflige 214% del Ataque. Cada golpe otorga 1 acumulación de Aliento Helado mientras el héroe tenga Barrera.' },

          { tipo: 'Definitiva', nombre: 'Ice Field', meta: 'CD 10 s · 1 golpe · Daño 214% · Cargas 3', descripcion: 'Inflige 214% del Ataque y Congela por 6 s. Aumenta el daño en un 10% por cada acumulación de Aliento Helado.' },

          { tipo: 'Habilidad de relevo', nombre: 'Frozen Slicer', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Inflige 72% del Ataque. El golpe final otorga Barreras del 12% de PS máx. y 2 acumulaciones de Aliento Helado por 10 s.' },

          { tipo: 'Pasiva', nombre: 'Frozen Protection', meta: '1 golpe', descripcion: 'Los aliados obtienen Aliento Helado por 20 s con cada golpe si tienen Barrera (máx. 10; al máximo +20% daño de Frío).' },

        ],

      },

      {

        arma: 'Maestría de Estoque (Rapier Mastery)',

        rol: 'Atacante',

        elemento: 'Ice',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Frost Slash', meta: '7 golpes · Daño 136% · Medidor +21 · Magia +6', descripcion: 'Inflige 136% del Ataque; 19% de probabilidad de reducir la DEF de Frío. 1.er: 21%, 2.º: 35%, 3.º: 61%.' },

          { tipo: 'Habilidad normal', nombre: 'Ice Blade Dance', meta: 'CD 22.1 s · 5 golpes · Daño 201% · Coste 206 T·180 M', descripcion: 'Aumenta el daño de Frío en un 20% por 10 s e inflige 201% del Ataque (+50% Prob. Crít. contra objetivos Enfriados o Congelados).' },

          { tipo: 'Ataque especial', nombre: 'Frostfang Stab', meta: 'CD 17.2 s · 5 golpes · Daño 160% · Coste 135 T·58 M', descripcion: 'Inflige 160% del Ataque (+50% Prob. Crít. vs Enfriados/Congelados; cada golpe reduce el CD de Habilidad normal en 2 s).' },

          { tipo: 'Definitiva', nombre: 'Glacial Blitz', meta: 'CD 10 s · 5 golpes · Daño 451% · Cargas 3', descripcion: 'Inflige 451% del Ataque (+50% Prob. Crít. vs Enfriados/Congelados; cada golpe reduce el CD de Ataque especial y Habilidad normal en 2 s).' },

          { tipo: 'Habilidad de relevo', nombre: 'Cold Strike', meta: '2 golpes · Daño 132% · Coste 225 M', descripcion: 'Ataque de relevo con estoque de Hielo.' },

          { tipo: 'Pasiva', nombre: 'Glacial Barrage', meta: '1 golpe', descripcion: 'Aumenta el Daño Crítico en un 3% por 5 s al atacar a un enemigo Enfriado o Congelado (máx. 25 veces).' },

        ],

      },

    ],

  },

  {

    id: 'khala',

    nombre: 'Khala',

    imagen: 'Khala.webp',

    rol: 'Ruptor / Atacante',

    elemento: 'Tierra / Viento',

    arma: 'Guanteletes / Nunchakus / Espadas dobles',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Deft Fingers', descripcion: 'Permite obtener recompensas 3 veces seguidas usando llaves de cubo adicionales si Khala está en el equipo (excluye Frenesí de Corrupción y Frenesí Masivo).' },

    historia: 'Una ladrona de Ravens que posee la magia "Shaper", capaz de copiar temporalmente cualquier objeto. Jamás copia dinero, convencida de que el honor define a un ladrón.',

    maestrias: [

      {

        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',

        rol: 'Ruptor',

        elemento: 'Earth',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Combo Blast', meta: '12 golpes · Daño 107% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con guanteletes de Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Hook Blast', meta: 'CD 26 s · 6 golpes · Coste 174 T·138 M', descripcion: 'Inmune a Reacciones; +50% del Daño Crítico como daño de Habilidad normal aliado por 40 s (máx. 60%), 110% ATQ y trompo explosivo del 140% ATQ.' },

          { tipo: 'Ataque especial', nombre: 'Impact Mine', meta: 'CD 20 s · 4 golpes · Daño 150% · Coste 113 T·44 M', descripcion: '150% ATQ y genera 5 bombas alrededor (cada contacto sube Medidor de Estallido en 1.5% ATQ, máx. 200, y hace 30% ATQ; explotan a los 1.5 s). 1.er: 66%, 2.º: 84%.' },

          { tipo: 'Definitiva', nombre: 'Blast Top', meta: 'CD 10 s · 1 golpe · Daño 300% · Cargas 2', descripcion: '300% ATQ; cada golpe sube Medidor de Estallido en 2% ATQ (máx. 300) y +50% daño de Habilidad normal de Tierra recibido por 30 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Bomb Drop', meta: '1 golpe · Daño 85% · Coste 175 M', descripcion: 'Ataque de relevo con guanteletes.' },

          { tipo: 'Pasiva', nombre: 'Trickster', meta: '1 golpe', descripcion: 'El Ataque de Tierra aumenta en un 10% del Ataque del héroe por 30 s cuando un aliado activa Estallido de Tierra (máx. 3000).' },

        ],

      },

      {

        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',

        rol: 'Ruptor',

        elemento: 'Wind',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Gale Sweep', meta: '16 golpes · Daño 103% · Medidor +6 · Magia +2', descripcion: 'Ataque básico con nunchakus de Viento.' },

          { tipo: 'Habilidad normal', nombre: 'Whirlwind', meta: '1 golpe', descripcion: 'Inmune a Reacciones al lanzar.' },

          { tipo: 'Ataque especial', nombre: 'Windmill', meta: 'CD 18 s · 1 golpe · Daño 124% · Coste 103 T·40 M', descripcion: '124% ATQ; cada golpe aplica 1 acumulación de Viento Amargo por 40 s (máx. 50; +10% daño de Estallido de Viento activo por acumulación).' },

          { tipo: 'Definitiva', nombre: 'Gale Snare', meta: 'CD 10 s · 17 golpes · Daño 290% · Cargas 2', descripcion: '290% ATQ (+0.5% ATQ a Medidor de Estallido por golpe, máx. 100); el golpe final hace +350% ATQ contra Estallido de Viento activo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Swallow Dive', meta: '2 golpes · Daño 87% · Coste 175 M', descripcion: 'Ataque de relevo con nunchakus.' },

          { tipo: 'Pasiva', nombre: 'Wind Acrobat', meta: '1 golpe · Daño 15%', descripcion: 'Contra Viento Amargo +15% Prob. Crít. aliada; al activar Estallido de Viento, +50% Daño Crítico de Viento por 30 s y barreras del 250% ATQ por 20 s.' },

        ],

      },

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Atacante',

        elemento: 'Wind',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Twin Edge', meta: '19 golpes · Daño 232% · Medidor +4 · Magia +2', descripcion: '232% ATQ; 10 golpes otorgan Shaper - Espadas dobles (+30% daño de Viento en combate). Sin Espejo-Shaper, +15 Magia por golpe.' },

          { tipo: 'Habilidad normal', nombre: 'Blade Volley', meta: 'CD 19 s · 12 golpes · Daño 164% · Coste 97 T·85 M', descripcion: 'Otorga Shaper - Espadas dobles (164% ATQ); con Espejo-Shaper se convierte en Ataque normal: Shaper - Blade Volley.' },

          { tipo: 'Ataque especial', nombre: 'Mirror Dive', meta: 'CD 13 s · 3 golpes · Daño 115% · Coste 66 T·28 M', descripcion: 'Otorga Shaper - Espadas dobles (115% ATQ); con Espejo-Shaper se convierte en Ataque normal: Shaper - Mirror Dive.' },

          { tipo: 'Definitiva', nombre: 'Mirror Arsenal', meta: 'CD 10 s · 1 golpe · Cargas 1', descripcion: 'Zona 20 s que otorga Espejo-Shaper cada 1 s por 10 s; con Espejo-Shaper pasa a Shaper - Mirage Blade.' },

          { tipo: 'Habilidad de relevo', nombre: 'Hook Slash', meta: '6 golpes · Daño 131% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },

          { tipo: 'Pasiva', nombre: 'Copycat', meta: '1 golpe · Daño 40%', descripcion: '+40% Resistencia Crítica como Prob. Crít. (máx. 30%) y +35% DEF crítica como Daño Crítico (máx. 70%).' },

        ],

      },

    ],

  },

  {

    id: 'king',

    nombre: 'King',

    imagen: 'King.webp',

    rol: 'Atacante / Guardián / Soporte',

    elemento: 'Sagrado / Físico / Tierra',

    arma: 'Bastón / Grimorio / Varita',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Flight', descripcion: 'Vuela a gran velocidad hacia una ubicación específica.' },

    historia: 'Miembro de <Los Siete Pecados Capitales> que porta la marca de la Pereza. También es conocido como Harlequin, el rey de las Hadas.',

    maestrias: [

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Atacante',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Piercing Staff', meta: '4 golpes · Daño 140% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con bastón de atributo Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Holy Swarm', meta: 'CD 12 s · 2 golpes · Daño 245% · Coste 133 T·116 M', descripcion: 'Inflige daño igual al 245% del Ataque y otorga acumulaciones de Floración (Bloom) por 20 s (máx. 15).' },

          { tipo: 'Ataque especial', nombre: 'Tempest Staff', meta: 'CD 7.5 s · 1 golpe · Daño 166% · Coste 76 T·33 M', descripcion: 'Otorga 1 acumulación de Floración por 20 s (máx. 15) e inflige 166% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'Shining Blaze', meta: 'CD 10 s · 2 golpes · Daño 433% · Cargas 3', descripcion: 'Inflige 433% del Ataque (+2% por Floración; con Floración Plena +50% daño y +50% Prob. Crít.).' },

          { tipo: 'Habilidad de relevo', nombre: 'Bee Chase', meta: '5 golpes · Daño 114% · Coste 225 M', descripcion: 'Inflige 114% del Ataque y aumenta la Prob. Crít. en un 15% por 20 s.' },

          { tipo: 'Pasiva', nombre: 'Fairy King', meta: '1 golpe', descripcion: 'Otorga Floración por 20 s al asestar un golpe crítico o atacar a un enemigo con Estallido activo (máx. 15).' },

        ],

      },

      {

        arma: 'Maestría de Grimorio (Grimoire Mastery)',

        rol: 'Guardián',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Guardian Punch', meta: '4 golpes · Daño 72% · Medidor +38 · Magia +17', descripcion: 'Inflige 72% del Ataque; 20% de probabilidad de aplicar Marca del Bosque por 40 s (máx. 10).' },

          { tipo: 'Habilidad normal', nombre: 'Protector of the Forest', meta: 'CD 16 s · 1 golpe · Daño 151% · Coste 285 T·335 M', descripcion: 'Inflige 151% del Ataque y aplica 3 acumulaciones de Marca del Bosque por 40 s.' },

          { tipo: 'Ataque especial', nombre: 'Guardian Shield', meta: '1 golpe · Daño 65%', descripcion: 'Inmune a Reacciones y -65% daño recibido en postura.' },

          { tipo: 'Definitiva', nombre: "Forest's Protection", meta: 'CD 10 s · 1 golpe · Cargas 4', descripcion: 'Otorga Protección del Bosque por 20 s (Barrera del 18% PS máx. y cura periódica).' },

          { tipo: 'Habilidad de relevo', nombre: 'Upper Arc', meta: '1 golpe · Daño 70% · Coste 650 M', descripcion: 'Ataque de relevo con grimorio.' },

          { tipo: 'Pasiva', nombre: "Sacred Tree's Protection", meta: '1 golpe · Daño 30%', descripcion: 'Reduce el daño aliado en un 20% y aumenta la Eficiencia de Curación en un 30% con 30% PS o menos.' },

        ],

      },

      {

        arma: 'Maestría de Varita (Wand Mastery)',

        rol: 'Soporte',

        elemento: 'Tierra',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Earth Shot', meta: '6 golpes · Daño 52% · Medidor +59 · Magia +13', descripcion: 'Ataque básico con varita de Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Fairy Power', meta: 'CD 20 s · 1 golpe · Daño 130% · Coste 600 T·260 M', descripcion: 'Inflige 130% del Ataque y otorga Hada del Bosque (+20% daño de Tierra) por 40 s.' },

          { tipo: 'Ataque especial', nombre: 'Healing Stance', meta: '1 golpe', descripcion: 'Restaura 80 de Medidor Mágico por segundo y aumenta la DEF aliada en un 6% por 20 s (máx. 5).' },

          { tipo: 'Definitiva', nombre: 'Sharp Slash', meta: 'CD 15 s · 1 golpe · Daño 167% · Cargas 1', descripcion: 'Inflige 167% del Ataque y restaura 100 de Medidor Mágico por golpe.' },

          { tipo: 'Habilidad de relevo', nombre: 'Earth Impact', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Inflige 62% del Ataque y restaura 200 de Medidor Mágico.' },

          { tipo: 'Pasiva', nombre: "Fairy's Protection", meta: '1 golpe', descripcion: 'Aumenta el ATQ y la DEF de aliados de Tierra en un 5% por cada punto de Magia (máx. 7).' },

        ],

      },

    ],

  },

  {

    id: 'lancelot',

    nombre: 'Lancelot',

    imagen: 'Lancelot.webp',

    rol: 'Atacante / Soporte',

    elemento: 'Sagrado / Físico / Tierra',

    arma: 'Bastón / Espada larga / Guanteletes',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Fox Form', descripcion: 'Lancelot se transforma en un zorro con probabilidad de Impulso de Suerte al capturar.' },

    historia: 'Hijo de Ban y Elaine. Gracias a la sangre de Hada que heredó, puede leer la mente de los demás y transformarse.',

    maestrias: [

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Atacante',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Chain Spear', meta: '10 golpes · Daño 160% · Medidor +5 · Magia +2', descripcion: 'Ataque básico con bastón Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Holy Spear', meta: 'CD 17.8 s · 1 golpe · Daño 140% · Coste 75 T·67 M', descripcion: 'Inflige 140% del Ataque y potencia su rotación.' },

          { tipo: 'Ataque especial', nombre: 'Light Rush', meta: 'CD 10.6 s · 1 golpe · Daño 73% · Coste 20 T·14 M', descripcion: 'Inflige 73% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'Shining Road', meta: 'CD 10 s · 2 golpes · Daño 353% · Cargas 2', descripcion: 'Inflige 353% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Lightfall', meta: '2 golpes · Daño 138% · Coste 225 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Insight', meta: '1 golpe · Daño 450%', descripcion: 'Potencia los Ataques normales tras su secuencia.' },

        ],

      },

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Atacante',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Chain Flash', meta: '7 golpes · Daño 165% · Medidor +1 · Magia +1', descripcion: 'Inflige 165% del Ataque.' },

          { tipo: 'Habilidad normal', nombre: 'Skycleave', meta: '6 golpes', descripcion: 'Habilidad normal con espada larga.' },

          { tipo: 'Ataque especial', nombre: 'Iai Stance', meta: 'CD 8 s · 1 golpe · Daño 85% · Coste 28 T·22 M', descripcion: 'Inmune a Reacciones.' },

          { tipo: 'Definitiva', nombre: 'Instant Flash', meta: 'CD 10 s · 5 golpes · Daño 435% · Cargas 2', descripcion: 'Inflige 435% del Ataque y otorga Mind’s Eye.' },

          { tipo: 'Habilidad de relevo', nombre: 'Stormblade', meta: '1 golpe · Daño 133% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },

          { tipo: 'Pasiva', nombre: "Mind's Eye", meta: '1 golpe', descripcion: 'Mejora la rotación tras la Habilidad de relevo.' },

        ],

      },

      {

        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',

        rol: 'Soporte',

        elemento: 'Tierra',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Step Shot', meta: '8 golpes · Daño 75% · Medidor +14 · Magia +3', descripcion: 'Ataque básico con guanteletes de Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Arrow Rain', meta: '1 golpe', descripcion: 'Reduce la DEF de Tierra en un 24% por 40 s.' },

          { tipo: 'Ataque especial', nombre: 'Anchor Shot', meta: 'CD 20 s · 1 golpe · Daño 72% · Coste 416 T·88 M', descripcion: 'Inflige 72% ATQ y aplica Anchor Shot por 20 s.' },

          { tipo: 'Definitiva', nombre: 'Grand Rift', meta: 'CD 10 s · 1 golpe · Daño 250% · Cargas 2', descripcion: 'Inflige 250% ATQ.' },

          { tipo: 'Habilidad de relevo', nombre: 'Burst Arrow', meta: '1 golpe · Daño 59% · Coste 350 M', descripcion: 'Ataque de relevo con guanteletes.' },

          { tipo: 'Pasiva', nombre: 'Heart Reading', meta: '1 golpe', descripcion: 'Restaura Medidor de Relevo y potencia el Daño Crítico de Tierra.' },

        ],

      },

    ],

  },

  {

    id: 'mannie',

    nombre: 'Mannie',

    imagen: 'Mannie.webp',

    rol: 'Soporte / Atacante',

    elemento: 'Sagrado / Hielo',

    arma: 'Bastón / Espadas dobles / Espada larga',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Starlight Resonance', descripcion: 'Resalta los Fragmentos Estelares cercanos al resonar con ellos.' },

    historia: 'Sacerdotisa Mannie de los Dracos.',

    maestrias: [

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Soporte',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: "Priestess's Light", meta: '5 golpes · Daño 83% · Medidor +55 · Magia +12', descripcion: 'Ataque básico con bastón Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Holy Judgment', meta: 'CD 21 s · 1 golpe · Daño 168% · Coste 623 T·270 M', descripcion: 'Inflige 168% ATQ y aplica Punishment por 15 s.' },

          { tipo: 'Ataque especial', nombre: "Priestess's Blessing", meta: 'CD 15 s · 1 golpe · Coste 390 T·90 M', descripcion: 'Otorga Draco Priestess por 15 s.' },

          { tipo: 'Definitiva', nombre: 'Flash Explosion', meta: 'CD 10 s · 2 golpes · Daño 93% · Cargas 3', descripcion: 'Reinicia el CD de Habilidad normal aliado.' },

          { tipo: 'Habilidad de relevo', nombre: 'Holy Light', meta: '1 golpe · Daño 87% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Dragon Priestess', meta: '1 golpe · Daño 30%', descripcion: 'Potencia Definitiva y Combinados aliados.' },

        ],

      },

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Soporte',

        elemento: 'Hielo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Flying Blades', meta: '11 golpes · Daño 71% · Medidor +27 · Magia +6', descripcion: 'Inflige 71% ATQ.' },

          { tipo: 'Habilidad normal', nombre: 'Frozen Soul Shatter', meta: 'CD 26.9 s · 5 golpes · Daño 113% · Coste 758 T·328 M', descripcion: 'Inflige 113% ATQ.' },

          { tipo: 'Ataque especial', nombre: 'Frost Spike Dash', meta: 'CD 13.6 s · 2 golpes · Daño 73% · Coste 355 T·75 M', descripcion: 'Inflige 73% ATQ.' },

          { tipo: 'Definitiva', nombre: 'Snowfield of the Void', meta: 'CD 10 s · 2 golpes · Daño 225% · Cargas 3', descripcion: 'Inflige 225% ATQ.' },

          { tipo: 'Habilidad de relevo', nombre: 'White Snow', meta: '1 golpe · Daño 61% · Coste 350 M', descripcion: 'Ataque de relevo con espadas dobles.' },

          { tipo: 'Pasiva', nombre: 'Priestess of Frost', meta: '1 golpe · Daño 35%', descripcion: '+35% daño de Frío aliado contra objetivos con Frostbite máximo.' },

        ],

      },

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Atacante',

        elemento: 'Hielo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Sword Dance', meta: '5 golpes · Daño 126%', descripcion: 'Ataque básico con espada larga de Hielo.' },

          { tipo: 'Habilidad normal', nombre: 'Frost Release', meta: 'CD 31 s · 1 golpe · Daño 120% · Coste 264 T·230 M', descripcion: 'Inflige 120% ATQ.' },

          { tipo: 'Ataque especial', nombre: 'Frost Blade Whirl', meta: 'CD 10 s · 1 golpe · Daño 33% · Cargas 3', descripcion: 'Inflige 33% ATQ.' },

          { tipo: 'Definitiva', nombre: "Priestess's Barrier", meta: 'CD 10 s · 1 golpe · Daño 33% · Cargas 3', descripcion: 'Crea un área por 10 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Frost Blade', meta: '2 golpes · Daño 104% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },

          { tipo: 'Pasiva', nombre: 'Priestess of the Sword', meta: '1 golpe · Daño 18%', descripcion: '+18% Prob. Crít. y +45% Daño Crítico vs Estallido de Frío activo.' },

        ],

      },

    ],

  },

  {

    id: 'melascula',

    nombre: 'Melascula',

    imagen: 'Melascula.webp',

    rol: 'Guardián / Soporte / Atacante',

    elemento: 'Oscuridad / Fuego',

    arma: 'Espada y escudo / Estoque / Lanza',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Cocoon of Life', descripcion: 'Acumula Energía Vital al derrotar monstruos para recuperar PS al usar Habilidades de Aventura.' },

    historia: 'Un Demonio perteneciente a <Los Diez Mandamientos>, portadora del Mandamiento de la «Fe».',

    maestrias: [

      {

        arma: 'Maestría de Espada y escudo (Sword and Shield Mastery)',

        rol: 'Guardián',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Viper Needle', meta: '17 golpes · Daño 68% · Medidor +15 · Magia +8', descripcion: 'Inflige daño igual al 68% de la Defensa.' },

          { tipo: 'Habilidad normal', nombre: 'Viper Chaser', meta: 'CD 22.5 s · 1 golpe · Coste 381 T·449 M', descripcion: 'Invoca una serpiente que rastrea enemigos y aplica Veneno.' },

          { tipo: 'Ataque especial', nombre: 'Soul Siphon', meta: 'CD 25 s · 2 golpes · Daño 70% · Coste 348 T·201 M', descripcion: 'Otorga barreras y cura en función de la Defensa.' },

          { tipo: 'Definitiva', nombre: 'Deadly Poison', meta: 'CD 30 s · 1 golpe · Daño 10% · Cargas 3', descripcion: 'Inflige daño escalado por Defensa y refuerza barreras.' },

          { tipo: 'Habilidad de relevo', nombre: 'Venom Rain', meta: '8 golpes · Daño 59% · Coste 650 M', descripcion: 'Ataque de relevo con espada y escudo.' },

          { tipo: 'Pasiva', nombre: "Viper's Embrace", meta: '1 golpe · Daño 8%', descripcion: 'Potencia el Ataque de Oscuridad y el Medidor Mágico.' },

        ],

      },

      {

        arma: 'Maestría de Estoque (Rapier Mastery)',

        rol: 'Soporte',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: "Death's Beckoning", meta: '7 golpes · Daño 72% · Medidor +22 · Magia +4', descripcion: 'Inflige 72% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Soul Surge', meta: 'CD 10 s · 1 golpe · Daño 321% · Cargas 3', descripcion: 'Inflige 321% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'Black Bloom', meta: 'CD 19.3 s · 1 golpe · Daño 74% · Coste 402 T·85 M', descripcion: 'Inflige 74% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Hand of Darkness', meta: '1 golpe · Daño 63% · Coste 350 M', descripcion: 'Ataque de relevo con estoque.' },

          { tipo: 'Pasiva', nombre: 'Soul Thirst', meta: '1 golpe · Daño 30%', descripcion: 'Reduce el consumo de Magia y potencia la Definitiva.' },

        ],

      },

      {

        arma: 'Maestría de Lanza (Lance Mastery)',

        rol: 'Atacante',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Light of Karmic Fire', meta: '6 golpes · Daño 159% · Medidor +7 · Magia +3', descripcion: 'Inflige 159% del Ataque.' },

          { tipo: 'Habilidad normal', nombre: 'Demonic Reach', meta: 'CD 20 s · 1 golpe · Daño 249% · Coste 160 T·140 M', descripcion: 'Inflige 249% del Ataque y aplica Dark Veil.' },

          { tipo: 'Ataque especial', nombre: 'Hellgate Breach', meta: 'CD 15 s · 1 golpe · Daño 68% · Coste 55 T·24 M', descripcion: 'Inflige daño escalable contra Estallido de Fuego.' },

          { tipo: 'Definitiva', nombre: 'Ring of Repose', meta: 'CD 10 s · 1 golpe · Daño 45% · Cargas 2', descripcion: 'Otorga Shed y reduce el CD del Ataque especial.' },

          { tipo: 'Habilidad de relevo', nombre: 'Infernal Grip', meta: '1 golpe · Daño 135% · Coste 225 M', descripcion: 'Ataque de relevo con lanza de Fuego.' },

          { tipo: 'Pasiva', nombre: 'Mark of the Vengeful Spirit', meta: '1 golpe', descripcion: 'Aumenta Daño Crítico y Ataque de Fuego por acumulación.' },

        ],

      },

    ],

  },

  {

    id: 'meliodas',

    nombre: 'Meliodas',

    imagen: 'Meliodas.webp',

    rol: 'Atacante',

    elemento: 'Oscuridad',

    arma: 'Espada larga / Hacha / Espadas dobles',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: "Captain's Acumen", descripcion: 'Permite realizar saltos dobles y correr por paredes.' },

    historia: 'Líder de <Los Siete Pecados Capitales> y dueño de la taberna móvil <Boar Hat>.',

    maestrias: [

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Atacante',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dark Slash', meta: '8 golpes · Daño 160% · Medidor +11 · Magia +4', descripcion: 'Ataque básico con espada larga de Oscuridad.' },

          { tipo: 'Habilidad normal', nombre: 'Chain Attack', meta: 'CD 27 s · 6 golpes · Daño 286% · Coste 197 T·173 M', descripcion: 'Inflige 286% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Abyssal Dash', meta: 'CD 17 s · 2 golpes · Daño 93% · Coste 133 T·57 M', descripcion: 'Otorga Prisa e inflige 93% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'Blazing Cross', meta: 'CD 10 s · 3 golpes · Daño 449% · Cargas 3', descripcion: 'Inflige 449% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Dark Force', meta: '1 golpe · Daño 133% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },

          { tipo: 'Pasiva', nombre: 'Speed Master', meta: '1 golpe · Daño 200%', descripcion: 'Potencia el impacto contra Estallido de Oscuridad.' },

        ],

      },

      {

        arma: 'Maestría de Hacha (Axe Mastery)',

        rol: 'Atacante',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dark Axe', meta: '5 golpes · Daño 164% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con hacha de Oscuridad.' },

          { tipo: 'Habilidad normal', nombre: 'Circle Slash', meta: 'CD 22 s · 2 golpes · Daño 184% · Coste 205 T·180 M', descripcion: 'Inflige 184% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Abyssal Power Smash', meta: '2 golpes · Daño 140% · Coste 152 T·65 M', descripcion: 'Inflige 140% / 302% del Ataque según carga.' },

          { tipo: 'Definitiva', nombre: "Demon's Fighting Spirit", meta: 'CD 10 s · 1 golpe · Daño 407% · Cargas 3', descripcion: 'Inflige 407% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Power Arc', meta: '5 golpes · Daño 134% · Coste 225 M', descripcion: 'Ataque de relevo con hacha.' },

          { tipo: 'Pasiva', nombre: 'Strike Master', meta: '1 golpe · Daño 120%', descripcion: 'Otorga Liberación Infernal.' },

        ],

      },

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Atacante',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dark Dual Slash', meta: '13 golpes · Daño 162% · Medidor +12 · Magia +4', descripcion: 'Inflige 162% del Ataque.' },

          { tipo: 'Habilidad normal', nombre: 'Burning Slash', meta: 'CD 32 s · 6 golpes · Daño 267% · Coste 195 T·171 M', descripcion: 'Inflige 267% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Dark Rapid Slash', meta: 'CD 20 s · 3 golpes · Daño 160% · Coste 94 T·40 M', descripcion: 'Inflige 160% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'X Slash - Flurry', meta: 'CD 10 s · 10 golpes · Daño 411% · Cargas 3', descripcion: 'Inflige 411% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'X Slash', meta: '2 golpes · Daño 132% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },

          { tipo: 'Pasiva', nombre: 'Spirit Master', meta: '1 golpe · Daño 20%', descripcion: 'Otorga Poder Demoníaco.' },

        ],

      },

    ],

  },

  {

    id: 'merlin',

    nombre: 'Merlin',

    imagen: 'Merlin.webp',

    rol: 'Atacante / Ruptor',

    elemento: 'Hielo / Fuego / Rayo',

    arma: 'Grimorio / Bastón / Varita',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Elemental Harmony', descripcion: 'Dispara un proyectil elemental controlable manualmente.' },

    historia: 'Miembro de <Los Siete Pecados Capitales> que porta la marca de la Gula.',

    maestrias: [

      {

        arma: 'Maestría de Grimorio (Grimoire Mastery)',

        rol: 'Atacante',

        elemento: 'Hielo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Spatial Freeze', meta: '6 golpes · Daño 150% · Medidor +14 · Magia +5', descripcion: 'Ataque básico con grimorio de Hielo.' },

          { tipo: 'Habilidad normal', nombre: 'Frost Seed', meta: 'CD 25 s · 1 golpe · Coste 195 T·171 M', descripcion: 'Aplica Marcas de Escarcha.' },

          { tipo: 'Ataque especial', nombre: 'Cold Intellect', meta: 'CD 8 s · 1 golpe · Coste 60 T·26 M', descripcion: 'Reemplaza el Ataque normal por Perforación Glacial.' },

          { tipo: 'Definitiva', nombre: 'Iceberg Descent', meta: 'CD 10 s · 2 golpes · Daño 394% · Cargas 2', descripcion: '+50% Daño Crítico e inflige 394% ATQ.' },

          { tipo: 'Habilidad de relevo', nombre: 'Frost Sweep', meta: '1 golpe · Daño 150% · Coste 225 M', descripcion: 'Inflige 150% ATQ.' },

          { tipo: 'Pasiva', nombre: 'Infinite Frost', meta: '1 golpe · Daño 40%', descripcion: 'Potencia el ataque contra objetivos marcados.' },

        ],

      },

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Ruptor',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Ignition Calculation', meta: '4 golpes · Daño 96% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con bastón de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Seeking Crimson', meta: 'CD 16.5 s · 1 golpe · Coste 117 T·92 M', descripcion: 'Crea una zona rastreadora de Fuego.' },

          { tipo: 'Ataque especial', nombre: 'Illusory Heat', meta: 'CD 9.4 s · 2 golpes · Coste 59 T·23 M', descripcion: 'Crea un señuelo que reduce Resistencia a Estallido de Fuego.' },

          { tipo: 'Definitiva', nombre: 'Celestial Collapse', meta: 'CD 10 s · 2 golpes · Daño 196% · Cargas 3', descripcion: '196% ATQ inicial + daño continuo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Infinite Deployment', meta: '7 golpes · Daño 86% · Coste 175 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Core Ignition', meta: '1 golpe', descripcion: 'Potencia la rotación al activar Estallido de Fuego.' },

        ],

      },

      {

        arma: 'Maestría de Varita (Wand Mastery)',

        rol: 'Atacante',

        elemento: 'Rayo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Electrostream', meta: '8 golpes · Daño 154% · Medidor +14 · Magia +5', descripcion: 'Inflige 154% ATQ.' },

          { tipo: 'Habilidad normal', nombre: 'Judgment of Thunder', meta: 'CD 19.9 s · 1 golpe · Daño 159% · Coste 160 T·140 M', descripcion: 'Inflige 159% ATQ.' },

          { tipo: 'Ataque especial', nombre: 'Electromagnetic Field', meta: 'CD 16.5 s · 1 golpe · Coste 111 T·48 M', descripcion: 'Inmune a Reacciones y reduce CD.' },

          { tipo: 'Definitiva', nombre: 'Plasma Dome: Overload', meta: 'CD 10 s · 2 golpes · Daño 406% · Cargas 2', descripcion: 'Inflige 406% ATQ.' },

          { tipo: 'Habilidad de relevo', nombre: 'Lightning Ray', meta: '1 golpe · Daño 124% · Coste 225 M', descripcion: 'Ataque de relevo con varita.' },

          { tipo: 'Pasiva', nombre: 'Circuit Break', meta: '1 golpe', descripcion: 'Otorga Sobrecarga.' },

        ],

      },

    ],

  },

  {

    id: 'seranox',

    nombre: 'Seranox',

    imagen: 'Seranox.webp',

    rol: 'Ruptor / Soporte',

    elemento: 'Fuego / Hielo',

    arma: 'Grimorio / Estoque / Nunchakus',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: {

      nombre: 'Flutters of Dreams',

      descripcion: 'El poder de 「Butterfly of Dreams」 embota los sentidos de la montura, reduciendo el coste de aguante en un 20% al planear, volar, nadar o bucear (se aplica en formación de equipo).',

    },

    historia: 'Apóstol del 「Abyss」 que sigue a Sarasik. Posee la habilidad de controlar los sentidos de un objetivo para hacerle caer en cualquier ilusión que desee.',

    maestrias: [

      {

        arma: 'Maestría de Grimorio (Grimoire Mastery)',

        rol: 'Ruptor',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Flame Butterfly Fan', meta: '6 golpes · Daño 103% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con grimorio de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Butterfly Shadow', meta: 'CD 18 s · 3 golpes · Daño 153% · Coste 490 T·90 M', descripcion: 'Habilidad normal con grimorio de Fuego.' },

          { tipo: 'Ataque especial', nombre: 'Fiery Butterfly Flurry', meta: 'CD 9 s · 7 golpes · Coste 210 T·23 M', descripcion: 'Ataque especial con grimorio de Fuego.' },

          { tipo: 'Definitiva', nombre: 'Butterfly Dream', meta: 'CD 9 s · 7 golpes · Coste 210 T·23 M', descripcion: 'Definitiva con grimorio de Fuego.' },

          { tipo: 'Habilidad de relevo', nombre: 'Butterfly Rush', meta: '3 golpes · Daño 82% · Coste 175 M', descripcion: 'Ataque de relevo con grimorio.' },

          { tipo: 'Pasiva', nombre: 'Butterfly of Dreams', meta: '1 golpe', descripcion: 'Pasiva de maestría de grimorio.' },

        ],

      },

      {

        arma: 'Maestría de Estoque (Rapier Mastery)',

        rol: 'Soporte',

        elemento: 'Hielo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Phantom Thrust', meta: '6 golpes · Daño 74% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con estoque de Hielo.' },

          { tipo: 'Habilidad normal', nombre: 'Glacial Maestra', meta: 'CD 22 s · 7 golpes · Coste 561 T·243 M', descripcion: 'Habilidad normal con estoque de Hielo.' },

          { tipo: 'Ataque especial', nombre: 'Pirouette Frost', meta: 'CD 10 s · 1 golpe · Daño 259% · Cargas 2', descripcion: 'Ataque especial con estoque de Hielo.' },

          { tipo: 'Definitiva', nombre: 'Frost Requiem', meta: 'CD 10 s · 1 golpe · Daño 259% · Cargas 2', descripcion: 'Definitiva con estoque de Hielo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Frost Barrage', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con estoque.' },

          { tipo: 'Pasiva', nombre: 'Frost Muse', meta: '1 golpe', descripcion: 'Pasiva de maestría de estoque.' },

        ],

      },

      {

        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',

        rol: 'Soporte',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Blazing Lash', meta: '13 golpes · Daño 73% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con nunchakus de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Burn Spin', meta: 'CD 22 s · 8 golpes · Daño 301% · Coste 135 T·73 M', descripcion: 'Habilidad normal con nunchakus de Fuego.' },

          { tipo: 'Ataque especial', nombre: 'Scorching Coil', meta: 'CD 10 s · 9 golpes · Daño 197% · Cargas 2', descripcion: 'Ataque especial con nunchakus de Fuego.' },

          { tipo: 'Definitiva', nombre: 'Inferno Finale', meta: 'CD 10 s · 9 golpes · Daño 197% · Cargas 2', descripcion: 'Definitiva con nunchakus de Fuego.' },

          { tipo: 'Habilidad de relevo', nombre: 'Ember Flare', meta: '4 golpes · Daño 64% · Coste 350 M', descripcion: 'Ataque de relevo con nunchakus.' },

          { tipo: 'Pasiva', nombre: 'Firebrand', meta: '1 golpe', descripcion: 'Pasiva de maestría de nunchakus.' },

        ],

      },

    ],

  },

  {

    id: 'slader',

    nombre: 'Slater',

    imagen: 'Slader.webp',

    rol: 'Atacante / Soporte / Ruptor',

    elemento: 'Fuego / Físico',

    arma: 'Espadón / Hacha / Nunchakus',

    rareza: 'SR',

    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },

    pasivaAventura: { nombre: 'Erase Presence', descripcion: 'Reinicia el agro de los enemigos normales y evita que vuelvan a generar agro mientras se usa Aguante.' },

    historia: 'Excapitán de <Roars of Dawn>, leal al antiguo rey Bartra.',

    maestrias: [

      {

        arma: 'Maestría de Espadón (Greatsword Mastery)',

        rol: 'Atacante',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Giant Sword', meta: '7 golpes · Daño 143% · Medidor +20 · Magia +7', descripcion: 'Ataque básico con espadón de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Power Drop', meta: 'CD 12 s · 5 golpes · Daño 278% · Coste 133 T·116 M', descripcion: 'Inflige 278% del Ataque (+20% a Aturdidos).' },

          { tipo: 'Ataque especial', nombre: 'Finishing Strike', meta: 'CD 7.5 s · 3 golpes · Daño 186% · Coste 152 T·66 M', descripcion: 'Inflige 186% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'Power Smite', meta: 'CD 10 s · 2 golpes · Daño 416% · Cargas 3', descripcion: 'Inflige 416% del Ataque y Aturde 5 s con Estallido de Fuego.' },

          { tipo: 'Habilidad de relevo', nombre: 'Strike', meta: '1 golpe · Daño 118% · Coste 225 M', descripcion: 'Ataque de relevo con espadón.' },

          { tipo: 'Pasiva', nombre: 'Burning Flame', meta: '1 golpe · Daño 15%', descripcion: '+15% daño y potencia Ataque especial.' },

        ],

      },

      {

        arma: 'Maestría de Hacha (Axe Mastery)',

        rol: 'Soporte',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Axe Swing', meta: '5 golpes · Daño 51% · Medidor +30 · Magia +6', descripcion: 'Ataque básico con hacha Física.' },

          { tipo: 'Habilidad normal', nombre: 'Axe Charge', meta: 'CD 12 s · 2 golpes · Daño 121% · Coste 417 T·181 M', descripcion: 'Otorga Sangrado Potenciado por 20 s.' },

          { tipo: 'Ataque especial', nombre: 'Charged Strike', meta: '1 golpe · Daño 64%', descripcion: 'Aplica Sangrado por 20 s.' },

          { tipo: 'Definitiva', nombre: 'Bloody Arc', meta: 'CD 10 s · 5 golpes · Daño 190% · Cargas 3', descripcion: 'Crítico garantizado y Herida Profunda si sangra.' },

          { tipo: 'Habilidad de relevo', nombre: 'Axe Slash', meta: '3 golpes · Daño 63% · Coste 350 M', descripcion: 'Ataque de relevo con hacha.' },

          { tipo: 'Pasiva', nombre: 'Bloodstain', meta: '1 golpe · Daño 30%', descripcion: '+30% Daño Crítico aliado contra enemigos Sangrando.' },

        ],

      },

      {

        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',

        rol: 'Ruptor',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Triple Swing', meta: '4 golpes · Daño 102% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con nunchakus Físicos.' },

          { tipo: 'Habilidad normal', nombre: 'Chain Thrust', meta: 'CD 16.2 s · 4 golpes · Daño 171% · Coste 140 T·111 M', descripcion: 'Inflige 171% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Chain Stab', meta: 'CD 10.5 s · 1 golpe · Daño 93% · Coste 81 T·31 M', descripcion: 'Aturde durante 5 s.' },

          { tipo: 'Definitiva', nombre: 'Iron Fury', meta: 'CD 10 s · 1 golpe · Daño 252% · Cargas 3', descripcion: '+40% daño de Habilidad de relevo aliado por 30 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Blade Wave', meta: '1 golpe · Daño 86% · Coste 175 M', descripcion: 'Ataque de relevo con nunchakus.' },

          { tipo: 'Pasiva', nombre: 'Roaring Mask', meta: '1 golpe', descripcion: 'Restaura 2 Puntos de Relevo al activar Estallido.' },

        ],

      },

    ],

  },

  {

    id: 'tioreh',

    nombre: 'Tioreh',

    imagen: 'Tioreh.webp',

    rol: 'Soporte / Guardián',

    elemento: 'Fuego / Tierra',

    arma: 'Grimorio / Varita / Bastón',

    rareza: 'SR',

    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },

    pasivaAventura: { nombre: 'Vines of the Sacred Tree', descripcion: 'Invoca lianas sagradas para desplazarse rápidamente una distancia determinada.' },

    historia: 'La séptima hija de King y Diane.',

    maestrias: [

      {

        arma: 'Maestría de Grimorio (Grimoire Mastery)',

        rol: 'Soporte',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Fire Bolt', meta: '10 golpes · Daño 62% · Medidor +57 · Magia +12', descripcion: 'Ataque básico con grimorio de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Fire Ejection', meta: 'CD 20.8 s · 10 golpes · Daño 350% · Coste 618 T·268 M', descripcion: 'Reduce Resistencia a Fuego un 15% por 40 s.' },

          { tipo: 'Ataque especial', nombre: 'Lion Beam', meta: 'CD 15 s · 1 golpe · Coste 381 T·81 M', descripcion: 'Potencia Ataques normales y aplica Combustión.' },

          { tipo: 'Definitiva', nombre: 'Dragon Breath', meta: 'CD 10 s · 2 golpes · Daño 180% · Cargas 2', descripcion: 'Inflige 180% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Fire Strike', meta: '1 golpe · Daño 65% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio.' },

          { tipo: 'Pasiva', nombre: 'Blessing of the Spirits: Dragon', meta: '1 golpe · Daño 8%', descripcion: '+8% Prob. Crít. aliada vs Resistencia a Fuego reducida.' },

        ],

      },

      {

        arma: 'Maestría de Varita (Wand Mastery)',

        rol: 'Guardián',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Fairy Flame', meta: '5 golpes · Daño 110% · Medidor +33 · Magia +15', descripcion: 'Ataque básico con varita de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Healing Fox', meta: 'CD 28 s · 1 golpe · Coste 565 T·666 M', descripcion: 'Cura a aliados en rango.' },

          { tipo: 'Ataque especial', nombre: 'Bear Embrace', meta: '1 golpe', descripcion: 'Aumenta Defensa aliada por postura.' },

          { tipo: 'Definitiva', nombre: 'Burning Lion', meta: 'CD 10 s · 1 golpe · Daño 227% · Cargas 2', descripcion: 'Inflige 227% del Ataque y aplica Quemadura.' },

          { tipo: 'Habilidad de relevo', nombre: 'Fire Mist', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con varita.' },

          { tipo: 'Pasiva', nombre: 'Blessing of the Spirits: Fox', meta: '1 golpe · Daño 30%', descripcion: 'Cura un 15% de PS si quedan 30% o menos.' },

        ],

      },

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Soporte',

        elemento: 'Tierra',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Shooting Star', meta: '6 golpes · Daño 74% · Medidor +54 · Magia +12', descripcion: 'Ataque básico con bastón de Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Summon: Sheep', meta: 'CD 25 s · 1 golpe · Daño 138% · Coste 646 T·279 M', descripcion: 'Crea 5 Lanas en el área.' },

          { tipo: 'Ataque especial', nombre: 'Celestial Bloom', meta: 'CD 10.2 s · 1 golpe · Coste 290 T·62 M', descripcion: 'Aumenta daño de Tierra aliado.' },

          { tipo: 'Definitiva', nombre: 'Bear Landing', meta: 'CD 10 s · 1 golpe · Daño 161% · Cargas 2', descripcion: 'Inflige 161% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Earth Circle', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Blessing of the Spirits: Bear', meta: '1 golpe', descripcion: '+25% Defensa aliada al activar Estallido de Tierra.' },

        ],

      },

    ],

  },

]



const niveles = [

  { id: 'S', nombre: 'NIVEL S', color: '#C9A45D' },

  { id: 'A', nombre: 'NIVEL A', color: '#9C75C9' },

  { id: 'B', nombre: 'NIVEL B', color: '#7165A8' },

  { id: 'C', nombre: 'NIVEL C', color: '#536C91' },

  { id: 'D', nombre: 'NIVEL D', color: '#72516F' },

]



const tituloInicial = 'Mi lista de niveles de Seven Deadly Sins: Origin'



function App() {

  const [personajeActivo, setPersonajeActivo] = useState(0)

  const [maestriaActiva, setMaestriaActiva] = useState(0)



  function seleccionarPersonaje(indice) {

    setPersonajeActivo((indice + personajes.length) % personajes.length)

    setMaestriaActiva(0)

  }



  function personajeAnterior() {

    seleccionarPersonaje(personajeActivo - 1)

  }



  function personajeSiguiente() {

    seleccionarPersonaje(personajeActivo + 1)

  }



  const [titulo, setTitulo] = useState(

    () => localStorage.getItem('mahu-titulo') || tituloInicial

  )

  const [busqueda, setBusqueda] = useState('')

  const [ubicaciones, setUbicaciones] = useState(() => {

    try {

      return JSON.parse(localStorage.getItem('mahu-ubicaciones')) || {}

    } catch {

      return {}

    }

  })

  const [historial, setHistorial] = useState([])

  const [creandoImagen, setCreandoImagen] = useState(false)

  const areaCapturaRef = useRef(null)



  const [nombreJugador, setNombreJugador] = useState(

    () => localStorage.getItem('mahu-nombre-orden') || ''

  )

  const [busquedaPotencial, setBusquedaPotencial] = useState('')

  const [potenciales, setPotenciales] = useState(() => {

    try {

      return JSON.parse(localStorage.getItem('mahu-potenciales')) || {}

    } catch {

      return {}

    }

  })

  const [creandoImagenPotenciales, setCreandoImagenPotenciales] = useState(false)

  const areaPotencialesRef = useRef(null)



  useEffect(() => {

    localStorage.setItem('mahu-ubicaciones', JSON.stringify(ubicaciones))

  }, [ubicaciones])



  useEffect(() => {

    localStorage.setItem('mahu-titulo', titulo)

  }, [titulo])



  useEffect(() => {

    localStorage.setItem('mahu-potenciales', JSON.stringify(potenciales))

  }, [potenciales])



  useEffect(() => {

    localStorage.setItem('mahu-nombre-orden', nombreJugador)

  }, [nombreJugador])



  useEffect(() => {

    function manejarTeclado(evento) {

      if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'z') {

        if (document.activeElement.tagName === 'INPUT') return

        evento.preventDefault()

        volverAtras()

      }

    }

    window.addEventListener('keydown', manejarTeclado)

    return () => window.removeEventListener('keydown', manejarTeclado)

  }, [historial])



  function guardarEnHistorial(estadoActual) {

    setHistorial(anterior => [...anterior.slice(-19), estadoActual])

  }



  function volverAtras() {

    setHistorial(anterior => {

      if (anterior.length === 0) return anterior

      const nuevoHistorial = [...anterior]

      const estadoPrevio = nuevoHistorial.pop()

      setUbicaciones(estadoPrevio)

      return nuevoHistorial

    })

  }



  function iniciarArrastre(evento, id) {

    evento.dataTransfer.setData('personaje', id)

    evento.dataTransfer.effectAllowed = 'move'

  }



  function soltarPersonaje(evento, nivel) {

    evento.preventDefault()

    const id = evento.dataTransfer.getData('personaje')

    if (!id || ubicaciones[id] === nivel) return

    guardarEnHistorial(ubicaciones)

    setUbicaciones(anterior => ({

      ...anterior,

      [id]: nivel,

    }))

  }



  function devolverPersonaje(id) {

    guardarEnHistorial(ubicaciones)

    setUbicaciones(anterior => {

      const nuevas = { ...anterior }

      delete nuevas[id]

      return nuevas

    })

  }



  function reiniciar() {

    guardarEnHistorial(ubicaciones)

    setUbicaciones({})

    setTitulo(tituloInicial)

  }



  async function crearImagen() {

    if (!areaCapturaRef.current) return

    setCreandoImagen(true)

    try {

      const canvas = await html2canvas(areaCapturaRef.current, {

        backgroundColor: '#1b1327',

        scale: 2,

        useCORS: true,

      })

      const enlace = document.createElement('a')

      const nombreArchivo = titulo.trim().replace(/\s+/g, '_') || 'mahu-lista'

      enlace.download = `${nombreArchivo}.png`

      enlace.href = canvas.toDataURL('image/png')

      enlace.click()

    } catch (error) {

      console.error('Error al crear la imagen:', error)

      alert('No se pudo generar la imagen. Revisa la consola.')

    } finally {

      setCreandoImagen(false)

    }

  }



  function cambiarPotencial(id, valorCrudo) {

    const soloDigitos = valorCrudo.replace(/\D/g, '')

    if (soloDigitos === '') {

      setPotenciales(anterior => {

        const copia = { ...anterior }

        delete copia[id]

        return copia

      })

      return

    }

    const numero = Math.min(10, Math.max(0, Number(soloDigitos)))

    setPotenciales(anterior => ({

      ...anterior,

      [id]: String(numero),

    }))

  }



  function vaciarPlantillaPotenciales() {

    setPotenciales({})

  }



  async function crearImagenPotenciales() {

    if (!areaPotencialesRef.current) return

    setCreandoImagenPotenciales(true)

    try {

      const canvas = await html2canvas(areaPotencialesRef.current, {

        backgroundColor: '#181026',

        scale: 2,

        useCORS: true,

      })

      const enlace = document.createElement('a')

      const base = nombreJugador.trim().replace(/\s+/g, '_') || 'orden'

      enlace.download = `potenciales_MAHU_${base}.png`

      enlace.href = canvas.toDataURL('image/png')

      enlace.click()

    } catch (error) {

      console.error('Error al crear la imagen de potenciales:', error)

      alert('No se pudo generar la imagen de potenciales.')

    } finally {

      setCreandoImagenPotenciales(false)

    }

  }



  const disponibles = personajes.filter(

    personaje =>

      !ubicaciones[personaje.id] &&

      personaje.nombre.toLowerCase().includes(busqueda.toLowerCase())

  )



  const personajesPotenciales = personajes.filter(

    personaje =>

      personaje.rareza !== 'SR' &&

      personaje.nombre.toLowerCase().includes(busquedaPotencial.toLowerCase())

  )



  function tarjeta(personaje, colocado = false) {

    return (

      <div

        key={personaje.id}

        className={colocado ? 'personaje-colocado' : 'gallery-character'}

        draggable

        onDragStart={evento => iniciarArrastre(evento, personaje.id)}

        onDoubleClick={() => {

          if (colocado) devolverPersonaje(personaje.id)

        }}

        title={

          colocado

            ? 'Arrastra para cambiar de nivel o haz doble clic para devolverlo'

            : 'Arrastra este personaje hacia la clasificación'

        }

      >

        <img

          src={`/personajes/${personaje.imagen}`}

          alt={personaje.nombre}

          className="retrato-personaje"

          draggable="false"

        />

        <strong>{personaje.nombre}</strong>

      </div>

    )

  }



  const personajeActual = personajes[personajeActivo]

  const maestriasActuales = personajeActual.maestrias || []

  const maestriaSeleccionada = maestriasActuales[maestriaActiva] || maestriasActuales[0]



  return (

    <div className="mahu">

      <header className="navbar">

        <a className="logo" href="#inicio">

          MAHU<span>.</span>

        </a>

        <nav>

          <a href="#inicio">Inicio</a>

          <a href="#personajes">Personajes</a>

          <a href="#tierlist">Creador de listas</a>

          <a href="#potenciales">Potenciales</a>

        </nav>

        <a className="navbar-logo-link" href="#inicio" title="MAHU">

          <img

            src="/channels4_profile.jpg"

            alt="Logo MAHU"

            className="navbar-profile-logo"

          />

        </a>

      </header>



      <main>

        <section className="hero" id="inicio">

          <div className="hero-content">

            <span className="eyebrow">✦ SEVEN DEADLY SINS: ORIGIN</span>

            <h1>

              TU MUNDO.

              <br />

              TU <span>CLASIFICACIÓN.</span>

            </h1>

            <p>

              Descubre, organiza y clasifica a tus personajes favoritos. Crea tu

              propia historia en MAHU.

            </p>

            <div className="hero-actions">

              <a href="#tierlist" className="primary-button">

                Crear mi lista ↗

              </a>

              <a href="#potenciales" className="secondary-button">

                Potenciales de la Orden

              </a>

              <a

                href={YOUTUBE_URL}

                target="_blank"

                rel="noopener noreferrer"

                className="youtube-button"

              >

                <span className="youtube-icon" aria-hidden="true">▶</span>

                Canal de MAHU

              </a>

            </div>

            <div className="hero-footer">

              <span>✧ TU CREADOR DE LISTAS</span>

              <span>COLECCIÓN MAHU</span>

            </div>

          </div>

          <div className="hero-art">

            <div className="art-circle"></div>

            <div className="art-symbol">M</div>

            <div className="art-caption">

              <span>COLECCIÓN MAHU</span>

              <strong>LAS LEYENDAS NUNCA DESAPARECEN</strong>

            </div>

          </div>

        </section>



        <section className="encyclopedia-section" id="personajes">

          <div className="encyclopedia-heading">

            <span>✦ ARCHIVO DE LEYENDAS ✦</span>

            <h2>Enciclopedia de personajes</h2>

            <p>

              Retrato a la izquierda · Estadísticas e historia al centro · Maestrías a la derecha.

            </p>

          </div>



          <div className="encyclopedia-triptych">

            <div className="cinematic-stage">

              <div className="cinematic-glow"></div>



              <div className="cinematic-counter">

                <span>ARCHIVO MAHU</span>

                <strong>

                  {String(personajeActivo + 1).padStart(2, '0')}

                  <small> / {String(personajes.length).padStart(2, '0')}</small>

                </strong>

              </div>



              <button

                className="cinematic-arrow cinematic-prev"

                onClick={personajeAnterior}

                aria-label="Personaje anterior"

              >

                ‹

              </button>



              <div className="cinematic-character">

                <img

                  key={personajeActual.id}

                  src={`/personajes/${personajeActual.imagen}`}

                  alt={personajeActual.nombre}

                />

              </div>



              <button

                className="cinematic-arrow cinematic-next"

                onClick={personajeSiguiente}

                aria-label="Personaje siguiente"

              >

                ›

              </button>



              <div className="cinematic-info">

                <span>✧ PERSONAJE DESTACADO · {personajeActual.rareza} ✧</span>

                <h3>{personajeActual.nombre}</h3>

              </div>



              <div className="cinematic-decoration">

                <span>✦</span>

                <span>✧</span>

              </div>

            </div>



            <div className="cinematic-details-card">

              <div className="details-header">

                <span>✦ FICHA DEL PERSONAJE · {personajeActual.rareza}</span>

                <h3>{personajeActual.nombre}</h3>

              </div>



              <div className="details-grid">

                <div className="detail-item">

                  <small>RAREZA</small>

                  <strong>{personajeActual.rareza}</strong>

                </div>

                <div className="detail-item">

                  <small>ROL</small>

                  <strong>{personajeActual.rol}</strong>

                </div>

                <div className="detail-item">

                  <small>ELEMENTO</small>

                  <strong>{personajeActual.elemento}</strong>

                </div>

                <div className="detail-item">

                  <small>ARMA</small>

                  <strong>{personajeActual.arma}</strong>

                </div>

              </div>



              {personajeActual.stats && (

                <div className="stats-strip">

                  {[

                    ['PS', personajeActual.stats.hp],

                    ['ATQ', personajeActual.stats.atk],

                    ['DEF', personajeActual.stats.def],

                    ['VEL', personajeActual.stats.spd],

                    ['PREC', personajeActual.stats.accuracy],

                    ['BLOQ', personajeActual.stats.block],

                    ['CRÍT %', personajeActual.stats.crit],

                  ].map(([etiqueta, valor]) => (

                    <div className="stat-chip" key={etiqueta}>

                      <small>{etiqueta}</small>

                      <strong>{valor}</strong>

                    </div>

                  ))}

                </div>

              )}



              {personajeActual.pasivaAventura && (

                <div className="adventure-box">

                  <small>PASIVA DE AVENTURA · {personajeActual.pasivaAventura.nombre}</small>

                  <p>{personajeActual.pasivaAventura.descripcion}</p>

                </div>

              )}



              <div className="details-lore">

                <small>HISTORIA Y RESEÑA</small>

                <p>{personajeActual.historia}</p>

              </div>

            </div>



            <aside className="masteries-panel">

              <div className="details-header">

                <span>✦ ARSENAL &amp; HABILIDADES</span>

                <h3>Maestrías</h3>

              </div>



              {maestriasActuales.length > 0 && maestriaSeleccionada ? (

                <div className="masteries-block">

                  <div className="masteries-tabs">

                    {maestriasActuales.map((m, idx) => (

                      <button

                        key={m.arma}

                        type="button"

                        className={`mastery-tab ${idx === maestriaActiva ? 'is-active' : ''}`}

                        onClick={() => setMaestriaActiva(idx)}

                      >

                        <strong>{m.arma}</strong>

                        <span>{m.rol} · {m.elemento}</span>

                      </button>

                    ))}

                  </div>



                  <div className="skills-list">

                    {maestriaSeleccionada.habilidades.map(skill => (

                      <div

                        key={`${maestriaSeleccionada.arma}-${skill.tipo}-${skill.nombre}`}

                        className="skill-card"

                      >

                        <div className="skill-head">

                          <div>

                            <span className="skill-type">{skill.tipo}</span>

                            <h4>{skill.nombre}</h4>

                          </div>

                          {skill.meta && <span className="skill-meta">{skill.meta}</span>}

                        </div>

                        <p>{skill.descripcion}</p>

                      </div>

                    ))}

                  </div>

                </div>

              ) : (

                <p className="empty-masteries">

                  Maestrías pendientes de registrar para este personaje.

                </p>

              )}

            </aside>

          </div>

        </section>



        <section className="tier-section" id="tierlist">

          <div className="section-heading">

            <span>✦ CREADOR MAHU</span>

            <h2>Construye tu propia leyenda.</h2>

            <p>Organiza a tus personajes y crea tu clasificación.</p>

          </div>



          <div className="tier-editor">

            <div className="editor-top">

              <div className="editor-title-group">

                <span className="editor-label">TU NOMBRE / TÍTULO DE LA LISTA</span>

                <input

                  className="title-input"

                  value={titulo}

                  onChange={evento => setTitulo(evento.target.value)}

                  maxLength={65}

                  placeholder="Escribe tu nombre o título..."

                />

              </div>

              <div className="editor-buttons">

                <button

                  className="action-button"

                  onClick={volverAtras}

                  disabled={historial.length === 0}

                  title="Deshacer último movimiento (Ctrl + Z)"

                >

                  Atrás

                </button>

                <button className="reset-button" onClick={reiniciar}>

                  Reiniciar lista

                </button>

                <button

                  className="create-image-button"

                  onClick={crearImagen}

                  disabled={creandoImagen}

                >

                  {creandoImagen ? 'Creando...' : 'Crear imagen'}

                </button>

              </div>

            </div>



            <div className="export-area" ref={areaCapturaRef}>

              <div className="export-header">

                <div className="export-title-info">

                  <span className="editor-label">MAHU • SEVEN DEADLY SINS: ORIGIN</span>

                  <h3>{titulo || 'Mi lista de niveles'}</h3>

                </div>

                <img

                  src="/channels4_profile.jpg"

                  alt="Logo MAHU"

                  className="export-logo"

                />

              </div>



              <div className="tier-board">

                {niveles.map(nivel => (

                  <div

                    className="tier-row"

                    key={nivel.id}

                    onDragOver={evento => evento.preventDefault()}

                    onDrop={evento => soltarPersonaje(evento, nivel.id)}

                  >

                    <div

                      className="tier-label"

                      style={{ background: nivel.color }}

                    >

                      {nivel.nombre}

                    </div>

                    <div className="tier-slots">

                      {personajes

                        .filter(p => ubicaciones[p.id] === nivel.id)

                        .map(p => tarjeta(p, true))}

                      <span className="drop-hint">

                        Arrastra los personajes hasta aquí

                      </span>

                    </div>

                  </div>

                ))}

              </div>

            </div>



            <aside className="gallery">

              <div className="gallery-heading">

                <span className="editor-label">COLECCIÓN DE PERSONAJES</span>

                <h3>Personajes disponibles</h3>

                <span className="character-count">

                  {disponibles.length} disponibles de {personajes.length}

                </span>

              </div>

              <input

                className="search-input"

                value={busqueda}

                onChange={evento => setBusqueda(evento.target.value)}

                placeholder="Buscar personaje..."

              />

              <div className="character-gallery">

                {disponibles.map(p => tarjeta(p))}

                {disponibles.length === 0 && (

                  <p className="empty-message">No hay personajes disponibles.</p>

                )}

              </div>

              <p className="gallery-note">

                Arrastra cada personaje al nivel deseado. Haz doble clic en uno

                clasificado para devolverlo.

              </p>

            </aside>

          </div>

        </section>



        <section className="potenciales-section" id="potenciales">

          <div className="section-heading">

            <span>✦ REGISTRO DE LA ORDEN</span>

            <h2>Potenciales de tu cuenta.</h2>

            <p>

              Escribe solo el número (0 a 10)

            </p>

          </div>



          <div className="potenciales-panel">

            <div className="potenciales-toolbar">

              <div className="potenciales-inputs">

                <input

                  className="potenciales-name-input"

                  value={nombreJugador}

                  onChange={e => setNombreJugador(e.target.value)}

                  maxLength={35}

                  placeholder="Tu nombre o nick en la Orden..."

                />

                <input

                  className="search-input potenciales-search"

                  value={busquedaPotencial}

                  onChange={e => setBusquedaPotencial(e.target.value)}

                  placeholder="Buscar personaje..."

                />

              </div>



              <div className="potenciales-actions">

                <button

                  className="reset-button"

                  onClick={vaciarPlantillaPotenciales}

                >

                  Vaciar plantilla

                </button>

                <button

                  className="create-image-button"

                  onClick={crearImagenPotenciales}

                  disabled={creandoImagenPotenciales}

                >

                  {creandoImagenPotenciales ? 'Creando...' : 'Crear imagen'}

                </button>

              </div>

            </div>



            <div className="potenciales-export" ref={areaPotencialesRef}>

              <div className="export-header">

                <div className="export-title-info">

                  <span className="editor-label">

                    MAHU • SEVEN DEADLY SINS: ORIGIN

                  </span>

                  <h3>

                    {nombreJugador.trim()

                      ? `POTENCIALES — ${nombreJugador.trim()}`

                      : 'POTENCIALES DE LA ORDEN'}

                  </h3>

                </div>

                <img

                  src="/channels4_profile.jpg"

                  alt="Logo MAHU"

                  className="export-logo"

                />

              </div>



              <div className="potenciales-grid">

                {personajesPotenciales.map(personaje => {

                  const valor = potenciales[personaje.id] ?? ''

                  const tienePotencial = valor !== ''

                  return (

                    <div

                      key={personaje.id}

                      className={`potencial-card ${

                        tienePotencial ? 'potencial-activo' : ''

                      }`}

                    >

                      <img

                        src={`/personajes/${personaje.imagen}`}

                        alt={personaje.nombre}

                        className="potencial-avatar"

                      />

                      <div className="potencial-meta">

                        <strong>{personaje.nombre}</strong>

                        <label className="potencial-input-box">

                          <span className="potencial-prefix">P</span>

                          <input

                            type="text"

                            inputMode="numeric"

                            maxLength={2}

                            value={valor}

                            onChange={e =>

                              cambiarPotencial(personaje.id, e.target.value)

                            }

                            placeholder="-"

                            aria-label={`Potencial de ${personaje.nombre}`}

                          />

                        </label>

                      </div>

                    </div>

                  )

                })}

              </div>

            </div>

          </div>

        </section>



        <section className="coming-soon">

          <span>✦ LA EXPERIENCIA MAHU</span>

          <h2>

            Tu clasificación.

            <br />

            <span>Tus reglas.</span>

          </h2>

          <p>Una nueva forma de compartir tu pasión por el anime.</p>

        </section>

      </main>



      <footer>

        <a className="logo" href="#inicio">

          MAHU<span>.</span>

        </a>

        <p>Creado con pasión para la comunidad.</p>

        <span>© 2026 MAHU</span>

      </footer>

    </div>

  )

}



export default App
