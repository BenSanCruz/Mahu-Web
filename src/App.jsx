import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import './App.css'

const YOUTUBE_URL = 'https://www.youtube.com/@MAHU-7DS'

const personajes = [
  {
    id: 'ban',
    nombre: 'Ban',
    imagen: 'Ban.webp',
    rol: 'Atacante / Guardián / Ruptor',
    elemento: 'Físico / Fuego / Oscuridad',
    arma: 'Nunchakus / Espadas dobles / Lanza',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Immortal', descripcion: 'Resucita automáticamente al recibir daño fatal en combate y restablece una parte de sus PS.' },
    historia: 'El Zorro de la Avaricia de The Seven Deadly Sins, un bandido inmortal que bebe de la fuente de la juventud y protege a Elaine por encima de todo.',
    maestrias: [],
  },
  {
    id: 'diane',
    nombre: 'Diane',
    imagen: 'Diane.webp',
    rol: 'Guardián / Ruptor / Soporte',
    elemento: 'Tierra',
    arma: 'Hacha / Guanteletes / Espada y escudo',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Earth Resonance', descripcion: 'Aumenta la eficiencia de extracción y resonancia de recursos minerales en el mundo abierto.' },
    historia: 'La Serpiente de la Envidia de The Seven Deadly Sins, una giganta de corazón noble con un vínculo profundo con la tierra y con King.',
    maestrias: [],
  },
  {
    id: 'drake',
    nombre: 'Drake',
    imagen: 'Drake.webp',
    rol: 'Atacante / Ruptor',
    elemento: 'Fuego / Trueno',
    arma: 'Espadón / Lanza / Espadas dobles',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Draconic Instinct', descripcion: 'Mejora la detección de amenazas y el rendimiento en combates prolongados.' },
    historia: 'Guerrero de la tribu Draco y hermano de Mannie, decidido a mantener en pie el legado de su pueblo.',
    maestrias: [],
  },
  {
    id: 'elaine',
    nombre: 'Elaine',
    imagen: 'Elaine.webp',
    rol: 'Soporte / Guardián',
    elemento: 'Luz / Viento / Tierra',
    arma: 'Varita / Bastón / Grimorio',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: {
      nombre: 'Fountain Guardian',
      descripcion: 'Restaura vitalidad y protege a los aliados cercanos durante la exploración.',
    },
    historia: 'Santa del Bosque del Rey Hada y hermana de King, unida a Ban por una promesa que trasciende el tiempo.',
    maestrias: [
      {
        arma: 'Maestría de Varita (Wand Mastery)',
        rol: 'Soporte',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Breeze Whisper', meta: '4 golpes · Daño 72% · Medidor +40 · Magia +10', descripcion: 'Ataque básico con varita de atributo Viento.' },
          { tipo: 'Habilidad normal', nombre: 'Sylph Gale', meta: 'CD 16 s · 1 golpe · Daño 115% · Coste 120 T·80 M', descripcion: 'Impulsa a los aliados y aplica presión de Viento.' },
          { tipo: 'Ataque especial', nombre: 'Light Wave', meta: 'CD 13.3 s · 1 golpe · Coste 95 T·37 M', descripcion: 'Aumenta la Eficiencia de Estallido Elemental de todos los aliados en rango en un 30% durante 10 s.' },
          { tipo: 'Definitiva', nombre: "Forest's Blessing", meta: 'CD 10 s · 2 golpes · Cargas 3', descripcion: 'Reduce el daño recibido por aliados cercanos en un 15% y la Resistencia a Estallido Elemental de los enemigos en un 25% durante 20 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Holy Shine', meta: '1 golpe · Daño 88% · Coste 175 M', descripcion: 'Ataque de relevo con bastón sagrado.' },
          { tipo: 'Pasiva', nombre: "Saintess's Aid", meta: '1 golpe · Daño 20%', descripcion: 'Aumenta la Eficiencia de Estallido Elemental del héroe en un 20%. Restaura 2 puntos de Magia al activar un Estallido (CD: 20 s).' },
        ],
      },
      {
        arma: 'Maestría de Grimorio (Grimoire Mastery)',
        rol: 'Guardián',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Windflower', meta: '4 golpes · Daño 89% · Medidor +37 · Magia +16', descripcion: 'Ataque básico con grimorio de atributo Tierra.' },
          { tipo: 'Habilidad normal', nombre: "Guardian's Blossom", meta: 'CD 35 s · 1 golpe · Daño 126% · Coste 565 T·666 M', descripcion: 'Inflige daño igual al 126% del Ataque. Otorga a los aliados Barreras iguales al 135% de la Defensa durante 20 s y reduce el daño recibido en un 10% mientras estén activas.' },
          { tipo: 'Ataque especial', nombre: "Saintess's Domain", meta: 'CD 12.7 s · 1 golpe · Daño 79% · Coste 230 T·133 M', descripcion: 'Inflige daño igual al 79% del Ataque y aplica Marca de Santa por 20 s (aliados: +50 Medidor de Relevo/s; enemigos: -20% Resistencia a Estallido de Tierra).' },
          { tipo: 'Definitiva', nombre: 'Dust Seal', meta: 'CD 10 s · 1 golpe · Daño 206% · Cargas 3', descripcion: 'Inflige daño igual al 206% del Ataque y aplica Petrificar durante 6 s (+50% daño Físico/Tierra recibido; -75% otros elementos).' },
          { tipo: 'Habilidad de relevo', nombre: 'Forest Savior', meta: '1 golpe · Daño 66% · Coste 650 M', descripcion: 'Inflige daño igual al 66% del Ataque; aumenta el Medidor de Estallido al asestar un golpe crítico.' },
          { tipo: 'Pasiva', nombre: "Saintess's Protection", meta: '1 golpe · Daño 30%', descripcion: 'Aumenta el daño de Tierra en un 30% y el daño de Habilidad de relevo en un 50% mientras un aliado tenga Barrera.' },
        ],
      },
    ],
  },
  {
    id: 'elizabeth',
    nombre: 'Elizabeth',
    imagen: 'Elizabeth.webp',
    rol: 'Guardián / Soporte / Ruptor',
    elemento: 'Sagrado / Viento / Tierra',
    arma: 'Grimorio / Bastón / Varita',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: "Goddess's Blessing", descripcion: 'Fuera de combate recupera 5% de PS del equipo cada 5 s. Si en combate los PS caen al 10% o menos, realiza una recuperación de emergencia del 30% una vez (CD: 240 s).' },
    historia: 'Tercera princesa del Reino de Liones, que partió sola del castillo para salvar a su reino. Impulsada por el deseo de proteger a quienes ama, despierta lentamente la magia divina de las Diosas.',
    maestrias: [
      {
        arma: 'Maestría de Grimorio (Grimoire Mastery)',
        rol: 'Guardián',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Summerlight Droplets', meta: '6 golpes · Daño 89% · Medidor +29 · Magia +15', descripcion: 'Inflige daño igual al 89% de la Defensa. 1.er golpe: 13%, 2.º: 14%, 3.º: 24%, 4.º: 38%.' },
          { tipo: 'Habilidad normal', nombre: 'Cool Bite', meta: 'CD 31 s · 1 golpe · Coste 509 T·600 M', descripcion: 'Cada 1 s durante 20 s cura 0.4% PS máx. + 4.5% DEF a aliados en rango; si tienen 30% PS o menos, cura adicionalmente 10% PS máx. + 80% DEF.' },
          { tipo: 'Ataque especial', nombre: "Princess's Water Cannon", meta: 'CD 22 s · 6 golpes · Daño 82% · Coste 309 T·179 M', descripcion: 'Inflige daño igual al 82% de la Defensa y aplica Salpicadura durante 40 s (-20% DEF).' },
          { tipo: 'Definitiva', nombre: 'Let’s Play Together!', meta: 'CD 10 s · 14 golpes · Coste 1000 T · Cargas 3', descripcion: 'Cada 0.8 s durante 11 s cura 1.5% PS máx. + 22% DEF, otorga inmunidad a Reacciones y reduce el daño recibido en un 30% si los aliados tienen 30% PS o menos.' },
          { tipo: 'Habilidad de relevo', nombre: 'Is This How I Shoot It?', meta: '1 golpe · Daño 71% · Coste 650 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Beach Princess', meta: '1 golpe · Daño 15%', descripcion: 'Reduce el daño de enemigos con Salpicadura en un 15%; el Ataque especial otorga +10% Daño por Debilidad por 20 s; golpes aliados a objetivos con Salpicadura dan +2% DEF por 20 s (máx. 20).' },
        ],
      },
      {
        arma: 'Maestría de Bastón (Staff Mastery)',
        rol: 'Soporte',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Awkward Swing', meta: '4 golpes · Daño 76% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con bastón de Viento.' },
          { tipo: 'Habilidad normal', nombre: 'Holy Wave', meta: 'CD 23 s · 2 golpes · Daño 103% · Coste 570 T·247 M', descripcion: 'Aumenta el ATQ de Viento aliado en un 30% del ATQ del héroe por 40 s (máx. 3000), inflige 103% ATQ y aplica Intemperie por 30 s.' },
          { tipo: 'Ataque especial', nombre: 'Sacred Guidance', meta: 'CD 17 s · 1 golpe · Coste 359 T·76 M', descripcion: 'Reduce el consumo de Magia en un 10% por 15 s al usar Definitivas/Combinados de Viento y aumenta el Daño Crítico de Ataques normales aliados en un 50% por 40 s.' },
          { tipo: 'Definitiva', nombre: 'Heavenly Whirlwind', meta: 'CD 10 s · 2 golpes · Cargas 3', descripcion: 'Cada 1 s por 10 s inflige 20% ATQ y aplica Ruptura por 20 s (+10% ATQ de Viento adicional y -0.8% DEF crítica por golpe, máx. 50).' },
          { tipo: 'Habilidad de relevo', nombre: 'Unyielding Will', meta: '1 golpe · Daño 60% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: "Goddess's Fair Wind", meta: '1 golpe · Daño 0.3%', descripcion: 'Aumenta la Perforación de aliados de Viento en 0.3% del ATQ (máx. 80); contra Intemperie, +60% daño de Ataque normal aliado.' },
        ],
      },
      {
        arma: 'Maestría de Varita (Wand Mastery)',
        rol: 'Ruptor',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Rolling Ham Attack', meta: '6 golpes · Daño 106% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con varita de Tierra.' },
          { tipo: 'Habilidad normal', nombre: 'Hawk Impact', meta: 'CD 17 s · 1 golpe · Daño 157% · Coste 120 T·95 M', descripcion: 'Inflige 157% ATQ y sube el Medidor de Estallido en 3% del ATQ (máx. 500); contra Estallido de Tierra, +50% daño de Tierra del equipo (máx. 50%) por 40 s.' },
          { tipo: 'Ataque especial', nombre: 'Trail of Scraps', meta: 'CD 10 s · 1 golpe · Daño 276% · Cargas 2', descripcion: 'Aumenta la Eficiencia de Estallido de Tierra en un 5% del Daño Crítico y luego inflige daño.' },
          { tipo: 'Definitiva', nombre: 'Super Ham Explosion', meta: 'CD 11 s · 3 golpes · Coste 67 T·26 M', descripcion: 'Cada golpe aumenta el daño en un 40%.' },
          { tipo: 'Habilidad de relevo', nombre: "Saint's Retribution", meta: '1 golpe · Daño 78% · Coste 175 M', descripcion: 'Ataque de relevo con varita.' },
          { tipo: 'Pasiva', nombre: "Saint's Prayer", meta: '1 golpe', descripcion: 'Al activar un Estallido de Tierra, reinicia el CD de Habilidad normal aliado y otorga +20% Prob. Crít. y +10% Perforación a aliados de Tierra por 40 s.' },
        ],
      },
    ],
  },
  {
    id: 'escanor',
    nombre: 'Escanor',
    imagen: 'Escanor.webp',
    rol: 'Atacante / Guardián',
    elemento: 'Fuego / Sagrado',
    arma: 'Hacha / Espadón / Espada y escudo',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Rift in Time', descripcion: 'Al distorsionar el tiempo y el espacio, las estadísticas ya no se ven afectadas por el tiempo.' },
    historia: 'Miembro de The Seven Deadly Sins con la marca del Orgullo. Empuña la magia "Sunshine": frágil de noche, pero extraordinariamente poderoso de día, especialmente al mediodía.',
    maestrias: [
      {
        arma: 'Maestría de Hacha (Axe Mastery)',
        rol: 'Atacante',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Merciless Cleave', meta: '13 golpes · Daño 202% · Medidor +12 · Magia +5', descripcion: 'Ataque básico con hacha de Fuego.' },
          { tipo: 'Habilidad normal', nombre: 'Prideful Line', meta: 'CD 15 s · 2 golpes · Daño 279% · Coste 155 T·135 M', descripcion: 'Inmune a Reacciones; 279% ATQ y +2 acumulaciones de Mancha Solar (máx. 10 -> activa Llamarada -> Sol Ocaso).' },
          { tipo: 'Ataque especial', nombre: 'Condensed Sun', meta: '1 golpe · Daño 220%', descripcion: 'Inmune a Reacciones y -30% daño recibido; 220%/270%/340% ATQ según carga (+30% PS restantes contra Estallido de Fuego).' },
          { tipo: 'Definitiva', nombre: 'Cleansing Fire', meta: 'CD 10 s · 2 golpes · Daño 487% · Cargas 2', descripcion: '487% ATQ (+45% PS restantes vs Estallido de Fuego), consume Magia para +100%-500% daño y deja daño continuo; Combinado otorga +30% PS máx. por 20 s.' },
          { tipo: 'Habilidad de relevo', nombre: "Sun's Arrival", meta: '1 golpe · Daño 138% · Coste 225 M', descripcion: 'Ataque de relevo con hacha.' },
          { tipo: 'Pasiva', nombre: 'Sunspot Explosion', meta: '1 golpe', descripcion: 'Otorga Mancha Solar por 20 s (máx. 10 -> Llamarada 15 s -> Sol Ocaso 10 s).' },
        ],
      },
      {
        arma: 'Maestría de Espadón (Greatsword Mastery)',
        rol: 'Atacante',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Solar Orbit', meta: '6 golpes · Daño 168% · Medidor +14 · Magia +5', descripcion: '168% ATQ; 50% de aplicar Quemadura por 20 s (máx. 5). 1.er: 26%, 2.º: 28%, 3.º: 40%, 4.º: 74%.' },
          { tipo: 'Habilidad normal', nombre: '"Cruel Sun"', meta: 'CD 19 s · 1 golpe · Daño 289% · Coste 184 T·161 M', descripcion: '289% ATQ y reduce el intervalo de activación de Quemadura en un 50% durante 15 s.' },
          { tipo: 'Ataque especial', nombre: 'Solar Impact', meta: 'CD 13.5 s · 2 golpes · Daño 173% · Coste 112 T·48 M', descripcion: '173% ATQ; contra Quemados aplica 1 Debilitar por acumulación de Quemadura por 40 s (máx. 5).' },
          { tipo: 'Definitiva', nombre: 'Rising Sun', meta: 'CD 10 s · 1 golpe · Daño 390% · Cargas 3', descripcion: '390% ATQ; contra Quemados, +3% daño por cada reducción de DEF de Quemadura.' },
          { tipo: 'Habilidad de relevo', nombre: 'Solar Ray', meta: '1 golpe · Daño 143% · Coste 225 M', descripcion: 'Ataque de relevo con espadón.' },
          { tipo: 'Pasiva', nombre: 'Guidance of Light', meta: '1 golpe · Daño 150%', descripcion: '+150% daño en el tiempo aliado; +30% daño por acumulación vs Quemados; -15% daño de enemigos Quemados.' },
        ],
      },
      {
        arma: 'Maestría de Espada y escudo (Sword and Shield Mastery)',
        rol: 'Guardián',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Mark of the Sun', meta: '5 golpes · Daño 86% · Medidor +29 · Magia +15', descripcion: '86% DEF (1.er: 13%, 2.º: 15%, 3.º: 22%, 4.º: 36%); [Sobrecalentamiento] 100% DEF.' },
          { tipo: 'Habilidad normal', nombre: 'Oppressing Flames', meta: 'CD 19 s · 1 golpe · Daño 145% · Coste 394 T·464 M', descripcion: '145% DEF y Provoca 10 s; [Sobrecalentamiento] 170% DEF, consume 3 Precalentar y -30% Resistencia a Fuego por 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Solar Onslaught', meta: 'CD 25.5 s · 3 golpes · Coste 325 T·188 M', descripcion: 'Barreras de Fuego 210% DEF por 20 s + 110% DEF; [Sobrecalentamiento] 125% DEF, consume 2 Precalentar y +25% daño de Fuego aliado por 20 s.' },
          { tipo: 'Definitiva', nombre: 'Celestial Judgment - Overheat', meta: 'CD 10 s · 2 golpes · Daño 210% · Cargas 2', descripcion: 'Sobrecalentamiento 20 s + 210% DEF; [Sobrecalentamiento] 240% DEF, consume 5 Precalentar, +300% DEF extra y retira Sobrecalentamiento.' },
          { tipo: 'Habilidad de relevo', nombre: 'Majestic Strike', meta: '1 golpe · Daño 65% · Coste 650 M', descripcion: 'Ataque de relevo con espada y escudo.' },
          { tipo: 'Pasiva', nombre: "Sun's Protection", meta: '1 golpe', descripcion: '+1 Precalentar/s con barrera activa (máx. 10: +10% DEF; +10% daño de Fuego con Sobrecalentamiento).' },
        ],
      },
    ],
  },
  {
    id: 'estia',
    nombre: 'Estia',
    imagen: 'Estia.webp',
    rol: 'Soporte / Guardián / Atacante',
    elemento: 'Hielo / Sagrado',
    arma: 'Grimorio / Varita / Estoque',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'PENGUIN FORM!', descripcion: 'Estia puede transformarse en un pingüino lento en tierra pero más rápido que nadie en el agua. Inmune a la contaminación submarina.' },
    historia: 'Guardiana del Embalse de Cordin. Puede transformarse en criaturas acuáticas y neutralizar la contaminación del agua. Aunque es excéntrica y tiene pésimo sentido de la orientación, es querida por su alegría.',
    maestrias: [
      {
        arma: 'Maestría de Grimorio (Grimoire Mastery)',
        rol: 'Soporte',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Bubble Beat', meta: '9 golpes · Daño 76% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con grimorio de Hielo.' },
          { tipo: 'Habilidad normal', nombre: 'Bubble Countdown', meta: 'CD 18.1 s · 1 golpe · Coste 462 T·200 M', descripcion: 'Orbe Acuático rastreador por 12 s; al impactar inflige 127% ATQ y -12% DEF crítica por 30 s (máx. 4).' },
          { tipo: 'Ataque especial', nombre: 'Penguin Wave', meta: 'CD 10 s · 2 golpes · Daño 212% · Cargas 2', descripcion: '212% ATQ y +20% daño de Definitiva recibido por 30 s.' },
          { tipo: 'Definitiva', nombre: 'Polar Finale', meta: 'CD 12 s · 5 golpes · Daño 76% · Coste 265 T·56 M', descripcion: '76% ATQ y -30% Resistencia Elemental Total por 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Penguin Cannon', meta: '4 golpes · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Blue Curiosity', meta: '1 golpe', descripcion: 'Al activar un Ataque Combinado, +40% Daño Crítico de Definitiva aliado por 30 s y Escarcha Amarga por 10 s.' },
        ],
      },
      {
        arma: 'Maestría de Varita (Wand Mastery)',
        rol: 'Guardián',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Aqua Parade', meta: '4 golpes · Daño 88% · Medidor +29 · Magia +15', descripcion: 'Ataque básico con varita.' },
          { tipo: 'Habilidad normal', nombre: 'Tidal Grove', meta: 'CD 26 s · 2 golpes · Coste 434 T·511 M', descripcion: 'Cura 1% PS máx. + 15% DEF/s por 20 s; invoca 6 Almejas Protectoras y 6 Estrellas Explosivas.' },
          { tipo: 'Ataque especial', nombre: 'Dolphin Drive', meta: 'CD 10 s · 1 golpe · Daño 10% · Cargas 3', descripcion: 'Inmune a Reacciones, +10% VEL movimiento por 4.5 s y aplica Delfín de Ataque.' },
          { tipo: 'Definitiva', nombre: 'Heavenly Deluge', meta: 'CD 16 s · 7 golpes · Daño 50% · Coste 232 T·134 M', descripcion: 'Cura aliados en rango y otorga barreras.' },
          { tipo: 'Habilidad de relevo', nombre: 'Ocean Ensemble', meta: '5 golpes · Daño 77% · Coste 650 M', descripcion: 'Ataque de relevo con varita.' },
          { tipo: 'Pasiva', nombre: 'Aqua Companions', meta: '1 golpe · Daño 40%', descripcion: '+40% Daño Crítico aliado por 30 s al usar Habilidad normal; -15% daño de enemigos con Delfín de Ataque.' },
        ],
      },
      {
        arma: 'Maestría de Estoque (Rapier Mastery)',
        rol: 'Atacante',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Ripple Pierce', meta: '4 golpes · Daño 162% · Medidor +14 · Magia +5', descripcion: 'Ataque básico con estoque de Hielo.' },
          { tipo: 'Habilidad normal', nombre: 'Frozen Tempest', meta: 'CD 16 s · 2 golpes · Daño 262% · Coste 132 T·116 M', descripcion: '262% ATQ; si se superpone con Vórtice Acuático activa Tempestad Vórtice (322% ATQ) y aplica 3 Sumergir por 30 s (máx. 10).' },
          { tipo: 'Ataque especial', nombre: 'Aqua Vortex', meta: 'CD 11 s · 1 golpe · Coste 78 T·34 M', descripcion: 'Inmune a Reacciones; 8% ATQ cada 0.3 s por 8 s y aplica 1 Sumergir por 30 s.' },
          { tipo: 'Definitiva', nombre: 'Freezing Crescendo', meta: 'CD 10 s · 1 golpe · Daño 463% · Cargas 2', descripcion: 'Reinicia el CD del Ataque especial, inflige 463% ATQ y daño adicional por cada 2 acumulaciones de Sumergir.' },
          { tipo: 'Habilidad de relevo', nombre: 'Blue Spire', meta: '3 golpes · Daño 135% · Coste 225 M', descripcion: 'Ataque de relevo con estoque.' },
          { tipo: 'Pasiva', nombre: 'Silent Torrent', meta: '1 golpe', descripcion: 'Con 3+ héroes de Frío: +10% Rompe Defensa y +5000 ATQ de Frío; bonificaciones por golpear objetivos Sumergidos.' },
        ],
      },
    ],
  },
  {
    id: 'gilthunder',
    nombre: 'Gilthunder',
    imagen: 'Gilthunder.webp',
    rol: 'Ruptor / Guardián / Atacante',
    elemento: 'Trueno',
    arma: 'Espada larga / Espada y escudo / Lanza',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Lightning Javelin', descripcion: 'Llena en gran medida el medidor de Trueno de un objeto según el nivel de carga.' },
    historia: 'Caballero Sagrado de Liones, hijo del antiguo Gran Maestro Zaratras y portador de la magia "Thunderbolt". Junto con Howzer y Griamore forma parte del Trío de Alborotadores.',
    maestrias: [
      {
        arma: 'Maestría de Espada larga (Longsword Mastery)',
        rol: 'Ruptor',
        elemento: 'Trueno',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Thunderstrike', meta: '7 golpes · Daño 108% · Medidor +10 · Magia +3', descripcion: 'Ataque básico con espada larga de Trueno.' },
          { tipo: 'Habilidad normal', nombre: 'Lightning Sword', meta: 'CD 15.6 s · 5 golpes · Daño 176% · Coste 136 T·108 M', descripcion: '176% ATQ; reduce el enfriamiento del Ataque especial en 1 s por cada golpe a un enemigo Electrocutado.' },
          { tipo: 'Ataque especial', nombre: 'Lightning Divide', meta: 'CD 10.4 s · 2 golpes · Daño 109% · Coste 80 T·31 M', descripcion: '109% ATQ; el primer golpe aumenta la duración de Electrocución en 3 s.' },
          { tipo: 'Definitiva', nombre: 'Lightning Flash', meta: 'CD 10 s · 2 golpes · Daño 259% · Cargas 2', descripcion: '259% ATQ y reduce la Resistencia a Estallido de Rayo de los enemigos en rango en un 20% por 5 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Lightning Strike', meta: '1 golpe · Daño 86% · Coste 175 M', descripcion: '86% ATQ y aplica Electrocución por 10 s (a objetivos cercanos al golpear).' },
          { tipo: 'Pasiva', nombre: "Lightning King's Strike", meta: '1 golpe', descripcion: '+20 Medidor de Estallido por golpe a Electrocutados; al activar Estallido de Rayo, -15% Resistencia a Rayo por 20 s.' },
        ],
      },
      {
        arma: 'Maestría de Espada y escudo (Sword and Shield Mastery)',
        rol: 'Guardián',
        elemento: 'Trueno',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Lightning Barrier Strike', meta: '5 golpes · Daño 79% · Medidor +19 · Magia +8', descripcion: 'Ataque básico con espada y escudo de Trueno.' },
          { tipo: 'Habilidad normal', nombre: 'Judgment', meta: 'CD 35 s · 1 golpe · Daño 170% · Coste 565 T·666 M', descripcion: '170% ATQ y Barreras del 10% PS máx. por 20 s; si el enemigo está Inmovilizado, Barreras de Rayo del 15% PS máx. (refleja 15% del daño).' },
          { tipo: 'Ataque especial', nombre: 'Lightning Barrier', meta: '1 golpe · Daño 84%', descripcion: 'Inmune a Reacciones, -40% daño recibido y Provoca hasta 10 s; al recibir 5 golpes inflige 84% ATQ.' },
          { tipo: 'Definitiva', nombre: 'Shackles of the Lightning King', meta: 'CD 10 s · 2 golpes · Daño 214% · Cargas 3', descripcion: '214% ATQ, Inmoviliza por 8 s y atrae al objetivo.' },
          { tipo: 'Habilidad de relevo', nombre: 'Blue Lightning', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con espada y escudo.' },
          { tipo: 'Pasiva', nombre: 'Lightning Incarnate', meta: '1 golpe · Daño 10%', descripcion: '-10% daño recibido con Barrera activa; al retirarse Barrera de Rayo, -15% Resistencia a Rayo por 30 s.' },
        ],
      },
      {
        arma: 'Maestría de Lanza (Lance Mastery)',
        rol: 'Atacante',
        elemento: 'Trueno',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Lightning Thrust', meta: '4 golpes · Daño 138% · Medidor +36 · Magia +12', descripcion: 'Ataque básico con lanza de Trueno.' },
          { tipo: 'Habilidad normal', nombre: 'Charge Electricity', meta: 'CD 13.2 s · 3 golpes · Daño 208% · Coste 142 T·124 M', descripcion: '208% ATQ y aplica Electrocución por 10 s (también a objetivos cercanos al golpear).' },
          { tipo: 'Ataque especial', nombre: 'Lightning Surge', meta: 'CD 7.5 s · 1 golpe · Daño 135% · Coste 76 T·33 M', descripcion: '135% ATQ; aplica Parálisis si está Electrocutado (-15% Resistencia a Rayo).' },
          { tipo: 'Definitiva', nombre: 'Lightning Bolt', meta: 'CD 10 s · 1 golpe · Daño 343% · Cargas 3', descripcion: '343% ATQ; contra Estallido de Rayo reduce el CD del Ataque especial en un 50%.' },
          { tipo: 'Habilidad de relevo', nombre: 'Lightning Lance', meta: '1 golpe · Daño 96% · Coste 225 M', descripcion: 'Ataque de relevo con lanza.' },
          { tipo: 'Pasiva', nombre: 'Burning Lightning', meta: '1 golpe · Daño 25%', descripcion: 'Atacar a un enemigo Paralizado aumenta el daño en un 25%.' },
        ],
      },
    ],
  },
  {
    id: 'gowther',
    nombre: 'Gowther',
    imagen: 'Gowther.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Físico / Trueno',
    arma: 'Grimorio / Bastón / Varita',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Object Detection', descripcion: 'Marca en el mapa del mundo las ubicaciones de objetos especiales.' },
    historia: 'La Cabra de la Lujuria, un muñeco mágico capaz de alterar los recuerdos y la mente en su búsqueda por comprender las emociones.',
    maestrias: [
      {
        arma: 'Maestría de Grimorio (Grimoire Mastery)',
        rol: 'Soporte',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Invasion Edge', meta: '9 golpes · Daño 74% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con grimorio Físico.' },
          { tipo: 'Habilidad normal', nombre: 'Nightmare Link', meta: 'CD 27.7 s · 1 golpe · Daño 117% · Coste 674 T·291 M', descripcion: '117% ATQ y aplica Enlace por 30 s (-10% Prob. Bloqueo; daño adicional del 100% ATQ de Gowther al ser golpeado por aliados).' },
          { tipo: 'Ataque especial', nombre: 'Memory Break', meta: 'CD 11.8 s · 1 golpe · Daño 67% · Coste 261 T·55 M', descripcion: '67% ATQ, atrae al enemigo y reduce su DEF en un 20% por 30 s.' },
          { tipo: 'Definitiva', nombre: 'Blackout Field', meta: 'CD 60 s · 1 golpe · Daño 250% · Cargas 5', descripcion: '250% ATQ y aplica Apagón por 5 s (detiene acciones y +100% daño recibido; CD reaplicación 60 s).' },
          { tipo: 'Habilidad de relevo', nombre: 'Darkness Boom', meta: '1 golpe · Daño 55% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Alter Ego', meta: '1 golpe', descripcion: 'Cada golpe aliado a un enemigo con Enlace aplica Sincronía por 15 s (máx. 25: +1% ATQ).' },
        ],
      },
      {
        arma: 'Maestría de Bastón (Staff Mastery)',
        rol: 'Soporte',
        elemento: 'Trueno',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Mind Impulse', meta: '4 golpes · Daño 71% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con bastón de Trueno.' },
          { tipo: 'Habilidad normal', nombre: 'Circle Impact', meta: 'CD 19.9 s · 1 golpe · Daño 110% · Coste 502 T·217 M', descripcion: '110% ATQ y otorga Carga por 30 s (+35% eficiencia de duración de mejoras y +25% daño de Rayo).' },
          { tipo: 'Ataque especial', nombre: 'Invasion Field', meta: 'CD 16.3 s · 1 golpe · Coste 346 T·73 M', descripcion: '3% ATQ cada 0.2 s por 6 s y -40% Resistencia a Rayo por 30 s.' },
          { tipo: 'Definitiva', nombre: 'Prism Ray', meta: 'CD 10 s · 2 golpes · Daño 205% · Cargas 2', descripcion: '205% ATQ; Combinado basado en su Definitiva da +35% eficiencia de carga mágica a aliados de Rayo por 20 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Pain Slash', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: 'Invasion Sense', meta: '1 golpe · Daño 0.3%', descripcion: '+0.3% Perforación del ATQ (máx. 80) y +30% eficiencia de duración de desventajas tras Combinado.' },
        ],
      },
      {
        arma: 'Maestría de Varita (Wand Mastery)',
        rol: 'Ruptor',
        elemento: 'Trueno',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Brute Strike', meta: '5 golpes · Daño 97% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con varita de Trueno.' },
          { tipo: 'Habilidad normal', nombre: 'Arrow Barrage', meta: 'CD 28.1 s · 1 golpe · Daño 122% · Coste 186 T·148 M', descripcion: '122% ATQ, sube Medidor de Estallido y reduce DEF de Rayo en 6% de DEF por 30 s (máx. 4).' },
          { tipo: 'Ataque especial', nombre: 'Savage Arrow', meta: '1 golpe · Daño 30%', descripcion: 'Inmune a Reacciones y -30% daño; 90%/350% ATQ (+100% Daño Crítico vs Estallido de Rayo; +25% Rompe Defensa con barrera).' },
          { tipo: 'Definitiva', nombre: 'Eclipse Arrow', meta: 'CD 10 s · 1 golpe · Daño 275% · Cargas 2', descripcion: '275% ATQ (+40% ATQ adicional vs Estallido de Rayo, hasta 240%).' },
          { tipo: 'Habilidad de relevo', nombre: 'Brute Drop', meta: '1 golpe · Daño 85% · Coste 175 M', descripcion: 'Ataque de relevo con varita.' },
          { tipo: 'Pasiva', nombre: 'Trick Sense', meta: '1 golpe', descripcion: '+10% ATQ de Rayo por 30 s (máx. 3000) cuando un aliado activa Estallido de Rayo.' },
        ],
      },
    ],
  },
  {
    id: 'griamore',
    nombre: 'Griamore',
    imagen: 'Griamore.webp',
    rol: 'Guardián / Atacante / Soporte',
    elemento: 'Físico',
    arma: 'Espada y escudo / Nunchakus / Guanteletes',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Speed Star', descripcion: 'Se enrolla como una bola para moverse rápido, encadenando acciones como saltar y obteniendo inmunidad a ciertos efectos de estado.' },
    historia: 'Caballero Sagrado de Liones, hijo del antiguo Gran Maestro Dreyfus y portador de la magia "Wall". Dispuesto a todo por la princesa Veronica; forma parte del Trío de Alborotadores.',
    maestrias: [
      {
        arma: 'Maestría de Espada y escudo (Sword and Shield Mastery)',
        rol: 'Guardián',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Shield Strike', meta: '4 golpes · Daño 77% · Medidor +38 · Magia +17', descripcion: 'Ataque básico con espada y escudo.' },
          { tipo: 'Habilidad normal', nombre: 'Drop Attack', meta: 'CD 14 s · 2 golpes · Daño 168% · Coste 285 T·335 M', descripcion: '168% ATQ + 45% DEF adicional.' },
          { tipo: 'Ataque especial', nombre: 'Shield Impact', meta: '1 golpe · Daño 40%', descripcion: 'Inmune a Reacciones, -40% daño y +100 Medidor de Relevo al recibir golpes hasta 10 s (se retira tras 5 golpes).' },
          { tipo: 'Definitiva', nombre: 'Wall Drop Strike', meta: 'CD 10 s · 1 golpe · Daño 221% · Cargas 3', descripcion: '221% ATQ y -5% Resistencia a Ruptura por 40 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Shell Drop', meta: '1 golpe · Daño 85% · Coste 650 M', descripcion: '85% ATQ y Barreras del 150% DEF para aliados por 20 s.' },
          { tipo: 'Pasiva', nombre: 'Wall Master', meta: '1 golpe · Daño 15%', descripcion: 'Aliados con Barrera aumentan su DEF en un 15%.' },
        ],
      },
      {
        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',
        rol: 'Atacante',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Wall Smash', meta: '4 golpes · Daño 148% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con nunchakus.' },
          { tipo: 'Habilidad normal', nombre: 'Wall Push', meta: 'CD 13.5 s · 1 golpe · Daño 284% · Coste 133 T·116 M', descripcion: '284% ATQ; reduce el CD del Ataque especial en un 75% si el héroe tiene Barrera.' },
          { tipo: 'Ataque especial', nombre: 'Wall Sphere', meta: 'CD 15.1 s · 1 golpe · Daño 186% · Coste 122 T·52 M', descripcion: 'Consume Barrera (+15% ATQ por 20 s), inflige 186% ATQ y otorga Barrera del 50% ATQ por 5 s.' },
          { tipo: 'Definitiva', nombre: 'Wall Crash', meta: 'CD 10 s · 1 golpe · Daño 425% · Cargas 3', descripcion: '425% ATQ; consume Barrera (+50% daño de Definitiva) y Aturde 8 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Wall Rising', meta: '1 golpe · Daño 113% · Coste 225 M', descripcion: 'Ataque de relevo con nunchakus.' },
          { tipo: 'Pasiva', nombre: 'Physical Prowess', meta: '1 golpe', descripcion: 'Restaura 250 del Medidor de Relevo cuando el Ataque especial otorga Barrera.' },
        ],
      },
      {
        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',
        rol: 'Soporte',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Gravity Punch', meta: '4 golpes · Daño 61% · Medidor +54 · Magia +12', descripcion: 'Ataque básico con guanteletes.' },
          { tipo: 'Habilidad normal', nombre: 'Shield Rush', meta: 'CD 17 s · 1 golpe · Daño 128% · Coste 532 T·230 M', descripcion: '128% ATQ; restaura 300 del Medidor de Relevo si el objetivo está Aturdido.' },
          { tipo: 'Ataque especial', nombre: 'Power Punch', meta: 'CD 10.5 s · 1 golpe · Daño 83% · Coste 296 T·63 M', descripcion: '83% ATQ y Aturde por 5 s.' },
          { tipo: 'Definitiva', nombre: 'Emission Shield', meta: 'CD 10 s · 1 golpe · Daño 179% · Cargas 3', descripcion: '179% ATQ; +30% daño contra enemigos Aturdidos.' },
          { tipo: 'Habilidad de relevo', nombre: 'Shield Fist', meta: '1 golpe · Daño 59% · Coste 350 M', descripcion: '59% ATQ y otorga Barreras a aliados.' },
          { tipo: 'Pasiva', nombre: 'Muscle Memory', meta: '1 golpe', descripcion: 'Acertar la Habilidad normal en un enemigo Aturdido da +10% ATQ aliado por 40 s.' },
        ],
      },
    ],
  },
  {
    id: 'guila',
    nombre: 'Guila',
    imagen: 'Guila.webp',
    rol: 'Atacante / Guardián / Ruptor',
    elemento: 'Fuego',
    arma: 'Lanza / Espada y escudo / Estoque',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Flame Charge', descripcion: 'Llena en gran medida el medidor de Fuego de un objeto según el nivel de carga.' },
    historia: 'Vice Gran Maestra del Reino de Liones, nombrada a los 22 años por sus habilidades excepcionales. Dispuesta a todo por Zeal, su única familia.',
    maestrias: [
      {
        arma: 'Maestría de Lanza (Lance Mastery)',
        rol: 'Atacante',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Flame Shot', meta: '6 golpes · Daño 159% · Medidor +21 · Magia +7', descripcion: '159% ATQ (1.er: 23%, 2.º: 25%, 3.º: 42%, 4.º: 69%); [Forma Demoníaca] 188% ATQ.' },
          { tipo: 'Habilidad normal', nombre: 'Shot Bombs', meta: 'CD 15 s · 1 golpe · Daño 246% · Coste 155 T·135 M', descripcion: '246% ATQ + 2 Impulso; [Forma Demoníaca] 276% ATQ (+30% vs Estallido de Fuego).' },
          { tipo: 'Ataque especial', nombre: 'Flame Cannon', meta: 'CD 7.5 s · 1 golpe · Daño 183% · Coste 76 T·33 M', descripcion: '183% ATQ + 2 Impulso; [Forma Demoníaca] 215% ATQ (-50% CD Habilidad normal en crítico).' },
          { tipo: 'Definitiva', nombre: 'Demon Form', meta: 'CD 40 s · 1 golpe · Cargas 2', descripcion: 'Entra en Forma Demoníaca por 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Fire Drop', meta: '1 golpe · Daño 104% · Coste 225 M', descripcion: 'Ataque de relevo con lanza.' },
          { tipo: 'Pasiva', nombre: 'Blazing Devil', meta: '1 golpe', descripcion: 'Gana Impulso por 30 s (máx. 10: +3% Prob. Crít. en Forma Demoníaca; al máximo reduce CD de Habilidad normal vs Estallido de Fuego).' },
        ],
      },
      {
        arma: 'Maestría de Espada y escudo (Sword and Shield Mastery)',
        rol: 'Guardián',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Flame Guard Slash', meta: '4 golpes · Daño 89% · Medidor +38 · Magia +17', descripcion: 'Ataque básico con espada y escudo de Fuego.' },
          { tipo: 'Habilidad normal', nombre: 'Ground Ignition', meta: 'CD 32 s · 1 golpe · Daño 164% · Coste 565 T·666 M', descripcion: 'Barreras del 20% PS máx. por 20 s + 164% ATQ.' },
          { tipo: 'Ataque especial', nombre: 'Flame Rampart', meta: '1 golpe · Daño 65%', descripcion: 'Inmune a Reacciones, -65% daño, Provoca, refleja 45% ATQ y al recibir 5 golpes inflige 65% ATQ.' },
          { tipo: 'Definitiva', nombre: 'Radiant Explosion', meta: 'CD 10 s · 1 golpe · Cargas 3', descripcion: 'Por 10 s, +20% daño de Fuego recibido en rango y 8% ATQ cada 0.4 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Shield Drop', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con espada y escudo.' },
          { tipo: 'Pasiva', nombre: 'Burning Protection', meta: '1 golpe · Daño 30%', descripcion: '+30% daño de Fuego aliado mientras la barrera propia esté activa.' },
        ],
      },
      {
        arma: 'Maestría de Estoque (Rapier Mastery)',
        rol: 'Ruptor',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Blazing Stab', meta: '8 golpes · Daño 92% · Medidor +7 · Magia +2', descripcion: '92% ATQ; [Forma Demoníaca] 151% ATQ.' },
          { tipo: 'Habilidad normal', nombre: 'Blazing Burst', meta: 'CD 15 s · 1 golpe · Daño 187% · Coste 133 T·105 M', descripcion: '187% ATQ + Quemadura 20 s (máx. 5); [Forma Demoníaca] 223% ATQ (+150% ATQ al máx. reducción DEF).' },
          { tipo: 'Ataque especial', nombre: 'Blazing Thrust', meta: 'CD 11.9 s · 2 golpes · Daño 122% · Coste 88 T·34 M', descripcion: '122% ATQ (+150 Medidor de Estallido vs Quemados); [Forma Demoníaca] 160% ATQ (+5 s Quemadura con 3+).' },
          { tipo: 'Definitiva', nombre: 'Demon Form', meta: 'CD 40 s · 1 golpe · Cargas 2', descripcion: 'Entra en Forma Demoníaca por 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Blazing Slash', meta: '1 golpe · Daño 87% · Coste 175 M', descripcion: 'Ataque de relevo con estoque.' },
          { tipo: 'Pasiva', nombre: 'Prominence', meta: '1 golpe · Daño 30%', descripcion: '+30 Medidor de Estallido vs Quemados, +2 Quemaduras al activar Estallido de Fuego (máx. 5) y escalado en Forma Demoníaca.' },
        ],
      },
    ],
  },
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
    historia: 'Antigua Caballero Sagrada de Liones y mentora de Lancelot; ahora figura como Caballero Sagrada de Camelot bajo el mando del rey Arturo, en conflicto abierto con Liones.',
    maestrias: [
      {
        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',
        rol: 'Ruptor',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Dual Ice Cut', meta: '5 golpes · Daño 87% · Medidor +21 · Magia +6', descripcion: 'Ataque básico con espadas dobles de Hielo.' },
          { tipo: 'Habilidad normal', nombre: 'Weapon Enchantment', meta: 'CD 30 s · 2 golpes · Daño 161% · Coste 226 T·179 M', descripcion: 'Otorga Sable Helado por 10 s (los Ataques normales teletransportan detrás del enemigo para +15% ATQ adicional y +20 de Medidor de Estallido).' },
          { tipo: 'Ataque especial', nombre: 'Ice Twin Dance', meta: 'CD 13.6 s · 6 golpes · Daño 101% · Coste 97 T·38 M', descripcion: 'El golpe final aumenta adicionalmente el Medidor de Estallido en 300 mientras Sable Helado está activo.' },
          { tipo: 'Definitiva', nombre: 'Ice Needle', meta: 'CD 10 s · 7 golpes · Daño 246% · Cargas 3', descripcion: 'Cada golpe inflige adicionalmente daño igual al 40% del daño realizado mientras Sable Helado está activo.' },
          { tipo: 'Habilidad de relevo', nombre: 'Frozen Slash', meta: '1 golpe · Daño 87% · Coste 175 M', descripcion: 'Inflige daño igual al 87% del Ataque. Aplica Congelar si el objetivo tiene Estallido de Frío activo (duración y daño de explosión pendientes en captura).' },
          { tipo: 'Pasiva', nombre: 'Frozen Edge', meta: '1 golpe', descripcion: 'Activar el Estallido de Frío del héroe reduce la Resistencia al Frío del enemigo en un 25% durante 30 s y restaura 1 punto de Relevo.' },
        ],
      },
      {
        arma: 'Maestría de Lanza (Lance Mastery)',
        rol: 'Guardián',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Ice Stab', meta: '5 golpes · Daño 89% · Medidor +38 · Magia +16', descripcion: 'Ataque básico con lanza de Hielo.' },
          { tipo: 'Habilidad normal', nombre: 'Ice Rock', meta: 'CD 35.4 s · 1 golpe · Daño 148% · Coste 565 T·666 M', descripcion: 'El golpe final otorga a los aliados Barreras del 20% de PS máx. durante 20 s y +20% de daño de Frío por 40 s si ya tienen Barrera.' },
          { tipo: 'Ataque especial', nombre: 'Ice Wave', meta: 'CD 10 s · 1 golpe · Daño 214% · Cargas 3', descripcion: 'Cada golpe otorga 1 acumulación de Aliento Helado mientras el héroe tenga Barrera.' },
          { tipo: 'Definitiva', nombre: 'Ice Field', meta: 'CD 10 s · 1 golpe · Daño 214% · Cargas 3', descripcion: 'Aplica Congelar por 6 s; +10% de daño por cada acumulación de Aliento Helado (al recibir golpe de habilidad, 80% del daño tomado y elimina Congelar).' },
          { tipo: 'Habilidad de relevo', nombre: 'Frozen Slicer', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'El golpe final otorga Barreras del 12% de PS máx. y 2 acumulaciones adicionales de Aliento Helado por 10 s (+3% DEF, +5% DEF Fuego y +5% DEF Tierra).' },
          { tipo: 'Pasiva', nombre: 'Frozen Protection', meta: '1 golpe', descripcion: 'Todos los aliados obtienen Aliento Helado por 20 s con cada golpe si tienen Barrera (máx. 10); +20% de daño de Frío al máximo.' },
        ],
      },
      {
        arma: 'Maestría de Estoque (Rapier Mastery)',
        rol: 'Atacante',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Frost Slash', meta: '7 golpes · Daño 136% · Medidor +21 · Magia +6', descripcion: '19% de probabilidad de reducir la Defensa de Frío (1.er: 21%, 2.º: 35%, 3.º: 61%, 4.º: ?).' },
          { tipo: 'Habilidad normal', nombre: 'Ice Blade Dance', meta: 'CD 22.1 s · 5 golpes · Daño 201% · Coste 206 T·180 M', descripcion: '+20% de daño de Frío por 10 s, luego 201% ATQ; +50% Probabilidad Crítica contra enemigos Enfriados o Congelados.' },
          { tipo: 'Ataque especial', nombre: 'Frostfang Stab', meta: 'CD 17.2 s · 5 golpes · Daño 160% · Coste 135 T·58 M', descripcion: '+50% Probabilidad Crítica contra enemigos Enfriados o Congelados; cada golpe reduce el CD de Habilidad normal en 2 s.' },
          { tipo: 'Definitiva', nombre: 'Glacial Blitz', meta: 'CD 10 s · 5 golpes · Daño 451% · Cargas 3', descripcion: '+50% Probabilidad Crítica contra enemigos Enfriados o Congelados; cada golpe reduce el CD de Ataque especial y Habilidad normal en 2 s.' },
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
    pasivaAventura: { nombre: 'Deft Fingers', descripcion: 'Permite obtener recompensas 3 veces a la vez usando llaves de cubo adicionales si Khala está en el equipo (excluye Corruption Frenzy y Massive Corruption Frenzy).' },
    historia: 'Ladrona de Ravens con la magia Shaper, capaz de copiar objetos temporalmente; jamás copia dinero por su código de honor.',
    maestrias: [
      {
        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',
        rol: 'Ruptor',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Combo Blast', meta: '12 golpes · Daño 107% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con guanteletes de Tierra.' },
          { tipo: 'Habilidad normal', nombre: 'Hook Blast', meta: 'CD 26 s · 6 golpes · Coste 174 T·138 M', descripcion: 'Inmune a Reacciones al lanzar; +50% del Daño Crítico del héroe al daño de Habilidad normal aliado (máx. 60%), 110% ATQ + peonza explosiva (140% ATQ).' },
          { tipo: 'Ataque especial', nombre: 'Impact Mine', meta: 'CD 20 s · 4 golpes · Daño 150% · Coste 113 T·44 M', descripcion: 'El 1.er golpe genera 5 bombas (explotan a los 1.5 s por 30% ATQ y +1.5% ATQ de Medidor de Estallido, máx. 200). 1.er: 66%, 2.º: 84%.' },
          { tipo: 'Definitiva', nombre: 'Blast Top', meta: 'CD 10 s · 1 golpe · Daño 300% · Cargas 2', descripcion: 'Cada golpe sube el Medidor de Estallido (2% ATQ, máx. 300) y aumenta el daño de Habilidad normal de Tierra recibido en un 50% por 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Bomb Drop', meta: '1 golpe · Daño 85% · Coste 175 M', descripcion: 'Ataque de relevo con guanteletes.' },
          { tipo: 'Pasiva', nombre: 'Trickster', meta: '1 golpe', descripcion: 'Aumenta el ATQ de Tierra en un 10% del ATQ del héroe por 30 s cuando un aliado activa un Estallido de Tierra (máx. 3000).' },
        ],
      },
      {
        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',
        rol: 'Ruptor',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Gale Sweep', meta: '16 golpes · Daño 103% · Medidor +6 · Magia +2', descripcion: 'Ataque básico con nunchakus de Viento.' },
          { tipo: 'Habilidad normal', nombre: 'Whirlwind', meta: 'Valores pendientes (?)', descripcion: 'Inmune a Reacciones al lanzar; valores del tooltip mostrados como ? en la captura.' },
          { tipo: 'Ataque especial', nombre: 'Windmill', meta: 'CD 18 s · 1 golpe · Daño 124% · Coste 103 T·40 M', descripcion: 'Cada golpe aplica 1 acumulación de Viento Amargo por 40 s (máx. 50; +10% daño de Estallido de Viento activo por acumulación).' },
          { tipo: 'Definitiva', nombre: 'Gale Snare', meta: 'CD 10 s · 17 golpes · Daño 290% · Cargas 2', descripcion: 'Cada golpe sube el Medidor de Estallido (0.5% ATQ, máx. 100); golpe final +350% ATQ contra Estallido de Viento activo.' },
          { tipo: 'Habilidad de relevo', nombre: 'Swallow Dive', meta: '2 golpes · Daño 87% · Coste 175 M', descripcion: 'Ataque de relevo con nunchakus.' },
          { tipo: 'Pasiva', nombre: 'Wind Acrobat', meta: '1 golpe · Daño 15%', descripcion: '+15% Prob. Crít. aliado contra Viento Amargo; al activar Estallido de Viento, +50% Daño Crítico a aliados de Viento (30 s) y barreras (250% ATQ, 20 s).' },
        ],
      },
      {
        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',
        rol: 'Atacante',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Twin Edge', meta: '19 golpes · Daño 232% · Medidor +4 · Magia +2', descripcion: '10 golpes otorgan Shaper - Espadas dobles (+30% daño de Viento). 1.er: 26%, 2.º: 29%, 3.º: 46%, 4.º: 58%, 5.º: 73%.' },
          { tipo: 'Habilidad normal', nombre: 'Blade Volley', meta: 'CD 19 s · 12 golpes · Daño 164% · Coste 97 T·85 M', descripcion: 'Otorga Shaper - Espadas dobles (+30% daño de Viento); bajo Mirror - Shaper se convierte en Shaper - Blade Volley (Shaper - Espada larga, +60% Daño Crítico, 184% ATQ).' },
          { tipo: 'Ataque especial', nombre: 'Mirror Dive', meta: 'CD 13 s · 3 golpes · Daño 115% · Coste 66 T·28 M', descripcion: 'Otorga Shaper - Espadas dobles (+30% daño de Viento); bajo Mirror - Shaper se convierte en Shaper - Mirror Dive (Shaper - Hacha, +20% Resistencia Crítica, 137% ATQ).' },
          { tipo: 'Definitiva', nombre: 'Mirror Arsenal', meta: 'CD 10 s · 1 golpe · Cargas 1', descripcion: 'Otorga Mirror - Shaper cada 1 s por 10 s (zona 20 s); convierte a Shaper - Mirage Blade (294% ATQ + Mirage, +15% Daño Crítico de Ataque normal; +360% ATQ con los 3 Shaper).' },
          { tipo: 'Habilidad de relevo', nombre: 'Hook Slash', meta: '6 golpes · Daño 131% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },
          { tipo: 'Pasiva', nombre: 'Copycat', meta: '1 golpe · Daño 40%', descripcion: '+40% de Resistencia Crítica a Prob. Crít. (máx. 30%) y +35% de DEF Crítica a Daño Crítico (máx. 70%). Reinicia CDs con los 3 Shaper; cada Shaper - Dual Swords da +10% daño de Ataque normal y +6 Perforación por 20 s (máx. 10).' },
        ],
      },
    ],
  },
  { id: 'king', nombre: 'King', imagen: 'King.webp', rol: 'Soporte / Ruptor / Daño (DPS)', elemento: 'Tierra / Luz / Físico', arma: 'Varita / Bastón / Grimorio', rareza: 'SSR', historia: 'El Oso de la Pereza y Rey de las Hadas, protector del Bosque del Rey Hada junto a su inseparable tesoro sagrado.' },
  { id: 'lancelot', nombre: 'Lancelot', imagen: 'Lancelot.webp', rol: 'Daño (DPS) / Soporte / Ruptor', elemento: 'Físico / Tierra / Luz', arma: 'Espada larga / Guanteletes / Bastón', rareza: 'SSR', historia: 'Hijo de Ban y Elaine, un joven prodigio con un talento de combate extraordinario que viaja por Britannia.' },
  { id: 'mannie', nombre: 'Mannie', imagen: 'Mannie.webp', rol: 'Daño (DPS) / Soporte / Ruptor', elemento: 'Hielo / Luz', arma: 'Espada larga / Bastón / Espadas dobles', rareza: 'SSR', historia: 'Sacerdotisa de la tribu Draco y hermana de Drake; tras su sacrificio, jura proteger y guiar a su pueblo.' },
  { id: 'melascula', nombre: 'Melascula', imagen: 'Melascula.webp', rol: 'Daño (DPS) / Soporte', elemento: 'Fuego / Oscuridad', arma: 'Lanza / Estoque / Espada y escudo', rareza: 'SSR', historia: 'Integrante de los Diez Mandamientos asociada al mandamiento de la Fe, conocida por su magia oscura y su vínculo con las almas.' },
  { id: 'meliodas', nombre: 'Meliodas', imagen: 'Meliodas.webp', rol: 'Daño (DPS) / Ruptor', elemento: 'Oscuridad', arma: 'Espada larga / Hacha / Espadas dobles', rareza: 'SSR', historia: 'Príncipe de los demonios e hijo del Rey Demonio, quien busca liberar de una maldición a su amada Elizabeth.' },
  { id: 'merlin', nombre: 'Merlin', imagen: 'Merlin.webp', rol: 'Daño (DPS) / Ruptor', elemento: 'Hielo / Trueno / Fuego', arma: 'Grimorio / Varita / Bastón', rareza: 'SSR', historia: 'El Jabalí de la Gula, la maga más grande de Britannia, famosa por su dominio arcano y su insaciable sed de conocimiento.' },
  { id: 'seranox', nombre: 'Seranox', imagen: 'Seranox.webp', rol: 'Soporte / Ruptor', elemento: 'Fuego / Hielo', arma: 'Grimorio / Nunchakus / Estoque', rareza: 'SSR', historia: 'Especialista original de Seven Deadly Sins: Origin que potencia equipos de fuego y controla el flujo de los estallidos.' },
  {
    id: 'hendrickson',
    nombre: 'Hendrickson',
    imagen: 'Hendrickson.webp',
    rol: 'Guardián / Atacante',
    elemento: 'Sagrado / Físico / Oscuridad',
    arma: 'Espada larga / Espadas dobles / Lanza',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Phytocommunication', descripcion: 'Marca los puntos de recolección cercanos.' },
    historia: 'Druida que ahora regenta una botica. En el pasado sirvió como Gran Maestro de los Caballeros Sagrados, pero fue manipulado por Fraudrin; tras liberarse, se dedica a expiar sus errores.',
    maestrias: [
      {
        arma: 'Maestría de Espada larga (Longsword Mastery)',
        rol: 'Guardián',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Radiant Slash', meta: '4 golpes · Daño 75% · Medidor +38 · Magia +17', descripcion: 'Ataque básico con espada larga de atributo Sagrado.' },
          { tipo: 'Habilidad normal', nombre: 'Defensive Spell', meta: 'CD 14 s · 1 golpe · Coste 316 T·372 M', descripcion: 'Aumenta la Defensa de todos los héroes aliados en un 20% durante 40 s.' },
          { tipo: 'Ataque especial', nombre: 'Divine Pierce', meta: 'CD 7.5 s · 1 golpe · Daño 99% · Coste 163 T·94 M', descripcion: 'Inflige daño igual al 99% del Ataque. Aumenta la Eficiencia de Curación del héroe en un 10% durante 30 s.' },
          { tipo: 'Definitiva', nombre: 'Magic Unleashed', meta: 'CD 10 s · 1 golpe · Cargas 4', descripcion: 'Restaura los PS de los aliados en rango en un 0.5% de PS máx. + 25% de Ataque cada 1 s durante 10 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Thrusting Slash', meta: '1 golpe · Daño 85% · Coste 650 M', descripcion: 'Ataque de relevo con espada larga.' },
          { tipo: 'Pasiva', nombre: "Grandmaster's Rally", meta: '1 golpe', descripcion: 'Usar la Habilidad de relevo restaura el Medidor Mágico en 500 con 3 o menos puntos de Magia.' },
        ],
      },
      {
        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',
        rol: 'Atacante',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Dual Strike', meta: '8 golpes · Daño 143% · Medidor +21 · Magia +7', descripcion: '15% de probabilidad de reducir el enfriamiento del Ataque especial en 1 s. 1.er: 21%, 2.º: 22%, 3.º: 37%, 4.º: 63%.' },
          { tipo: 'Habilidad normal', nombre: 'Rapid Edge', meta: 'CD 12 s · 1 golpe · Daño 281% · Coste 133 T·116 M', descripcion: 'Inflige daño igual al 281% del Ataque. Los ataques por la espalda aumentan el Daño Crítico en un 30%.' },
          { tipo: 'Ataque especial', nombre: 'Flash Sword', meta: 'CD 11.6 s · 1 golpe · Daño 178% · Coste 101 T·43 M', descripcion: 'Teletransporta detrás del enemigo e inflige 178% ATQ. Atacar a un enemigo con velocidad reducida lo Aturde 5 s y otorga +10% Prob. Crít. por 20 s.' },
          { tipo: 'Definitiva', nombre: "Knight's Sword", meta: 'CD 10 s · 1 golpe · Daño 421% · Cargas 3', descripcion: 'Inflige daño igual al 421% del Ataque. Reduce la velocidad de movimiento en un 30% durante 20 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Double Slash', meta: '2 golpes · Daño 127% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },
          { tipo: 'Pasiva', nombre: 'Morale Boost', meta: '1 golpe · Daño 10%', descripcion: 'Cuando un aliado ataca a un enemigo con velocidad de movimiento reducida, su Probabilidad Crítica aumenta en un 10%.' },
        ],
      },
      {
        arma: 'Maestría de Lanza (Lance Mastery)',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Abyss Lance', meta: '4 golpes · Daño 110% · Medidor +23 · Magia +7', descripcion: 'Ataque básico con lanza de atributo Oscuridad.' },
          { tipo: 'Habilidad normal', nombre: '"Acid Tower"', meta: 'CD 15.7 s · 1 golpe · Daño 273% · Coste 160 T·140 M', descripcion: 'Inflige daño igual al 273% del Ataque. Aumenta el daño en un 30% cuando el héroe tiene Berserk.' },
          { tipo: 'Ataque especial', nombre: 'Abyss Lance Breaker', meta: 'CD 15 s · 1 golpe · Daño 161% · Coste 121 T·52 M', descripcion: '161% ATQ y otorga Berserk por 10 s (+15% Prob. Crít., +30% Daño Crítico, -2% PS máx./s hasta 5% PS).' },
          { tipo: 'Definitiva', nombre: '"Acid Down"', meta: 'CD 10 s · 1 golpe · Daño 387% · Cargas 2', descripcion: '387% ATQ; atacar a enemigos con Estallido de Oscuridad activo aumenta Prob. Crít. en un 25%. El golpe final elimina el Estallido de Oscuridad.' },
          { tipo: 'Habilidad de relevo', nombre: 'Dark Stab', meta: '1 golpe · Daño 130% · Coste 225 M', descripcion: 'Ataque de relevo con lanza.' },
          { tipo: 'Pasiva', nombre: 'Veteran Holy Knight', meta: '1 golpe · Daño 12%', descripcion: 'Inflige adicionalmente daño igual al 12% del Ataque al atacar a un enemigo con Estallido de Oscuridad activo.' },
        ],
      },
    ],
  },
  {
    id: 'howzer',
    nombre: 'Howzer',
    imagen: 'Howzer.webp',
    rol: 'Atacante / Soporte / Guardián',
    elemento: 'Viento',
    arma: 'Lanza / Guanteletes / Nunchakus',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Updraft', descripcion: 'Crea una corriente ascendente potente para generar impulso.' },
    historia: 'Actual Gran Maestro de los Caballeros Sagrados del Reino de Liones. Sus técnicas emplean la magia de Tempestad con un fuerte sentido del deber.',
    maestrias: [
      {
        arma: 'Maestría de Lanza (Lance Mastery)',
        rol: 'Atacante',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Lance Strike', meta: '4 golpes · Daño 158% · Medidor +21 · Magia +7', descripcion: '1.er: 22%, 2.º: 24%, 3.º: 42%, 4.º: 70%.' },
          { tipo: 'Habilidad normal', nombre: 'Pulling Gust', meta: 'CD 15.7 s · 1 golpe · Daño 276% · Coste 160 T·140 M', descripcion: '276% ATQ; aplica Sangrado por 20 s si tiene Ráfaga (10% daño de Viento/s, -20% curación y -6% por crítico, máx. 10).' },
          { tipo: 'Ataque especial', nombre: 'Gale Lance Burst', meta: 'CD 18 s · 1 golpe · Daño 147% · Coste 120 T·51 M', descripcion: '147% ATQ; otorga Ráfaga por 20 s (+15% daño adicional en Habilidad normal o Definitiva).' },
          { tipo: 'Definitiva', nombre: 'Super Cyclone', meta: 'CD 10 s · 2 golpes · Daño 406% · Cargas 3', descripcion: '406% ATQ y atrae al centro; +50% Prob. Crít. contra objetivos Sangrando.' },
          { tipo: 'Habilidad de relevo', nombre: 'Wind Drop', meta: '5 golpes · Daño 135% · Coste 225 M', descripcion: 'Ataque de relevo con lanza de Viento.' },
          { tipo: 'Pasiva', nombre: 'Heart of the Storm', meta: '1 golpe', descripcion: 'Cada ataque contra un enemigo con Estallido de Viento activo aumenta el daño de Viento en un 3% por 20 s (máx. 8).' },
        ],
      },
      {
        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',
        rol: 'Soporte',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Wind Punch', meta: '6 golpes · Daño 75% · Medidor +54 · Magia +12', descripcion: '50% de probabilidad de reiniciar el CD del Ataque especial en el golpe final. 1.er: 11%, 2.º: 12%, 3.º: 19%, 4.º: 33%.' },
          { tipo: 'Habilidad normal', nombre: 'Combo', meta: 'CD 18.7 s · 2 golpes · Daño 107% · Coste 570 T·247 M', descripcion: '107% ATQ; 50% de probabilidad de reiniciar el CD del Ataque especial.' },
          { tipo: 'Ataque especial', nombre: 'Cyclone Impact', meta: 'CD 10.8 s · 2 golpes · Daño 75% · Coste 106 T·25 M', descripcion: 'El 2.º golpe reduce la Resistencia Crítica en un 5% por 40 s si está Sangrando (máx. 3). 1.er: 25%, 2.º: 50%.' },
          { tipo: 'Definitiva', nombre: 'Whirl Shock', meta: 'CD 10 s · 5 golpes · Daño 212% · Cargas 3', descripcion: '+30% Daño Crítico a aliados de Viento, luego 212% ATQ por 40 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Rising Fist', meta: '8 golpes · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con guanteletes.' },
          { tipo: 'Pasiva', nombre: 'Roar of the Storm', meta: '1 golpe · Daño 20%', descripcion: 'Cuando un aliado ataca a un enemigo Sangrando, su daño de Viento aumenta en un 20%.' },
        ],
      },
      {
        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',
        rol: 'Guardián',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Wind Smash', meta: '5 golpes · Daño 87% · Medidor +38 · Magia +17', descripcion: '1.er: 13%, 2.º: 14%, 3.º: 23%, 4.º: 37%.' },
          { tipo: 'Habilidad normal', nombre: 'Storm Breaker', meta: '1 golpe · Daño 4%', descripcion: '4% ATQ a enemigos cercanos mientras se mantiene; otorga Barrera (75% ATQ, 15 s) tras 10 golpes y el golpe final hace 74% ATQ + 200 Medidor de Relevo.' },
          { tipo: 'Ataque especial', nombre: 'Precise Stab', meta: 'CD 12.6 s · 2 golpes · Daño 80% · Coste 229 T·132 M', descripcion: 'Atrae al enemigo hacia el héroe y lo Aturde durante 4 s.' },
          { tipo: 'Definitiva', nombre: 'Gust', meta: 'CD 10 s · 1 golpe · Daño 214% · Cargas 3', descripcion: '214% ATQ; si el héroe tiene Barrera, reduce la Resistencia Crítica enemiga en un 15% por 40 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Chain Uppercut', meta: '2 golpes · Daño 73% · Coste 650 M', descripcion: '73% ATQ; restaura Medidor de Relevo en ? al asestar un golpe crítico.' },
          { tipo: 'Pasiva', nombre: 'Eye of the Storm', meta: '1 golpe', descripcion: 'Cada ataque contra un enemigo con Estallido de Viento activo reduce su Resistencia a Viento en un 15% por 20 s.' },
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
