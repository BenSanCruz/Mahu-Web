import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import './App.css'

const YOUTUBE_URL = 'https://www.youtube.com/@Mahu-'

const personajes = [
  {
    id: 'ban',
    nombre: 'Ban',
    imagen: 'Ban.webp',
    rol: 'Atacante / Ruptor / Guardián',
    elemento: 'Físico / Tierra / Oscuridad',
    arma: 'Espadón / Guanteletes / Nunchakus',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Cazador de Recompensas', descripcion: 'Pasiva de aventura registrada en el compendio de Ban.' },
    historia: 'Miembro de los 7 pecados capitales que porta la marca de la Avaricia. Obtuvo la inmortalidad tras beber de la Fuente de la Juventud en el Bosque del Rey Hada. Pese a su apariencia ruda, es un cocinero excepcional con un toque delicado.',
    maestrias: [
      {
        arma: 'Maestría de Espadón',
        rol: 'Atacante',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo de Tierra', descripcion: 'Maestría de Espadón registrada para Ban.' },
        ],
      },
      {
        arma: 'Maestría de Guanteletes',
        rol: 'Ruptor',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Puño Oscuro', meta: '10 golpes · Daño 129% · Medidor +12 · Magia +4', descripcion: 'Inflige daño igual al 129% del Ataque, con golpes críticos garantizados contra enemigos afectados por Brecha. 1.er golpe: 18%, 2.º: 20%, 3.º: 36%, 4.º: 55%.' },
          { tipo: 'Habilidad normal', nombre: '"Snatch"', meta: 'CD 27.3 s · 2 golpes · Daño 79% · Coste 181 T·144 M', descripcion: 'El primer golpe inflige daño igual al 79% del Ataque y luego reduce la Defensa de Oscuridad en un 20% de la Defensa durante 30 s. Después, el golpe final inflige daño igual al 100% del Ataque y aumenta el Ataque de Oscuridad de todos los aliados en un 30% durante 30 s.' },
          { tipo: 'Ataque especial', nombre: 'Uppercut Abismal', meta: 'CD 10 s · 2 golpes · Daño 269% · Cargas 2', descripcion: 'Inflige daño igual al 269% del Ataque y aplica Brecha durante 6 s. Brecha: reduce toda la Resistencia a Estallido Elemental en 10 y aumenta el daño de Oscuridad recibido en un 150%.' },
          { tipo: 'Definitiva', nombre: 'Estallido Negro', meta: 'CD 19.6 s · 2 golpes · Daño 111% · Coste 111 T·43 M', descripcion: 'Inflige daño igual al 111% del Ataque. Usar un Ataque Combinado basado en la Definitiva del héroe potencia la Habilidad normal un 20% (se consume al usarla una vez): hace 25% de daño y congela la duración del Estallido de Oscuridad activo durante 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Golpe de Emboscada', meta: '2 golpes · Daño 87% · Coste 175 M', descripcion: 'Ataque de relevo con guanteletes de Ban.' },
          { tipo: 'Pasiva', nombre: 'Instinto Ladrón', meta: '1 golpe', descripcion: 'Cada 10 golpes a un enemigo sin Estallido activo aplica "Snatch" durante 30 s y aumenta el Daño Crítico de Ataque normal en un 100% contra objetivos con "Snatch". Si hay Estallido de Oscuridad activo, aumenta el daño por debilidad de Oscuridad en un 10% durante 15 s; al recibir golpes del equipo, sube el Ataque de Oscuridad del equipo durante 10 s en 0.6% del ATQ de Ban por golpe (hasta 20 veces, máx. 3000).' },
        ],
      },
      {
        arma: 'Maestría de Nunchakus',
        rol: 'Atacante',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Cadena Triple', meta: '7 golpes · Daño 160% · Medidor +14 · Magia +5', descripcion: 'Inflige daño igual al 160% del Ataque y reduce el enfriamiento del Ataque especial en 1 s cada vez que golpea a un enemigo afectado por Cadena.' },
          { tipo: 'Habilidad normal', nombre: 'Embestida Espiral', meta: 'CD 18.6 s · 6 golpes · Daño 208% · Coste 151 T·132 M', descripcion: 'Inflige daño igual al 208% del Ataque al enemigo y aumenta todo el Ataque Elemental del héroe en un 30% durante 30 s.' },
          { tipo: 'Ataque especial', nombre: 'Giro Rápido', meta: 'CD 15.6 s · 8 golpes · Daño 404% · Coste 14 T·5 M', descripcion: 'Inmune a Reacciones al lanzar e inflige daño igual al 404% del Ataque. El Daño Crítico aumenta en un 20% por cada acumulación de Cadena.' },
          { tipo: 'Definitiva', nombre: 'Cacería del Zorro', meta: 'CD 10 s · 2 golpes · Daño 182% · Cargas 2', descripcion: 'Inflige daño igual al 182% del Ataque y aumenta el daño infligido en un 12% durante 10 s por acumulación de Cadena.' },
          { tipo: 'Habilidad de relevo', nombre: 'Golpe en Cadena', meta: '5 golpes · Daño 125% · Coste 225 M', descripcion: 'Ataque de relevo con nunchakus de Ban.' },
          { tipo: 'Pasiva', nombre: 'Ritmo Estimulante', meta: '1 golpe · Daño 90%', descripcion: 'Aumenta el Ataque del héroe en un 90% en todos los elementos excepto Físico. Cada 3 golpes inflige Cadena por 20 s (máx. 5).' },
        ],
      },
    ],
  },
  {
    id: 'bug',
    nombre: 'Bug',
    imagen: 'Bug.webp',
    rol: 'Atacante / Soporte',
    elemento: 'Oscuridad',
    arma: 'Hacha / Espadas dobles / Grimorio',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Reducir tamaño', descripcion: 'Se convierte en un pequeño demonio capaz de volar.' },
    historia: 'Aunque es un demonio, admira en secreto a los 7 pecados capitales que derrotaron al Rey Demonio y a los 10 mandamientos. Normalmente adopta la forma de un hombre alto y atlético, pero puede transformarse en un monstruo pequeño cuando la situación lo requiere.',
    maestrias: [
      {
        arma: 'Maestría de Hacha',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Hendedor de Sombras', meta: '4 golpes · Daño 160% · Medidor +21 · Magia +6', descripcion: 'Ataque básico con hacha de atributo Oscuridad.' },
          { tipo: 'Habilidad normal', nombre: 'Golpe Oscuro', meta: 'CD 14 s · 2 golpes · Daño 188% · Coste 147 T·129 M', descripcion: 'Inflige daño igual al 188% del Ataque al enemigo y lo atrae hacia el centro.' },
          { tipo: 'Ataque especial', nombre: 'Aplastador del Abismo', meta: '1 golpe · Daño 166%', descripcion: 'Inflige 166% / 237% del Ataque según carga (100% adicional en sobrecarga).' },
          { tipo: 'Definitiva', nombre: 'Enjambre Mortal', meta: 'CD 10 s · 1 golpe · Cargas 2', descripcion: '+30% daño de Oscuridad por 20 s y luego 380% del Ataque.' },
          { tipo: 'Habilidad de relevo', nombre: 'Tajo de Hacha Oscura', meta: '2 golpes · Daño 129% · Coste 225 M', descripcion: 'Ataque de relevo con hacha.' },
          { tipo: 'Pasiva', nombre: 'Alborotador', meta: '1 golpe · Daño 45%', descripcion: '+45% Daño Crítico contra Estallido de Oscuridad activo.' },
        ],
      },
      {
        arma: 'Maestría de Espadas dobles',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo Sombrío Dual', meta: '12 golpes · Daño 162% · Medidor +10 · Magia +3', descripcion: 'Ataque básico rápido con espadas dobles.' },
          { tipo: 'Habilidad normal', nombre: 'Aniquilación', meta: 'CD 20.9 s · 2 golpes · Daño 263% · Coste 197 T·173 M', descripcion: '263% ATQ; ataques por la espalda reinician el CD del Ataque especial.' },
          { tipo: 'Ataque especial', nombre: 'Tajo Abismal Dual', meta: 'CD 14 s · 1 golpe · Coste 115 T·49 M', descripcion: '+10% daño de Oscuridad por 20 s (máx. 3) y teletransporte a la espalda por 165% ATQ.' },
          { tipo: 'Definitiva', nombre: 'El Fin', meta: 'CD 10 s · 5 golpes · Daño 326% · Cargas 3', descripcion: '326% ATQ + 32% extra por golpe con Estallido de Oscuridad; el golpe final lo elimina.' },
          { tipo: 'Habilidad de relevo', nombre: 'Danza de Espadas', meta: '4 golpes · Daño 120% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },
          { tipo: 'Pasiva', nombre: 'Blitz', meta: '1 golpe · Daño 35%', descripcion: 'Ataques por la espalda aumentan el daño en un 35%.' },
        ],
      },
      {
        arma: 'Maestría de Grimorio',
        rol: 'Soporte',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Puño Oscuro', meta: '5 golpes · Daño 74% · Medidor +54 · Magia +11', descripcion: 'Ataque básico a distancia con grimorio.' },
          { tipo: 'Habilidad normal', nombre: 'El Pícaro', meta: 'CD 20 s · 1 golpe · Coste 600 T·260 M', descripcion: 'Señuelo que provoca 5 s y sigilo 10 s; al desaparecer explota y aturde 3 s.' },
          { tipo: 'Ataque especial', nombre: 'Activación de Estallido Oscuro', meta: 'CD 15 s · 1 golpe · Coste 381 T·81 M', descripcion: 'Potencia Ataques normales 10 s (111%); 4 golpes reducen Resistencia a Oscuridad 15% por 40 s.' },
          { tipo: 'Definitiva', nombre: 'Escenario Solitario', meta: 'CD 10 s · 2 golpes · Daño 191% · Cargas 3', descripcion: '191% ATQ en rango por 10 s; aplica Maldición 15 s y +1 s a Estallido de Oscuridad.' },
          { tipo: 'Habilidad de relevo', nombre: 'Llamarada Oscura', meta: '1 golpe · Daño 56% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Mofa', meta: '1 golpe · Daño 20%', descripcion: 'Aliados hacen +20% daño de Oscuridad contra malditos.' },
        ],
      },
    ],
  },
  {
    id: 'clotho',
    nombre: 'Clotho',
    imagen: 'Clotho.webp',
    rol: 'Ruptor / Guardián / Atacante',
    elemento: 'Viento / Hielo',
    arma: 'Estoque / Grimorio / Bastón',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Fractura Espacial', descripcion: 'Invoca un clon en una ubicación designada, tras lo cual puedes teletransportarte a ese lugar durante un tiempo determinado.' },
    historia: 'Una erudita misteriosa de origen desconocido. Aunque a menudo habla y actúa en acertijos, posee un conocimiento muy superior al de los demás. Por razones desconocidas, permanece cerca de Tristan, ofreciéndole consejos crípticos pero perspicaces.',
    maestrias: [
      {
        arma: 'Maestría de Estoque',
        rol: 'Ruptor',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Aluvión de Inscripciones', meta: '6 golpes · Daño 138% · Medidor +10 · Magia +4', descripcion: 'Ataque básico con estoque.' },
          { tipo: 'Habilidad normal', nombre: 'Tajo de Tormenta', meta: 'CD 17.5 s · 1 golpe · Daño 151% · Coste 123 T·97 M', descripcion: '151% ATQ; contra Grieta Dimensional consume acumulación y hace 3 golpes críticos del 50%.' },
          { tipo: 'Ataque especial', nombre: 'Persecución de Inscripción: Cadena Perforante', meta: '1 golpe · Daño 10%', descripcion: 'Inmune a Reacciones; 10% ATQ y sube Medidor de Estallido cada 3 golpes.' },
          { tipo: 'Definitiva', nombre: 'Inscripción Rúnica: Colapso', meta: 'CD 10 s · 10 golpes · Daño 342% · Cargas 2', descripcion: '342% ATQ; crítico asegurado y +20% daño de Viento recibido contra Grieta Dimensional.' },
          { tipo: 'Habilidad de relevo', nombre: 'Ráfaga de Inscripciones', meta: '8 golpes · Daño 89% · Coste 175 M', descripcion: 'Ataque de relevo con estoque.' },
          { tipo: 'Pasiva', nombre: 'Inscripción de Grieta', meta: '1 golpe', descripcion: '5 golpes aplican Grieta Espacial 20 s; Estallido de Viento la vuelve Grieta Dimensional 15 s.' },
        ],
      },
      {
        arma: 'Maestría de Grimorio',
        rol: 'Guardián',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Proyección Rúnica', meta: '6 golpes · Daño 81% · Medidor +29 · Magia +15', descripcion: '81% ATQ y otorga Piedra Rúnica 30 s cada 5 golpes (máx. 3).' },
          { tipo: 'Habilidad normal', nombre: 'Runa de Escarcha: Despliegue', meta: 'CD 18 s · 2 golpes · Daño 76% · Coste 314 T·370 M', descripcion: '76% ATQ; con Despertar Rúnico 45% cada 0.5 s y Congela 6 s tras 5 golpes.' },
          { tipo: 'Habilidad de relevo', nombre: 'Runa de Escarcha: Impacto Demoledor', meta: '6 golpes · Daño 74% · Coste 650 M', descripcion: 'Ataque de relevo con grimorio de escarcha.' },
          { tipo: 'Pasiva', nombre: 'Resonancia de Runa de Escarcha', meta: '1 golpe', descripcion: '+6% daño de Frío aliado y -3% daño recibido por Piedra/Guardián Rúnico.' },
        ],
      },
      {
        arma: 'Maestría de Bastón',
        rol: 'Atacante',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Proyección Dimensional', meta: '10 golpes · Daño 149% · Medidor +14 · Magia +5', descripcion: 'Ataque básico con bastón.' },
          { tipo: 'Habilidad normal', nombre: 'Ola Dimensional', meta: 'CD 21.4 s · 1 golpe · Coste 170 T·149 M', descripcion: 'Zona 7.5 s; si 2 se superponen activa Desgarro Dimensional 10 s.' },
          { tipo: 'Ataque especial', nombre: 'Mejora Dimensional', meta: 'CD 25.8 s · 1 golpe · Coste 167 T·72 M', descripcion: 'Zona 15 s con +20% Prob. Crít. y +40% Daño Crítico.' },
          { tipo: 'Definitiva', nombre: 'Dominación Dimensional', meta: 'CD 10 s · 1 golpe · Cargas 3', descripcion: 'Despertar Dimensional 12 s potenciando Ataques normales.' },
          { tipo: 'Habilidad de relevo', nombre: 'Brecha Dimensional', meta: '1 golpe · Daño 139% · Coste 225 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: 'Resonancia de Runa Dimensional', meta: '1 golpe · Daño 25%', descripcion: '+25% daño de Viento por 20 s al activar zonas (máx. 75%).' },
        ],
      },
    ],
  },
  {
    id: 'daisy',
    nombre: 'Daisy',
    imagen: 'Daysi.webp',
    rol: 'Atacante / Soporte',
    elemento: 'Tierra / Trueno / Viento',
    arma: 'Espada y escudo / Grimorio / Varita',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Toque Artesanal', descripcion: 'Desbloquea planos de fabricación exclusivos en mesas de trabajo y amplía la cola de fabricación consecutiva.' },
    historia: 'Un hada transportada desde un pasado distante. Se dice que creó un artefacto misterioso mientras investigaba con exploradores de diversas razas. Se cruza con Tristan y el grupo en Britannia.',
    maestrias: [
      {
        arma: 'Maestría de Espada y escudo',
        rol: 'Atacante',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Técnica Secreta de Hada: Golpes Salvajes', meta: '4 golpes · Daño 156% · Medidor +22 · Magia +6', descripcion: '156% ATQ; con [Daisy y Domby] 198% y reduce CD del Ataque especial.' },
          { tipo: 'Habilidad normal', nombre: '¡Ayúdame, Domby!', meta: 'CD 15 s · 1 golpe · Daño 253% · Coste 118 T·103 M', descripcion: 'Activa o consume [Daisy y Domby] por 253% ATQ.' },
          { tipo: 'Ataque especial', nombre: '¡Bloquéalo, Domby!', meta: 'CD 12 s · 1 golpe · Daño 90% · Coste 103 T·44 M', descripcion: '-90% daño recibido y Carga de Energía 20 s.' },
          { tipo: 'Definitiva', nombre: '¡Vete!', meta: 'CD 10 s · 1 golpe · Daño 319% · Cargas 2', descripcion: 'Hada de la Tierra 20 s y 5 acumulaciones de Carga de Energía.' },
          { tipo: 'Habilidad de relevo', nombre: 'Aquí Viene Daisy', meta: '1 golpe · Daño 160% · Coste 225 M', descripcion: 'Ataque de relevo con espada y escudo.' },
          { tipo: 'Pasiva', nombre: 'Mi Amigo Domby', meta: '1 golpe · Daño 50%', descripcion: '+50% eficiencia de carga mágica.' },
        ],
      },
      {
        arma: 'Maestría de Grimorio',
        rol: 'Soporte',
        elemento: 'Trueno',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Bomba Frutal', meta: '4 golpes · Daño 75% · Medidor +53 · Magia +10', descripcion: 'Ataque básico con grimorio de trueno.' },
          { tipo: 'Habilidad normal', nombre: 'Invocar Farola Eléctrica', meta: 'CD 12 s · 1 golpe · Coste 417 T·181 M', descripcion: 'Invoca Farola Eléctrica 20 s.' },
          { tipo: 'Ataque especial', nombre: '¡Despertar Eléctrico!', meta: 'CD 8.4 s · 1 golpe · Coste 256 T·54 M', descripcion: '+15% Daño Crítico aliado 40 s.' },
          { tipo: 'Definitiva', nombre: '¡Aluvión Frutal!', meta: 'CD 10 s · 2 golpes · Daño 178% · Cargas 2', descripcion: '178% ATQ y -50% DEF crítica 10 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Aquí Viene Daisy', meta: '1 golpe · Daño 54% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Carga Estática', meta: '1 golpe', descripcion: 'Aplica Electroimán 40 s (-20% Resistencia Crítica).' },
        ],
      },
      {
        arma: 'Maestría de Varita',
        rol: 'Soporte',
        elemento: 'Viento',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Orden del Hada', meta: '5 golpes · Daño 77% · Medidor +55 · Magia +11', descripcion: 'Ataque básico con varita.' },
          { tipo: 'Habilidad normal', nombre: 'Bomba de Semillas', meta: 'CD 18.2 s · 4 golpes · Daño 106% · Coste 559 T·242 M', descripcion: 'Reduce Resistencia Crítica 6% por 40 s (máx. 4).' },
          { tipo: 'Ataque especial', nombre: 'Fruta Destello', meta: '1 golpe', descripcion: '11% ATQ cada 0.8 s y +5% Prob. Crít. aliado.' },
          { tipo: 'Definitiva', nombre: 'Incensario Excéntrico', meta: 'CD 10 s · 1 golpe · Cargas 3', descripcion: '-20% Resistencia a Viento y aplica Semilla de Viento.' },
          { tipo: 'Habilidad de relevo', nombre: 'Aquí Viene Daisy', meta: '1 golpe · Daño 59% · Coste 350 M', descripcion: 'Ataque de relevo con varita.' },
          { tipo: 'Pasiva', nombre: 'Chica Excéntrica', meta: '1 golpe', descripcion: 'Críticos aliados aplican Semilla de Viento 20 s.' },
        ],
      },
    ],
  },
  {
    id: 'derieri',
    nombre: 'Derieri',
    imagen: 'Derieri.webp',
    rol: 'Soporte / Atacante',
    elemento: 'Fuego / Oscuridad',
    arma: 'Espadón / Hacha / Guanteletes',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Estómago de Hierro', descripcion: 'Posee una capacidad digestiva inigualable. Se vuelve inmune al efecto Lleno.' },
    historia: 'Un demonio de The Ten Commandments con el Mandamiento de Pureza y el poder "Combo Star". A menudo habla en frases cortas y entrecortadas.',
    maestrias: [
      {
        arma: 'Maestría de Espadón',
        rol: 'Soporte',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Pelea de Espadas', meta: '9 golpes · Daño 65% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con espadón.' },
          { tipo: 'Habilidad normal', nombre: 'Golpe Desgarrador', meta: 'CD 27 s · 4 golpes · Daño 114% · Coste 658 T·285 M', descripcion: 'Sube ATQ de Fuego aliado y hace 114% ATQ + 13% PS restantes.' },
          { tipo: 'Ataque especial', nombre: 'Corte Cruzado', meta: 'CD 16 s · 4 golpes · Daño 66% · Coste 340 T·72 M', descripcion: '66% ATQ + 7% PS restantes y -20% DEF de Fuego 40 s.' },
          { tipo: 'Definitiva', nombre: 'Terremoto Infernal', meta: 'CD 10 s · 2 golpes · Cargas 2', descripcion: '203% ATQ inicial + daño continuo por 10 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Garra Ascendente', meta: '3 golpes · Daño 56% · Coste 350 M', descripcion: 'Ataque de relevo con espadón.' },
          { tipo: 'Pasiva', nombre: 'Marca Ardiente', meta: '1 golpe · Daño 60%', descripcion: '+60% Daño Crítico de Definitiva y Combinado para Fuego.' },
        ],
      },
      {
        arma: 'Maestría de Hacha',
        rol: 'Soporte',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Asalto Nocturno', meta: '9 golpes · Daño 69% · Medidor +42 · Magia +7', descripcion: 'Ataque básico con hacha.' },
          { tipo: 'Habilidad normal', nombre: 'Cruz Ascendente', meta: 'CD 21 s · 2 golpes · Daño 206% · Coste 526 T·228 M', descripcion: '206% ATQ y aplica Flor Nocturna 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Lanzamiento de Hacha', meta: 'CD 10 s · 1 golpe · Daño 142% · Coste 227 T·48 M', descripcion: '+50% daño de Habilidad normal para Oscuridad 15 s.' },
          { tipo: 'Definitiva', nombre: 'Tajo del Ocaso', meta: 'CD 10 s · 2 golpes · Daño 313% · Cargas 2', descripcion: '+60% Daño Crítico contra Estallido de Oscuridad.' },
          { tipo: 'Habilidad de relevo', nombre: 'Estocada Abismal', meta: '2 golpes · Daño 56% · Coste 350 M', descripcion: 'Ataque de relevo con hacha.' },
          { tipo: 'Pasiva', nombre: 'Carga Oscura', meta: '1 golpe', descripcion: 'Reduce Resistencia a Oscuridad 3% por golpe (máx. 10).' },
        ],
      },
      {
        arma: 'Maestría de Guanteletes',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Embestida de Golpes', meta: '5 golpes · Daño 139% · Medidor +14 · Magia +5', descripcion: 'Ataque básico con guanteletes.' },
          { tipo: 'Habilidad normal', nombre: 'Patada Persecutora', meta: 'CD 25 s · 2 golpes · Daño 501% · Coste 92 T·83 M', descripcion: '501% ATQ y aplica Duelo 15 s.' },
          { tipo: 'Ataque especial', nombre: 'Embestida Salvaje', meta: 'CD 17 s · 4 golpes · Daño 574% · Coste 23 T·7 M', descripcion: 'Inmune a Reacciones; 574% ATQ total.' },
          { tipo: 'Definitiva', nombre: '"Combo Star"', meta: 'CD 10 s · 34 golpes · Daño 1150% · Cargas 2', descripcion: '1150% ATQ y aturde 3 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Impacto en Caída', meta: '1 golpe · Daño 120% · Coste 225 M', descripcion: 'Ataque de relevo con guanteletes.' },
          { tipo: 'Pasiva', nombre: 'Amplificador de Combo', meta: '1 golpe', descripcion: 'Otorga Combo de Golpes 5 s (máx. 50).' },
        ],
      },
    ],
  },
  {
    id: 'diane',
    nombre: 'Diane',
    imagen: 'Diane.webp',
    rol: 'Atacante / Ruptor / Guardián',
    elemento: 'Tierra',
    arma: 'Hacha / Guanteletes / Nunchakus',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Invocar Roca', descripcion: 'Reúne el poder de la tierra para invocar rocas desde el suelo.' },
    historia: 'Miembro de The Seven Deadly Sins con la marca de la Envidia. En el pasado fue falsamente acusada de traición y se ocultó en el Bosque de los Sueños Blancos.',
    maestrias: [
      {
        arma: 'Maestría de Hacha',
        rol: 'Atacante',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Hendedor de Tierra', meta: '4 golpes · Daño 109% · Medidor +23 · Magia +7', descripcion: 'Ataque básico con hacha.' },
          { tipo: 'Habilidad normal', nombre: 'Tajo Cargado', meta: 'CD 20 s · 1 golpe · Daño 205% · Coste 191 T·167 M', descripcion: '205% ATQ; +50% Daño Crítico con Estallido de Tierra.' },
          { tipo: 'Ataque especial', nombre: 'Impacto Sísmico', meta: '1 golpe · Daño 100%', descripcion: '100% / 307% ATQ según carga.' },
          { tipo: 'Definitiva', nombre: 'Ráfaga Rocosa', meta: 'CD 10 s · 2 golpes · Daño 371% · Cargas 3', descripcion: '371% ATQ y aplica Rompedor 10 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Derribo', meta: '2 golpes · Daño 143% · Coste 225 M', descripcion: 'Crítico contra enemigos Petrificados.' },
          { tipo: 'Pasiva', nombre: 'Chica Gigante', meta: '1 golpe · Daño 25%', descripcion: '+25% daño contra Estallido de Tierra.' },
        ],
      },
      {
        arma: 'Maestría de Guanteletes',
        rol: 'Ruptor',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Puño de Tierra', meta: '6 golpes · Daño 103% · Medidor +21 · Magia +6', descripcion: '103% ATQ; con Metal Pesado +20 Medidor por golpe.' },
          { tipo: 'Habilidad normal', nombre: 'Embestida Marcial', meta: 'CD 15 s · 1 golpe · Daño 181% · Coste 133 T·105 M', descripcion: '181% ATQ y +30% DEF 30 s.' },
          { tipo: 'Ataque especial', nombre: 'Patada Combinada', meta: 'CD 5 s · 4 golpes · Daño 145% · Coste 30 T·10 M', descripcion: '145% ATQ; con Metal Pesado +30 Medidor por golpe.' },
          { tipo: 'Definitiva', nombre: 'Caída Metálica', meta: 'CD 10 s · 1 golpe · Daño 278% · Cargas 3', descripcion: 'Metal Pesado 15 s y 278% ATQ.' },
          { tipo: 'Habilidad de relevo', nombre: 'Derrumbe', meta: '1 golpe · Daño 88% · Coste 175 M', descripcion: 'Provoca 3 s.' },
          { tipo: 'Pasiva', nombre: 'Arte Secreto de los Gigantes', meta: '1 golpe · Daño 10%', descripcion: '+10% DEF como daño extra por golpe.' },
        ],
      },
      {
        arma: 'Maestría de Nunchakus',
        rol: 'Guardián',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Golpe de Tierra', meta: '11 golpes · Daño 87% · Medidor +38 · Magia +16', descripcion: 'Ataque básico con nunchakus.' },
          { tipo: 'Habilidad normal', nombre: 'Arenas del Desierto', meta: 'CD 30 s · 1 golpe · Coste 565 T·666 M', descripcion: '-40% velocidad de movimiento y Petrifica 6 s tras 5 golpes.' },
          { tipo: 'Ataque especial', nombre: 'Disparo de Tierra', meta: 'CD 20 s · 1 golpe · Daño 96% · Coste 325 T·188 M', descripcion: '96% ATQ; -30% ATQ enemigo con Corazón de la Tierra.' },
          { tipo: 'Definitiva', nombre: 'Alzamiento Terrestre', meta: 'CD 10 s · 1 golpe · Daño 219% · Cargas 2', descripcion: '219% ATQ y -20% Resistencia a Tierra.' },
          { tipo: 'Habilidad de relevo', nombre: 'Arte Aplastante', meta: '4 golpes · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con nunchakus.' },
          { tipo: 'Pasiva', nombre: 'Aliento de los Gigantes', meta: '1 golpe', descripcion: 'Otorga Corazón de la Tierra 20 s tras 20 golpes.' },
        ],
      },
    ],
  },
  {
    id: 'drake',
    nombre: 'Drake',
    imagen: 'Drake.webp',
    rol: 'Atacante / Soporte / Ruptor',
    elemento: 'Rayo',
    arma: 'Espadón / Bastón / Espada larga',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Detección de Tesoros', descripcion: 'Resalta los cofres del tesoro cercanos detectando la tenue energía que permanece en ellos.' },
    historia: 'Rey de los Dracos devoto de su pueblo, decidido a resucitar al Dragón Anciano y guiar a los Dracos hacia una nueva era.',
    maestrias: [
      {
        arma: 'Maestría de Espadón',
        rol: 'Atacante',
        elemento: 'Rayo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Hoja Relámpago', meta: '7 golpes · Daño 181% · Medidor +18 · Magia +6', descripcion: 'Ataque básico con espadón de rayo.' },
          { tipo: 'Habilidad normal', nombre: 'Corriente Relámpago', meta: 'CD 18 s · 3 golpes · Daño 276% · Coste 176 T·154 M', descripcion: '276% ATQ y obtiene Magia del Rey 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Tajo Perforante', meta: 'CD 7.5 s · 2 golpes · Daño 177% · Coste 76 T·33 M', descripcion: '177% ATQ y reduce CD de Habilidad normal.' },
          { tipo: 'Definitiva', nombre: 'Ira del Dragón de Rayo', meta: 'CD 10 s · 3 golpes · Daño 461% · Cargas 2', descripcion: '461% ATQ con escalado por Magia del Rey.' },
          { tipo: 'Habilidad de relevo', nombre: 'Golpe del Dragón de Rayo', meta: '1 golpe · Daño 129% · Coste 225 M', descripcion: 'Obtiene Rey de los Dracos contra Estallido de Rayo.' },
          { tipo: 'Pasiva', nombre: 'Rey de los Dragones', meta: '1 golpe', descripcion: '+10% reducción de enfriamiento por Habilidad normal (máx. 3).' },
        ],
      },
      {
        arma: 'Maestría de Bastón',
        rol: 'Soporte',
        elemento: 'Rayo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Vara de Rayo', meta: '9 golpes · Daño 84% · Medidor +27 · Magia +6', descripcion: 'Ataque básico con bastón de rayo.' },
          { tipo: 'Habilidad normal', nombre: 'Lanza de Rayo', meta: 'CD 13.2 s · 1 golpe · Daño 114% · Coste 445 T·192 M', descripcion: '114% ATQ y aplica Descarga 10 s.' },
          { tipo: 'Ataque especial', nombre: 'Tempestad de Rayo', meta: 'CD 8.5 s · 4 golpes · Daño 61% · Coste 258 T·55 M', descripcion: '61% ATQ; aplica Corriente Eléctrica y Parálisis.' },
          { tipo: 'Definitiva', nombre: 'Sobrecarga de Rayo', meta: 'CD 10 s · 18 golpes · Daño 191% · Cargas 3', descripcion: '191% ATQ; crítico asegurado si está Paralizado.' },
          { tipo: 'Habilidad de relevo', nombre: 'Golpe de Bastón de Rayo', meta: '3 golpes · Daño 62% · Coste 350 M', descripcion: 'Aplica Descarga 10 s al final.' },
          { tipo: 'Pasiva', nombre: 'Autoridad Real', meta: '1 golpe', descripcion: 'Aplica Corriente Eléctrica 40 s (máx. 5).' },
        ],
      },
      {
        arma: 'Maestría de Espada larga',
        rol: 'Ruptor',
        elemento: 'Rayo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo Relámpago', meta: '4 golpes · Daño 101% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con espada larga de rayo.' },
          { tipo: 'Habilidad normal', nombre: 'Pulso', meta: 'CD 20.9 s · 1 golpe · Coste 169 T·134 M', descripcion: 'Otorga Pulso a aliados 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Tajo de Rayo', meta: 'CD 10.4 s · 5 golpes · Daño 105% · Coste 80 T·31 M', descripcion: '105% ATQ y +20 Medidor de Estallido con Pulso.' },
          { tipo: 'Definitiva', nombre: 'Hoja Fantasma', meta: 'CD 10 s · 1 golpe · Daño 239% · Cargas 3', descripcion: '239% ATQ y -30% Resistencia a Estallido de Rayo 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Tajo de Trueno', meta: '1 golpe · Daño 88% · Coste 175 M', descripcion: 'Ataque de relevo con espada larga.' },
          { tipo: 'Pasiva', nombre: 'El Rey en Armas', meta: '1 golpe · Daño 30%', descripcion: '+30% eficiencia de Estallido de Rayo con Pulso activo.' },
        ],
      },
    ],
  },
  {
    id: 'dredrin',
    nombre: 'Dredrin',
    imagen: 'Dredrin.webp',
    rol: 'Guardián / Soporte',
    elemento: 'Tierra / Físico / Sagrado',
    arma: 'Espada y escudo / Hacha / Estoque',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Jardín de Vitalidad', descripcion: 'Restaura y aumenta temporalmente el Aguante tuyo y de los miembros de tu grupo.' },
    historia: 'Caballero Sagrado aprendiz del Reino de Liones que obtuvo el título con apenas trece años. Es un alma gentil con profundo afecto por las flores.',
    maestrias: [
      {
        arma: 'Maestría de Espada y escudo',
        rol: 'Guardián',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo de Guardia', meta: '7 golpes · Daño 115% · Medidor +33 · Magia +15', descripcion: 'Ataque básico con espada y escudo.' },
          { tipo: 'Habilidad normal', nombre: 'Aplastamiento de Escudo', meta: 'CD 16.2 s · 1 golpe · Daño 70% · Coste 325 T·383 M', descripcion: '70% ATQ + 30% DEF adicional.' },
          { tipo: 'Ataque especial', nombre: 'Campo de Escudo', meta: '1 golpe · Daño 50%', descripcion: 'Barrera 50% DEF e inmunidad a Reacciones.' },
          { tipo: 'Definitiva', nombre: 'Jardín Puro', meta: 'CD 10 s · 1 golpe · Cargas 2', descripcion: '+20% DEF aliada y +100% DEF como PS máx. 20 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Aterrizaje de Espada', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con espada y escudo.' },
          { tipo: 'Pasiva', nombre: 'Determinación Férrea', meta: '1 golpe · Daño 30%', descripcion: 'Barreras 18% PS máx. al caer a 30% PS o menos.' },
        ],
      },
      {
        arma: 'Maestría de Hacha',
        rol: 'Soporte',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo de Cuerpo Entero', meta: '7 golpes · Daño 83% · Medidor +47 · Magia +10', descripcion: 'Ataque básico con hacha.' },
          { tipo: 'Habilidad normal', nombre: 'Grito de Batalla', meta: 'CD 17.3 s · 1 golpe · Daño 121% · Coste 538 T·233 M', descripcion: '121% ATQ y +300 Medidor de Relevo contra CC.' },
          { tipo: 'Ataque especial', nombre: 'Impacto de Poder', meta: '1 golpe · Daño 71%', descripcion: '71% / 119% ATQ; Aturde 5 s a carga máxima.' },
          { tipo: 'Definitiva', nombre: 'Grito de Gigante', meta: 'CD 10 s · 2 golpes · Daño 186% · Cargas 2', descripcion: '186% ATQ; +30% daño contra CC.' },
          { tipo: 'Habilidad de relevo', nombre: 'Uppercut de Hacha', meta: '1 golpe · Daño 63% · Coste 350 M', descripcion: 'Ataque de relevo con hacha.' },
          { tipo: 'Pasiva', nombre: 'Sentido de Batalla', meta: '1 golpe', descripcion: '-10% DEF enemiga 30 s contra CC.' },
        ],
      },
      {
        arma: 'Maestría de Estoque',
        rol: 'Soporte',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Bayoneta Divina', meta: '7 golpes · Daño 61% · Medidor +18 · Magia +4', descripcion: 'Ataque básico con estoque.' },
          { tipo: 'Habilidad normal', nombre: 'Voluntad Divina', meta: 'CD 17.6 s · 1 golpe · Daño 136% · Coste 545 T·236 M', descripcion: '136% ATQ y +50 Medidor Mágico por golpe.' },
        ],
      },
    ],
  },
  { id: 'elaine', nombre: 'Elaine', imagen: 'Elaine.webp', rol: 'Daño (DPS) / Ruptor', elemento: 'Viento / Tierra', arma: 'Varita / Grimorio', rareza: 'SSR', historia: 'Hermana menor del Rey Hada King y guardiana de la Fuente de la Juventud, ligada profundamente a la vida de Ban.' },
  { id: 'elizabeth', nombre: 'Elizabeth', imagen: 'Elizabeth.webp', rol: 'Ruptor / Soporte', elemento: 'Tierra / Luz / Viento', arma: 'Varita / Grimorio / Bastón', rareza: 'SSR', historia: 'Princesa de Liones y reencarnación de una antigua diosa, atrapada en una maldición eterna junto a su amado Meliodas.' },
  { id: 'escanor', nombre: 'Escanor', imagen: 'Escanor.webp', rol: 'Daño (DPS) / Soporte', elemento: 'Fuego', arma: 'Hacha / Escudo', rareza: 'SSR', historia: 'El León del Orgullo, cuyo poder se dispara bajo la luz del sol hasta convertirse en el guerrero más imponente.' },
  { id: 'estia', nombre: 'Estia', imagen: 'Estia.webp', rol: 'Soporte / Ruptor', elemento: 'Luz / Hielo', arma: 'Varita / Grimorio / Estoque', rareza: 'SSR', historia: 'Heroína de Seven Deadly Sins: Origin dedicada a sostener al equipo mediante magia de luz, hielo y ruptura elemental.' },
  { id: 'gowther', nombre: 'Gowther', imagen: 'Gowther.webp', rol: 'Soporte / Ruptor', elemento: 'Físico / Trueno', arma: 'Grimorio / Varita', rareza: 'SSR', historia: 'La Cabra de la Lujuria, un muñeco mágico capaz de alterar los recuerdos y la mente en su búsqueda por comprender las emociones.' },
  { id: 'guila', nombre: 'Guila', imagen: 'Guila.webp', rol: 'Ruptor / Daño (DPS) / Soporte', elemento: 'Fuego', arma: 'Lanza / Estoque / Escudo', rareza: 'SSR', historia: 'Caballero Sacro de Liones especializada en ataques explosivos de fuego, dispuesta a todo por proteger a su hermano menor.' },
  { id: 'jericho', nombre: 'Jericho', imagen: 'Jericho.webp', rol: 'Ruptor / Daño (DPS) / Soporte', elemento: 'Hielo', arma: 'Espadas dobles / Estoque / Lanza', rareza: 'SSR', historia: 'Aprendiz de Caballero Sacro que domina técnicas de hielo y combate veloz para demostrar su valía.' },
  { id: 'khala', nombre: 'Khala', imagen: 'Khala.webp', rol: 'Soporte / Ruptor', elemento: 'Tierra / Viento', arma: 'Guanteletes / Espadas dobles', rareza: 'SSR', historia: 'Personaje de Seven Deadly Sins: Origin enfocado en apoyar al grupo combinando agilidad de viento y fuerza de tierra.' },
  {
    id: 'king',
    nombre: 'King',
    imagen: 'King.webp',
    rol: 'Soporte / Ruptor / Daño (DPS)',
    elemento: 'Tierra / Luz / Físico',
    arma: 'Varita / Bastón / Grimorio',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Vuelo', descripcion: 'Vuela a gran velocidad hacia una ubicación específica.' },
    historia: 'El Oso de la Pereza y Rey de las Hadas, protector del Bosque del Rey Hada junto a su inseparable tesoro sagrado. Tras perder todo lo que le era querido durante los 700 años que pasó lejos del bosque, abandonó el nombre Harlequin y ahora vive como King.',
    maestrias: [
      {
        arma: 'Maestría de Bastón',
        rol: 'Atacante',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Bastón Perforante', meta: '4 golpes · Daño 140% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con bastón sagrado.' },
          { tipo: 'Habilidad normal', nombre: 'Enjambre Sagrado', meta: 'CD 12 s · 2 golpes · Daño 245% · Coste 133 T·116 M', descripcion: 'Cargas de Floración (máx. 15) y Plena Floración 20 s (+25% ATK y +10% Ruptura de DEF).' },
          { tipo: 'Ataque especial', nombre: 'Bastón de Tempestad', meta: 'CD 7.5 s · 1 golpe · Coste 76 T·33 M', descripcion: '+1 carga de Floración 20 s, luego 166% ATK.' },
          { tipo: 'Definitiva', nombre: 'Resplandor Brillante', meta: 'CD 10 s · 2 golpes · Daño 433% · Cargas 3', descripcion: '+2% daño por Floración; con Plena Floración, +50% daño y +50% Prob. Crít.' },
          { tipo: 'Habilidad de relevo', nombre: 'Persecución de Abejas', meta: '5 golpes · Daño 114% · Coste 225 M', descripcion: '+15% Prob. Crít. 20 s.' },
          { tipo: 'Pasiva', nombre: 'Rey Hada', meta: '1 golpe', descripcion: '+1 Floración al crítico o Estallido.' },
        ],
      },
      {
        arma: 'Maestría de Grimorio',
        rol: 'Guardián',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Puño Guardián', meta: '4 golpes · Daño 72% DEF · Medidor +38 · Magia +17', descripcion: 'Aplica Marca del Bosque 40 s (máx. 10).' },
          { tipo: 'Habilidad normal', nombre: 'Protector del Bosque', meta: 'CD 16 s · 1 golpe · Daño 151% · Coste 285 T·335 M', descripcion: '+3 cargas de Marca del Bosque.' },
          { tipo: 'Ataque especial', nombre: 'Escudo Guardián', meta: '1 golpe · Daño 65%', descripcion: 'Inmune a Reacciones, -65% daño recibido y cura al cierre.' },
          { tipo: 'Definitiva', nombre: 'Protección del Bosque', meta: 'CD 10 s · 1 golpe · Cargas 4', descripcion: 'Barrera y curación periódica para aliados.' },
          { tipo: 'Habilidad de relevo', nombre: 'Arco Superior', meta: '1 golpe · Daño 70% · Coste 650 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Protección del Árbol Sagrado', meta: '1 golpe · Daño 30%', descripcion: '-20% daño recibido aliado con PS bajos.' },
        ],
      },
      {
        arma: 'Maestría de Varita',
        rol: 'Soporte',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Disparo de Tierra', meta: '6 golpes · Daño 52% · Medidor +59 · Magia +13', descripcion: 'Ataque básico con varita de tierra.' },
          { tipo: 'Habilidad normal', nombre: 'Poder de Hada', meta: 'CD 20 s · 1 golpe · Daño 130% · Coste 600 T·260 M', descripcion: '+20% daño de Tierra aliado 40 s.' },
          { tipo: 'Ataque especial', nombre: 'Postura Curativa', meta: '1 golpe', descripcion: 'Restaura Magia y sube DEF aliada.' },
          { tipo: 'Definitiva', nombre: 'Tajo Afilado', meta: 'CD 15 s · 1 golpe · Daño 167% · Cargas 1', descripcion: 'Restaura Medidor de Magia.' },
          { tipo: 'Habilidad de relevo', nombre: 'Impacto de Tierra', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Restaura 200 de Medidor de Magia.' },
          { tipo: 'Pasiva', nombre: 'Protección de Hada', meta: '1 golpe', descripcion: '+5% ATK y DEF de aliados de Tierra por Magia.' },
        ],
      },
    ],
  },
  {
    id: 'lancelot',
    nombre: 'Lancelot',
    imagen: 'Lancelot.webp',
    rol: 'Daño (DPS) / Soporte / Ruptor',
    elemento: 'Físico / Tierra / Luz',
    arma: 'Espada larga / Guanteletes / Bastón',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Forma de Zorro', descripcion: 'Se transforma en zorro; probabilidad de Impulso de Suerte del 30% en capturas (+50% Tasa de Captura).' },
    historia: 'Hijo de Ban y Elaine, un joven prodigio con un talento de combate extraordinario que viaja por Britannia. Gracias a su sangre de hada puede leer mentes y cambiar de forma.',
    maestrias: [
      {
        arma: 'Maestría de Bastón',
        rol: 'Atacante',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Lanza Encadenada', meta: '10 golpes · Daño 160% · Medidor +5 · Magia +2', descripcion: 'Ataque básico con bastón.' },
          { tipo: 'Habilidad normal', nombre: 'Lanza Sagrada', meta: 'CD 17.8 s · 1 golpe · Daño 140% · Coste 75 T·67 M', descripcion: 'Convierte la Habilidad normal en Lanza de Estallido (325% ATK).' },
          { tipo: 'Ataque especial', nombre: 'Embestida de Luz', meta: 'CD 10.6 s · 1 golpe · Daño 73% · Coste 20 T·14 M', descripcion: 'Con 2 usos habilita Embestida Divina (251% ATK).' },
          { tipo: 'Definitiva', nombre: 'Camino Brillante', meta: 'CD 10 s · 2 golpes · Daño 353% · Cargas 2', descripcion: 'Reinicia enfriamientos al usar Ataque Combinado base.' },
          { tipo: 'Habilidad de relevo', nombre: 'Caída de Luz', meta: '2 golpes · Daño 138% · Coste 225 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: 'Perspicacia', meta: '1 golpe · Daño 450%', descripcion: 'Habilita Luz Veloz tras ambas Definitivas.' },
        ],
      },
      {
        arma: 'Maestría de Espada larga',
        rol: 'Atacante',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Destello Encadenado', meta: '7 golpes · Daño 165% · Medidor +1 · Magia +1', descripcion: 'Habilita Réplica al encadenar.' },
          { tipo: 'Habilidad normal', nombre: 'Tajo Celestial', meta: 'Sin resolver en captura', descripcion: 'Habilidad normal de espada larga.' },
          { tipo: 'Ataque especial', nombre: 'Postura Iai', meta: 'CD 8 s · 1 golpe · Daño 85% · Coste 28 T·22 M', descripcion: 'Inmune a Reacciones; carga perfecta activa Colmillo Cayente.' },
          { tipo: 'Definitiva', nombre: 'Destello Instantáneo', meta: 'CD 10 s · 5 golpes · Daño 435% · Cargas 2', descripcion: 'Otorga Ojo de la Mente.' },
          { tipo: 'Habilidad de relevo', nombre: 'Hoja de Tormenta', meta: '1 golpe · Daño 133% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },
          { tipo: 'Pasiva', nombre: 'Ojo de la Mente', meta: '1 golpe', descripcion: 'Potencia ataques tras Postura Iai perfecta.' },
        ],
      },
      {
        arma: 'Maestría de Guanteletes',
        rol: 'Soporte',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Disparo Escalonado', meta: '8 golpes · Daño 75% · Medidor +14 · Magia +3', descripcion: 'Ataque básico con guanteletes.' },
          { tipo: 'Habilidad normal', nombre: 'Lluvia de Flechas', meta: '1 golpe', descripcion: '-24% DEF de Tierra 40 s.' },
          { tipo: 'Ataque especial', nombre: 'Disparo Ancla', meta: 'CD 20 s · 1 golpe · Daño 72% · Coste 416 T·88 M', descripcion: 'Aplica Ancla 20 s.' },
          { tipo: 'Definitiva', nombre: 'Gran Grieta', meta: 'CD 10 s · 1 golpe · Daño 250% · Cargas 2', descripcion: 'Crítico asegurado contra objetivos con Ancla.' },
          { tipo: 'Habilidad de relevo', nombre: 'Flecha de Estallido', meta: '1 golpe · Daño 59% · Coste 350 M', descripcion: 'Ataque de relevo con guanteletes.' },
          { tipo: 'Pasiva', nombre: 'Lectura del Corazón', meta: '1 golpe', descripcion: 'Restaura Medidor de Relevo y sube Daño Crít. de Tierra.' },
        ],
      },
    ],
  },
  {
    id: 'mannie',
    nombre: 'Mannie',
    imagen: 'Mannie.webp',
    rol: 'Daño (DPS) / Soporte / Ruptor',
    elemento: 'Hielo / Luz',
    arma: 'Espada larga / Bastón / Espadas dobles',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Resonancia Estelar', descripcion: 'Resalta Fragmentos Estelares cercanos al resonar con ellos.' },
    historia: 'Sacerdotisa de la tribu Draco y hermana de Drake; su porte transmite virtud y tras su sacrificio jura proteger y guiar a su pueblo.',
    maestrias: [
      {
        arma: 'Maestría de Bastón',
        rol: 'Soporte',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Luz de Sacerdotisa', meta: '5 golpes · Daño 83% · Medidor +55 · Magia +12', descripcion: 'Ataque básico con bastón.' },
          { tipo: 'Habilidad normal', nombre: 'Juicio Sagrado', meta: 'CD 21 s · 1 golpe · Daño 168% · Coste 623 T·270 M', descripcion: 'Aplica Castigo 15 s.' },
          { tipo: 'Ataque especial', nombre: 'Bendición de Sacerdotisa', meta: 'CD 15 s · 1 golpe · Coste 390 T·90 M', descripcion: '+30% Daño Crít. y +25% eficiencia de carga de Magia.' },
          { tipo: 'Definitiva', nombre: 'Explosión Destello', meta: 'CD 10 s · 2 golpes · Daño 93% · Cargas 3', descripcion: 'Reinicia enfriamientos de Habilidad normal aliados.' },
          { tipo: 'Habilidad de relevo', nombre: 'Luz Sagrada', meta: '1 golpe · Daño 87% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: 'Sacerdotisa Dragón', meta: '1 golpe · Daño 30%', descripcion: '+30% daño de Definitiva aliada vs Castigo.' },
        ],
      },
      {
        arma: 'Maestría de Espadas dobles',
        rol: 'Soporte',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Hojas Voladoras', meta: '11 golpes · Daño 71% · Medidor +27 · Magia +6', descripcion: 'Aplica Congelación por Mordedura 20 s.' },
          { tipo: 'Habilidad normal', nombre: 'Destrucción de Alma Helada', meta: 'CD 26.9 s · 5 golpes · Daño 113% · Coste 758 T·328 M', descripcion: '+10% daño por carga de Congelación por Mordedura.' },
          { tipo: 'Ataque especial', nombre: 'Embestida de Espiga Helada', meta: 'CD 13.6 s · 2 golpes · Daño 73% · Coste 355 T·75 M', descripcion: '-15% Resistencia al Frío 40 s.' },
          { tipo: 'Definitiva', nombre: 'Campo Nevado del Vacío', meta: 'CD 10 s · 2 golpes · Daño 225% · Cargas 3', descripcion: '+15% ATK de Frío aliado 40 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Nieve Blanca', meta: '1 golpe · Daño 61% · Coste 350 M', descripcion: 'Ataque de relevo con espadas dobles.' },
          { tipo: 'Pasiva', nombre: 'Sacerdotisa de la Escarcha', meta: '1 golpe · Daño 35%', descripcion: '+35% daño de Frío aliado al máximo de cargas.' },
        ],
      },
      {
        arma: 'Maestría de Espada larga',
        rol: 'Atacante',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Danza de Espada', meta: '5 golpes · Daño 126%', descripcion: 'Ataque básico con espada larga.' },
          { tipo: 'Habilidad normal', nombre: 'Liberación de Escarcha', meta: 'CD 31 s · 1 golpe · Daño 120% · Coste 264 T·230 M', descripcion: 'Escarcha 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Torbellino de Hoja Helada', meta: 'CD 10 s · 1 golpe · Daño 33% · Cargas 3', descripcion: '+10 golpes si está Cristalizado.' },
          { tipo: 'Definitiva', nombre: 'Barrera de Sacerdotisa', meta: 'CD 10 s · 1 golpe · Daño 33% · Cargas 3', descripcion: '+40% daño de Frío propio.' },
          { tipo: 'Habilidad de relevo', nombre: 'Hoja Helada', meta: '2 golpes · Daño 104% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },
          { tipo: 'Pasiva', nombre: 'Sacerdotisa de la Espada', meta: '1 golpe · Daño 18%', descripcion: '+18% Prob. Crít. y +45% Daño Crít. vs Estallido Frío.' },
        ],
      },
    ],
  },
  {
    id: 'melascula',
    nombre: 'Melascula',
    imagen: 'Melascula.webp',
    rol: 'Daño (DPS) / Soporte',
    elemento: 'Fuego / Oscuridad',
    arma: 'Lanza / Estoque / Espada y escudo',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Capullo de Vida', descripcion: 'Carga Energía Vital al morir monstruos dañados (máx. 5) y cura 10% PS máx. por carga.' },
    historia: 'Integrante de los Diez Mandamientos asociada al mandamiento de la Fe, conocida por su magia oscura y su vínculo con las almas.',
    maestrias: [
      {
        arma: 'Maestría de Espada y escudo',
        rol: 'Guardián',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Aguja de Víbora', meta: '17 golpes · Daño 68% DEF · Medidor +15 · Magia +8', descripcion: '-5% Resistencia a Oscuridad 40 s (máx. 5).' },
          { tipo: 'Habilidad normal', nombre: 'Cazador Víbora', meta: 'CD 22.5 s · 1 golpe · Coste 381 T·449 M', descripcion: 'Invoca serpiente y aplica Veneno 30 s.' },
          { tipo: 'Ataque especial', nombre: 'Sifón de Almas', meta: 'CD 25 s · 2 golpes · Daño 70% DEF · Coste 348 T·201 M', descripcion: 'Barreras 120% DEF 15 s y cura 230% DEF.' },
          { tipo: 'Definitiva', nombre: 'Veneno Mortal', meta: 'CD 30 s · 1 golpe · Daño 10% DEF hasta 290% · Cargas 3', descripcion: 'Barreras periódicas para aliados.' },
          { tipo: 'Habilidad de relevo', nombre: 'Lluvia de Veneno', meta: '8 golpes · Daño 59% · Coste 650 M', descripcion: 'Ataque de relevo con espada y escudo.' },
          { tipo: 'Pasiva', nombre: 'Abrazo de Víbora', meta: '1 golpe · Daño 8%', descripcion: '+8% DEF en ATK de Oscuridad con barrera.' },
        ],
      },
      {
        arma: 'Maestría de Estoque',
        rol: 'Soporte',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Llamado de la Muerte', meta: '7 golpes · Daño 72% · Medidor +22 · Magia +4', descripcion: 'Otorga Devorador de Almas 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Oleada de Almas', meta: 'CD 10 s · 1 golpe · Daño 321% · Cargas 3', descripcion: 'Aplica Desgarro de Almas 100 s.' },
          { tipo: 'Definitiva', nombre: 'Floración Negra', meta: 'CD 19.3 s · 1 golpe · Daño 74% · Coste 402 T·85 M', descripcion: '+40 Daño Crít. con Devorador de Almas.' },
          { tipo: 'Habilidad de relevo', nombre: 'Mano de Oscuridad', meta: '1 golpe · Daño 63% · Coste 350 M', descripcion: 'Ataque de relevo con estoque.' },
          { tipo: 'Pasiva', nombre: 'Sed de Almas', meta: '1 golpe · Daño 30%', descripcion: '-30% consumo de Magia y +120% daño de Definitiva.' },
        ],
      },
      {
        arma: 'Maestría de Lanza',
        rol: 'Atacante',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Luz del Fuego Kármico', meta: '6 golpes · Daño 159% · Medidor +7 · Magia +3', descripcion: '10 golpes sin Velo Oscuro reinician CD de Habilidad normal.' },
          { tipo: 'Habilidad normal', nombre: 'Alcance Demoníaco', meta: 'CD 20 s · 1 golpe · Daño 249% · Coste 160 T·140 M', descripcion: 'Aplica Velo Oscuro 15 s (máx. 10).' },
          { tipo: 'Ataque especial', nombre: 'Brecha de la Puerta Infernal', meta: 'CD 15 s · 1 golpe · Daño 68%–340% · Coste 55 T·24 M', descripcion: '+500 ATK de Fuego vs Estallido de Fuego.' },
          { tipo: 'Definitiva', nombre: 'Anillo de Reposo', meta: 'CD 10 s · 1 golpe · Daño 45%–540% · Cargas 2', descripcion: 'Muda 10 s y reinicia CD de Ataque especial.' },
          { tipo: 'Habilidad de relevo', nombre: 'Agarre Infernal', meta: '1 golpe · Daño 135% · Coste 225 M', descripcion: 'Ataque de relevo con lanza.' },
          { tipo: 'Pasiva', nombre: 'Marca del Espíritu Vengativo', meta: '1 golpe', descripcion: '+5% Daño Crít. y +4% ATK de Fuego por carga.' },
        ],
      },
    ],
  },
  {
    id: 'meliodas',
    nombre: 'Meliodas',
    imagen: 'Meliodas.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Oscuridad',
    arma: 'Espada larga / Hacha / Espadas dobles',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Astucia del Capitán', descripcion: 'Permite dobles saltos y carreras por paredes.' },
    historia: 'Príncipe de los demonios e hijo del Rey Demonio, dueño de Boar Hat y líder de los 7 pecados capitales, quien busca liberar de una maldición a su amada Elizabeth.',
    maestrias: [
      {
        arma: 'Maestría de Espada larga',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo Oscuro', meta: '8 golpes · Daño 160% · Medidor +11 · Magia +4', descripcion: 'Ataque básico con espada larga.' },
          { tipo: 'Habilidad normal', nombre: 'Ataque Encadenado', meta: 'CD 27 s · 6 golpes · Daño 286% · Coste 197 T·173 M', descripcion: 'Reduce CD vs Estallido de Oscuridad.' },
          { tipo: 'Ataque especial', nombre: 'Embestida Abisal', meta: 'CD 17 s · 2 golpes · Daño 93% · Coste 133 T·57 M', descripcion: 'Otorga Prisa 7 s.' },
          { tipo: 'Definitiva', nombre: 'Cruz Ardiente', meta: 'CD 10 s · 3 golpes · Daño 449% · Cargas 3', descripcion: '+100% daño vs Estallido de Oscuridad.' },
          { tipo: 'Habilidad de relevo', nombre: 'Fuerza Oscura', meta: '1 golpe · Daño 133% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },
          { tipo: 'Pasiva', nombre: 'Maestro de Velocidad', meta: '1 golpe · Daño 200%', descripcion: 'Daño adicional al impactar Habilidad normal.' },
        ],
      },
      {
        arma: 'Maestría de Hacha',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Hacha Oscura', meta: '5 golpes · Daño 164% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con hacha.' },
          { tipo: 'Habilidad normal', nombre: 'Tajo Circular', meta: 'CD 22 s · 2 golpes · Daño 184% · Coste 205 T·180 M', descripcion: 'Se teletransporta detrás de objetivos con Energía Demoníaca.' },
          { tipo: 'Ataque especial', nombre: 'Golpe Poderoso Abisal', meta: '2 golpes · Daño 140% / 302% · Coste 152 T·65 M', descripcion: 'Aplica Energía Demoníaca 10 s.' },
          { tipo: 'Definitiva', nombre: 'Espíritu de Lucha Demoníaco', meta: 'CD 10 s · 1 golpe · Daño 407% · Cargas 3', descripcion: 'Reinicia enfriamientos con 3+ cargas de Liberación Infernal.' },
          { tipo: 'Habilidad de relevo', nombre: 'Arco de Poder', meta: '5 golpes · Daño 134% · Coste 225 M', descripcion: 'Aplica Energía Demoníaca.' },
          { tipo: 'Pasiva', nombre: 'Maestro de Golpes', meta: '1 golpe', descripcion: 'Otorga Liberación Infernal (máx. 3).' },
        ],
      },
      {
        arma: 'Maestría de Espadas dobles',
        rol: 'Atacante',
        elemento: 'Oscuridad',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo Dual Oscuro', meta: '13 golpes · Daño 162% · Medidor +12 · Magia +4', descripcion: 'Reduce CD con Poder Demoníaco activo.' },
          { tipo: 'Habilidad normal', nombre: 'Tajo Ardiente', meta: 'CD 32 s · 6 golpes · Daño 267% · Coste 195 T·171 M', descripcion: 'Daño adicional y cura con Poder Demoníaco.' },
          { tipo: 'Ataque especial', nombre: 'Tajo Rápido Oscuro', meta: 'CD 20 s · 3 golpes · Daño 160% · Coste 94 T·40 M', descripcion: 'Extiende Estallido de Oscuridad.' },
          { tipo: 'Definitiva', nombre: 'Tajo en X - Ráfaga', meta: 'CD 10 s · 10 golpes · Daño 411% · Cargas 3', descripcion: 'Consume Fuego Infernal para escalar daño.' },
          { tipo: 'Habilidad de relevo', nombre: 'Tajo en X', meta: '2 golpes · Daño 132% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },
          { tipo: 'Pasiva', nombre: 'Maestro de Espíritus', meta: '1 golpe', descripcion: 'Otorga Poder Demoníaco 20 s.' },
        ],
      },
    ],
  },
  {
    id: 'merlin',
    nombre: 'Merlin',
    imagen: 'Merlin.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Hielo / Trueno / Fuego',
    arma: 'Grimorio / Varita / Bastón',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Armonía Elemental', descripcion: 'Proyectil controlable con 5 elementos: Fuego, Viento, Rayo, Tierra y Frío.' },
    historia: 'El Jabalí de la Gula, la maga más grande de Britannia, famosa por su dominio arcano y su insaciable sed de conocimiento.',
    maestrias: [
      {
        arma: 'Maestría de Grimorio',
        rol: 'Atacante',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Congelación Espacial', meta: '6 golpes · Daño 150% · Medidor +14 · Magia +5', descripcion: 'Ataque básico con grimorio.' },
          { tipo: 'Habilidad normal', nombre: 'Semilla de Escarcha', meta: 'CD 25 s · 1 golpe · Coste 195 T·171 M', descripcion: 'Zona 5 s y Marcas de Escarcha 10 s.' },
          { tipo: 'Ataque especial', nombre: 'Intelecto Frío', meta: 'CD 8 s · 1 golpe · Daño 50% · Coste 60 T·26 M', descripcion: 'Reemplaza Ataque normal por Perforación Glacial 6 s.' },
          { tipo: 'Definitiva', nombre: 'Descenso de Iceberg', meta: 'CD 10 s · 2 golpes · Daño 394% · Cargas 2', descripcion: '+50% Daño Crít. 15 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Barrido de Escarcha', meta: '1 golpe · Daño 150% · Coste 225 M', descripcion: '+30% daño por Marca de Escarcha.' },
          { tipo: 'Pasiva', nombre: 'Escarcha Infinita', meta: '1 golpe · Daño 40%', descripcion: '+40% ATK de Frío al aplicar Marca.' },
        ],
      },
      {
        arma: 'Maestría de Bastón',
        rol: 'Ruptor',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Cálculo de Ignición', meta: '4 golpes · Daño 96% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con bastón de fuego.' },
          { tipo: 'Habilidad normal', nombre: 'Carmesí Buscador', meta: 'CD 16.5 s · 1 golpe · Coste 117 T·92 M', descripcion: 'Zona rastreadora 12 s.' },
          { tipo: 'Ataque especial', nombre: 'Calor Ilusorio', meta: 'CD 9.4 s · 2 golpes · Coste 59 T·23 M', descripcion: 'Señuelo 5 s que provoca y reduce Resistencia a Estallido de Fuego.' },
          { tipo: 'Definitiva', nombre: 'Colapso Celestial', meta: 'CD 10 s · 2 golpes · Daño 196% · Cargas 3', descripcion: '196% ATK + daño en área 10 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Despliegue Infinito', meta: '7 golpes · Daño 86% · Coste 175 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: 'Ignición Central', meta: '1 golpe', descripcion: 'Potencia habilidades al activar Estallido de Fuego.' },
        ],
      },
      {
        arma: 'Maestría de Varita',
        rol: 'Atacante',
        elemento: 'Rayo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Electrocausar / Electrocauce', meta: '8 golpes · Daño 154% · Medidor +14 · Magia +5', descripcion: 'Reduce CD de Habilidad normal vs Estallido de Rayo.' },
          { tipo: 'Habilidad normal', nombre: 'Juicio del Trueno', meta: 'CD 19.9 s · 1 golpe · Daño 159% · Coste 160 T·140 M', descripcion: '2 usos habilitan Juicio Divino 5 s.' },
          { tipo: 'Ataque especial', nombre: 'Campo Electromagnético', meta: 'CD 16.5 s · 1 golpe · Coste 111 T·48 M', descripcion: 'Inmune a Reacciones; 16% ATK cada 0.5 s.' },
          { tipo: 'Definitiva', nombre: 'Domo de Plasma: Sobrecarga', meta: 'CD 10 s · 2 golpes · Daño 406% · Cargas 2', descripcion: '+20% ATK Elemental en Ataque Combinado base.' },
          { tipo: 'Habilidad de relevo', nombre: 'Rayo Eléctrico', meta: '1 golpe · Daño 124% · Coste 225 M', descripcion: 'Ataque de relevo con varita.' },
          { tipo: 'Pasiva', nombre: 'Cortocircuito', meta: '1 golpe', descripcion: 'Otorga Sobrecarga 25 s.' },
        ],
      },
    ],
  },
  {
    id: 'seranox',
    nombre: 'Seranox',
    imagen: 'Seranox.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Fuego / Hielo',
    arma: 'Grimorio / Nunchakus / Estoque',
    rareza: 'SSR',
    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },
    pasivaAventura: { nombre: 'Aleteo de Sueños', descripcion: 'Reduce un 20% el coste de aguante al planear, volar, nadar o bucear con mascota.' },
    historia: 'Especialista original de Seven Deadly Sins: Origin que potencia equipos de fuego y controla el flujo de los estallidos; apóstol del Abismo que sigue a Sarasik.',
    maestrias: [
      {
        arma: 'Maestría de Grimorio',
        rol: 'Ruptor',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Abanico de Mariposa Llameante', meta: '6 golpes · Daño 103% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con grimorio.' },
          { tipo: 'Habilidad normal', nombre: 'Sombra de Mariposa', meta: 'CD 18 s · 3 golpes · Daño 153% · Coste 490 T·90 M', descripcion: 'Habilidad normal con grimorio.' },
          { tipo: 'Ataque especial', nombre: 'Ráfaga de Mariposa Ígnea', meta: 'CD 9 s · 7 golpes · Coste 210 T·23 M', descripcion: 'Ataque especial con grimorio.' },
          { tipo: 'Definitiva', nombre: 'Sueño de Mariposa', meta: 'CD 9 s · 7 golpes · Coste 210 T·23 M', descripcion: 'Definitiva con grimorio.' },
          { tipo: 'Habilidad de relevo', nombre: 'Embestida de Mariposa', meta: '3 golpes · Daño 82% · Coste 175 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Mariposa de los Sueños', meta: '1 golpe', descripcion: 'Pasiva de maestría.' },
        ],
      },
      {
        arma: 'Maestría de Estoque',
        rol: 'Soporte',
        elemento: 'Hielo',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Estocada Fantasma', meta: '6 golpes · Daño 74% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con estoque.' },
          { tipo: 'Habilidad normal', nombre: 'Maestra Glacial', meta: 'CD 22 s · 7 golpes · Coste 561 T·243 M', descripcion: 'Habilidad normal con estoque.' },
          { tipo: 'Ataque especial', nombre: 'Piruetas de Escarcha', meta: 'CD 10 s · 1 golpe · Daño 259% · Cargas 2', descripcion: 'Ataque especial con estoque.' },
          { tipo: 'Definitiva', nombre: 'Réquiem de Escarcha', meta: 'CD 10 s · 1 golpe · Daño 259% · Cargas 2', descripcion: 'Definitiva con estoque.' },
          { tipo: 'Habilidad de relevo', nombre: 'Aluvión de Escarcha', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con estoque.' },
          { tipo: 'Pasiva', nombre: 'Musa de Escarcha', meta: '1 golpe', descripcion: 'Pasiva de maestría.' },
        ],
      },
      {
        arma: 'Maestría de Nunchakus',
        rol: 'Soporte',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Latigazo Ardiente', meta: '13 golpes · Daño 73% · Medidor +43 · Magia +8', descripcion: 'Ataque básico con nunchakus.' },
          { tipo: 'Habilidad normal', nombre: 'Giro abrasador', meta: 'CD 22 s · 8 golpes · Daño 301% · Coste 135 T·73 M', descripcion: 'Habilidad normal con nunchakus.' },
          { tipo: 'Ataque especial', nombre: 'Espiral Abrasadora', meta: 'CD 10 s · 9 golpes · Daño 197% · Cargas 2', descripcion: 'Ataque especial con nunchakus.' },
          { tipo: 'Definitiva', nombre: 'Final Infernal', meta: 'CD 10 s · 9 golpes · Daño 197% · Cargas 2', descripcion: 'Definitiva con nunchakus.' },
          { tipo: 'Habilidad de relevo', nombre: 'Llamarada de Ascuas', meta: '4 golpes · Daño 64% · Coste 350 M', descripcion: 'Ataque de relevo con nunchakus.' },
          { tipo: 'Pasiva', nombre: 'Tizón', meta: '1 golpe', descripcion: 'Pasiva de maestría.' },
        ],
      },
    ],
  },
  {
    id: 'slater',
    nombre: 'Slater',
    imagen: 'Slater.webp',
    rol: 'Atacante / Soporte / Ruptor',
    elemento: 'Fuego / Físico',
    arma: 'Gran espada / Hacha / Nunchaku',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Borrar Presencia', descripcion: 'Reinicia el aggro de los enemigos normales y evita que vuelvan a detectar mientras se usa Aguante.' },
    historia: 'Antiguo capitán de <Rugidos Amanecer del>, una orden de caballeros que sirvió directamente bajo el rey. Mantiene una lealtad inquebrantable hacia el antiguo rey, Bartra.',
    maestrias: [
      {
        arma: 'Maestría de Gran espada',
        rol: 'Atacante',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Espada Gigante', meta: '7 golpes · Daño 143% · Medidor +20 · Magia +7', descripcion: 'Ataque básico con gran espada.' },
          { tipo: 'Habilidad normal', nombre: 'Caída de Poder', meta: 'CD 12 s · 5 golpes · Daño 278% · Coste 133 T·116 M', descripcion: 'Aumenta en un 20% el daño infligido a enemigos Aturdidos.' },
          { tipo: 'Ataque especial', nombre: 'Golpe Final', meta: 'CD 7.5 s · 3 golpes · Daño 186% · Coste 152 T·66 M', descripcion: 'Ataque especial con gran espada.' },
          { tipo: 'Definitiva', nombre: 'Aplastamiento de Poder', meta: 'CD 10 s · 2 golpes · Daño 416% · Cargas 3', descripcion: 'Si el enemigo tiene Estallido de Fuego activado, queda Aturdido por 5 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Golpe', meta: '1 golpe · Daño 118% · Coste 225 M', descripcion: 'Ataque de relevo con gran espada.' },
          { tipo: 'Pasiva', nombre: 'Llama Ardiente', meta: '1 golpe · Daño 15%', descripcion: 'Aumenta el daño vs Estallido de Fuego y potencia Ataque especial.' },
        ],
      },
      {
        arma: 'Maestría de Hacha',
        rol: 'Soporte',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo de Hacha', meta: '5 golpes · Daño 51% · Medidor +30 · Magia +6', descripcion: 'Ataque básico con hacha.' },
          { tipo: 'Habilidad normal', nombre: 'Carga de Hacha', meta: 'CD 12 s · 2 golpes · Daño 121% · Coste 417 T·181 M', descripcion: 'Otorga Sangrado Mejorado por 20 s.' },
          { tipo: 'Ataque especial', nombre: 'Golpe Cargado', meta: '1 golpe · Daño 64% (64% / 110%)', descripcion: 'Aplica Sangrado por 20 s.' },
          { tipo: 'Definitiva', nombre: 'Arco Sangriento', meta: 'CD 10 s · 5 golpes · Daño 190% · Cargas 3', descripcion: 'Aplica Herida Profunda si el objetivo está Sangrando.' },
          { tipo: 'Habilidad de relevo', nombre: 'Corte de Hacha', meta: '3 golpes · Daño 63% · Coste 350 M', descripcion: 'Ataque de relevo con hacha.' },
          { tipo: 'Pasiva', nombre: 'Mancha de Sangre', meta: '1 golpe · Daño 30%', descripcion: '+30% Daño Crít. aliado vs objetivos Sangrando.' },
        ],
      },
      {
        arma: 'Maestría de Nunchaku',
        rol: 'Ruptor',
        elemento: 'Físico',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Golpe Triple', meta: '4 golpes · Daño 102% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con nunchaku.' },
          { tipo: 'Habilidad normal', nombre: 'Estocada Encadenada', meta: 'CD 16.2 s · 4 golpes · Daño 171% · Coste 140 T·111 M', descripcion: '+30 Medidor de Estallido vs Aturdidos.' },
          { tipo: 'Ataque especial', nombre: 'Puñalada Encadenada', meta: 'CD 10.5 s · 1 golpe · Daño 93% · Coste 81 T·31 M', descripcion: 'Aturde por 5 s.' },
          { tipo: 'Definitiva', nombre: 'Furia de Hierro', meta: 'CD 10 s · 1 golpe · Daño 252% · Cargas 3', descripcion: '+40% daño de Habilidad de relevo aliada 30 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Ola de Cuchillas', meta: '1 golpe · Daño 86% · Coste 175 M', descripcion: '+100 Medidor de Estallido vs Aturdidos.' },
          { tipo: 'Pasiva', nombre: 'Máscara Rugiente', meta: 'Sin coste', descripcion: 'Restaura 2 Puntos de Relevo al activar un Estallido.' },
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
    pasivaAventura: { nombre: 'Lianas del Árbol Sagrado', descripcion: 'Invoca lianas sagradas para moverse rápidamente una distancia determinada.' },
    historia: 'Séptimo hijo de King, el Rey Hada, y Diane, la Reina Gigante. Dejó el Bosque del Rey Hada para viajar al Reino de Liones.',
    maestrias: [
      {
        arma: 'Maestría de Grimorio',
        rol: 'Soporte',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Descarga Ígnea', meta: '10 golpes · Daño 62% · Medidor +57 · Magia +12', descripcion: 'Ataque básico con grimorio.' },
          { tipo: 'Habilidad normal', nombre: 'Eyección de Fuego', meta: 'CD 20.8 s · 10 golpes · Daño 350% · Coste 618 T·268 M', descripcion: 'Reduce -15% Resistencia al Fuego por 40 s.' },
          { tipo: 'Ataque especial', nombre: 'Rayo de León', meta: 'CD 15 s · 1 golpe · Coste 381 T·81 M', descripcion: 'Potencia Ataques normales y aplica Combustión 20 s.' },
          { tipo: 'Definitiva', nombre: 'Aliento de Dragón', meta: 'CD 10 s · 2 golpes · Daño 180% · Cargas 2', descripcion: '+20% daño contra enemigos con Combustión.' },
          { tipo: 'Habilidad de relevo', nombre: 'Golpe de Fuego', meta: '1 golpe · Daño 65% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio.' },
          { tipo: 'Pasiva', nombre: 'Bendición de los Espíritus: Dragón', meta: '1 golpe · Daño 8%', descripcion: '+8% Prob. Crít. aliada vs Resistencia al Fuego reducida.' },
        ],
      },
      {
        arma: 'Maestría de Varita',
        rol: 'Guardián',
        elemento: 'Fuego',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Llama Feérica', meta: '5 golpes · Daño 110% · Medidor +33 · Magia +15', descripcion: 'Ataque básico con varita.' },
          { tipo: 'Habilidad normal', nombre: 'Zorro Curativo', meta: 'CD 28 s · 1 golpe · Coste 565 T·666 M', descripcion: 'Restaura PS y ATK a aliados en rango.' },
          { tipo: 'Ataque especial', nombre: 'Abrazo de Oso', meta: '1 golpe', descripcion: 'Aumenta DEF aliada por 40 s (máx. 3).' },
          { tipo: 'Definitiva', nombre: 'León Ardiente', meta: 'CD 10 s · 1 golpe · Daño 227% · Cargas 2', descripcion: 'Aplica Quemadura por 20 s.' },
          { tipo: 'Habilidad de relevo', nombre: 'Niebla de Fuego', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con varita.' },
          { tipo: 'Pasiva', nombre: 'Bendición de los Espíritus: Zorro', meta: '1 golpe · Daño 30%', descripcion: 'Restaura 15% PS al usar relevo con PS <=30%.' },
        ],
      },
      {
        arma: 'Maestría de Bastón',
        rol: 'Soporte',
        elemento: 'Tierra',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Estrella Fugaz', meta: '6 golpes · Daño 74% · Medidor +54 · Magia +12', descripcion: 'Ataque básico con bastón.' },
          { tipo: 'Habilidad normal', nombre: 'Invocación: Oveja', meta: 'CD 25 s · 1 golpe · Daño 138% · Coste 646 T·279 M', descripcion: 'Crea 5 Lanas y sube Medidor de Estallido.' },
          { tipo: 'Ataque especial', nombre: 'Floración Celestial', meta: 'CD 10.2 s · 1 golpe · Coste 290 T·62 M', descripcion: 'Aumenta daño de Tierra aliado por 40 s.' },
          { tipo: 'Definitiva', nombre: 'Aterrizaje de Oso', meta: 'CD 10 s · 1 golpe · Daño 161% · Cargas 2', descripcion: '80% DEF adicional vs Estallido de Tierra.' },
          { tipo: 'Habilidad de relevo', nombre: 'Círculo de Tierra', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },
          { tipo: 'Pasiva', nombre: 'Bendición de los Espíritus: Oso', meta: '1 golpe', descripcion: '+25% DEF aliada por 40 s al activar Estallido de Tierra.' },
        ],
      },
    ],
  },
  {
    id: 'tristan',
    nombre: 'Tristan',
    imagen: 'Tristan.webp',
    rol: 'Atacante',
    elemento: 'Sagrado',
    arma: 'Espada larga / Mandoble / Espadas duales',
    rareza: 'SR',
    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },
    pasivaAventura: { nombre: 'Salto Celeste', descripcion: 'Añade un salto en el aire adicional.' },
    historia: 'Hijo de Meliodas y Elizabeth, con sangre de diosa y demonio; intenta ser un caballero equilibrado.',
    maestrias: [
      {
        arma: 'Maestría de Espada larga',
        rol: 'Atacante',
        elemento: 'Sagrado',
        habilidades: [
          { tipo: 'Ataque normal', nombre: 'Tajo Sagrado', meta: '6 golpes · Daño 142%', descripcion: 'Ataque básico con espada larga.' },
          { tipo: 'Habilidad normal', nombre: 'Luz Divina', meta: 'CD 16 s · 220%', descripcion: 'Habilidad normal de atributo Sagrado.' },
          { tipo: 'Ataque especial', nombre: 'Estocada de Luz', meta: 'CD 10 s · 150%', descripcion: 'Ataque especial con espada larga.' },
          { tipo: 'Definitiva', nombre: 'Juicio de Tristan', meta: 'CD 12 s · 340%', descripcion: 'Definitiva con espada larga.' },
          { tipo: 'Habilidad de relevo', nombre: 'Relevo Solar', meta: '120%', descripcion: 'Ataque de relevo con espada larga.' },
          { tipo: 'Pasiva', nombre: 'Herencia Dual', meta: '1 golpe', descripcion: 'Pasiva de maestría.' },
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

        {/* ENCICLOPEDIA EN 3 COLUMNAS EQUILIBRADAS */}
        <section className="encyclopedia-section" id="personajes">
          <div className="encyclopedia-heading">
            <span>✦ ARCHIVO DE LEYENDAS ✦</span>
            <h2>Enciclopedia de personajes</h2>
            <p>
              Retrato a la izquierda · Estadísticas e historia al centro · Maestrías a la derecha.
            </p>
          </div>

          <div className="encyclopedia-triptych">
            {/* 1. IZQUIERDA: IMAGEN EN GRANDE */}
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

            {/* 2. CENTRO: FICHA, ESTADÍSTICAS, PASIVA E HISTORIA */}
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

            {/* 3. DERECHA: MAESTRÍAS Y HABILIDADES */}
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
              Escribe solo el número (0 a 10) y la P se añade sola. Deja vacío
              lo que no tengas.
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
