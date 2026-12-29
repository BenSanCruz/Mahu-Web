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

          { tipo: 'Ataque normal', nombre: 'Filo Desencadenado', meta: '8 golpes · Daño 157% · Medidor +7 · Magia +3', descripcion: 'Ataque básico con espadón de atributo Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Golpe Demoledor', meta: 'CD 20.4 s · 2 golpes · Daño 82% · Coste 15 T·12 M', descripcion: 'Inflige daño igual al 82% del Ataque. [Berserker] Elimina el enfriamiento de la Habilidad normal. Acertar la Habilidad normal 4 veces potencia la Habilidad normal, infligiendo daño igual al 225% del Ataque y aumentando el Daño Crítico en un 30%. Usar la Habilidad normal potenciada contra un enemigo con Estallido de Tierra activo aumenta el daño en un 100% y restaura los PS del héroe en un 70% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Trituración Bruta', meta: 'CD 11.6 s · 1 golpe · Daño 164% · Coste 82 T·35 M', descripcion: 'Inflige daño igual al 164% del Ataque. Aumenta la Probabilidad Crítica del héroe en un 25% durante 20 s.' },

          { tipo: 'Definitiva', nombre: 'Aullido Inquebrantable', meta: 'CD 10 s · 1 golpe · Cargas 3', descripcion: 'Reinicia el enfriamiento de la Habilidad normal del héroe y entra en el estado [Berserker] durante 12 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Impacto Demoledor', meta: '1 golpe · Daño 134% · Coste 225 M', descripcion: 'Ataque de relevo con espadón de Tierra.' },

          { tipo: 'Pasiva', nombre: 'Físico Imperecedero', meta: '1 golpe', descripcion: 'Cada vez que el héroe usa la Habilidad normal mientras [Berserker] está activo, aumenta el daño de la Habilidad normal en un 10% durante 10 s (máx. 5 veces). Mientras este efecto está activo, el Daño Crítico del héroe aumenta en un 20% y la Defensa Crítica en un 25%.' },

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

          { tipo: 'Pasiva', nombre: 'Chica Excéntrica', meta: '1 golpe', description: 'Críticos aliados aplican Semilla de Viento 20 s.' },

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

  {

    id: 'dreyfus',

    nombre: 'Dreyfus',

    imagen: 'Dreyfus.webp',

    rol: 'Soporte / Atacante',

    elemento: 'Físico / Tierra / Sagrado',

    arma: 'Estoque / Espada larga / Lanza',

    rareza: 'SR',

    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },

    pasivaAventura: { nombre: 'One-Shot Breaker', descripcion: 'Marca minerales cercanos y mejora la eficiencia de minería.' },

    historia: 'Instructor de esgrima en el Reino de Liones. En el pasado sirvió como Gran Maestro de los Caballeros Sagrados, pero pasó diez años poseído por Fraudrin, un Demonio. Ahora dedica su vida a entrenar a la nueva generación en la capital real. Es padre de Griamore y abuelo de Dredrin.',

    maestrias: [

      {

        arma: 'Maestría de Estoque (Rapier Mastery)',

        rol: 'Soporte',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Piercing Sting', meta: '5 golpes · Daño 62% · Medidor +55 · Magia +12', descripcion: 'Ataque básico con estoque de atributo Físico.' },

          { tipo: 'Habilidad normal', nombre: 'Piercing Lightning', meta: 'CD 18.2 s · 6 golpes · Daño 140% · Coste 559 T·242 M', descripcion: 'Inflige daño igual al 140% del Ataque. Restaura el Medidor de Relevo en 150 por cada acumulación de Debilitar (Weaken) en el enemigo.' },

          { tipo: 'Ataque especial', nombre: 'Sting Breaker', meta: 'CD 7.5 s · 2 golpes · Daño 83% · Coste 239 T·51 M', descripcion: 'Inflige daño igual al 83% del Ataque. El golpe final aplica 1 acumulación de Debilitar durante 40 s (aumenta daño en el tiempo un 5%, máx. 5).' },

          { tipo: 'Definitiva', nombre: 'Light Bomber', meta: 'CD 10 s · 1 golpe · Daño 161% · Cargas 3', descripcion: 'Inflige daño igual al 161% del Ataque. Cuando Debilitar alcanza el máximo de acumulaciones en el enemigo, lo Aturde durante 8 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Flash Drop', meta: '2 golpes · Daño 73% · Coste 350 M', descripcion: 'Inflige daño igual al 73% del Ataque. Cada golpe aplica 2 acumulaciones de Debilitar durante 40 s al atacar a un enemigo Electrocutado o Sangrando.' },

          { tipo: 'Pasiva', nombre: 'Barrier Crash', meta: '1 golpe · Daño 30%', descripcion: 'Atacar a un enemigo con Barrera aumenta el daño en un 30%.' },

          { tipo: 'Pasiva', nombre: 'Lacerating Strike', meta: '1 golpe · Daño 15%', descripcion: 'Aumenta el daño en el tiempo de todos los aliados en un 15%. Reduce el intervalo de daño en el tiempo en un 20% durante 15 s al atacar a un enemigo Electrocutado o Sangrando.' },

        ],

      },

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Atacante',

        elemento: 'Tierra',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Earth Slash', meta: '4 golpes · Daño 110% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con espada larga de atributo Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Earth Blade', meta: 'CD 17.4 s · 1 golpe · Daño 256% · Coste 172 T·150 M', descripcion: 'Inflige daño igual al 256% del Ataque. Reduce el enfriamiento en un 50% al atacar a un enemigo afectado por Orgullo (Pride).' },

          { tipo: 'Ataque especial', nombre: 'Terra Slash', meta: 'CD 15 s · 1 golpe · Daño 162% · Coste 121 T·52 M', descripcion: 'Inflige daño igual al 162% del Ataque. Aplica Orgullo durante 10 s (aumenta el daño recibido del lanzador en un 20%).' },

          { tipo: 'Definitiva', nombre: 'Earth Break', meta: 'CD 10 s · 3 golpes · Daño 400% · Cargas 2', descripcion: 'Inflige daño igual al 400% del Ataque. Aumenta el daño infligido a enemigos Petrificados en un 50%.' },

          { tipo: 'Habilidad de relevo', nombre: 'Angled Earth Slash', meta: '1 golpe · Daño 131% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga de Tierra.' },

          { tipo: 'Pasiva', nombre: "Grandmaster's Honor", meta: '1 golpe · Daño 20%', descripcion: 'Atacar a un enemigo con Estallido de Tierra activo aumenta el daño en un 20%.' },

        ],

      },

      {

        arma: 'Maestría de Lanza (Lance Mastery)',

        rol: 'Atacante',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Holy Stab', meta: '8 golpes · Daño 148% · Medidor +21 · Magia +8', descripcion: 'Inflige daño igual al 148% del Ataque. 15% de probabilidad de obtener 1 acumulación de Sobrecarga (Surge) durante 10 s (máx. 5; al máximo cambia a Sobrecarga Potenciada).' },

          { tipo: 'Habilidad normal', nombre: 'Pillar of Light', meta: 'CD 18.1 s · 1 golpe · Daño 287% · Coste 177 T·155 M', descripcion: 'Inflige daño igual al 287% del Ataque. Aturde a los enemigos durante 5 s si el héroe tiene Sobrecarga.' },

          { tipo: 'Ataque especial', nombre: 'Sacred Breaker', meta: 'CD 7.9 s · 1 golpe · Daño 180% · Coste 78 T·34 M', descripcion: 'Inflige daño igual al 180% del Ataque. Otorga 1 acumulación de Sobrecarga durante 10 s (+1 adicional contra objetivo con Estallido activo).' },

          { tipo: 'Definitiva', nombre: 'Light Spear', meta: 'CD 10 s · 1 golpe · Daño 424% · Cargas 3', descripcion: 'Inflige daño igual al 424% del Ataque. Es golpe crítico si el héroe tiene Sobrecarga Potenciada (luego se consume).' },

          { tipo: 'Habilidad de relevo', nombre: 'Spear Fall', meta: '1 golpe · Daño 110% · Coste 225 M', descripcion: 'Ataque de relevo con lanza de atributo Sagrado.' },

        ],

      },

    ],

  },

  {

    id: 'elaine',

    nombre: 'Elaine',

    imagen: 'Elaine.webp',

    rol: 'Atacante / Ruptor / Guardián',

    elemento: 'Viento / Sagrado / Tierra',

    arma: 'Varita / Bastón / Grimorio',

    rareza: 'SSR',

    stats: { hp: '2,000', atk: '250', def: '200', spd: '500', accuracy: '80', block: '50', crit: '10' },

    pasivaAventura: { nombre: 'Gentle Breeze', descripcion: 'Llena en gran medida el medidor de Viento de un objeto según el nivel de carga.' },

    historia: 'Protege el Bosque del Rey Hada en lugar de su hermano, quien partió hace 700 años. Se rumorea que es la santa que custodia la Fuente de la Juventud.',

    maestrias: [

      {

        arma: 'Maestría de Varita (Wand Mastery)',

        rol: 'Atacante',

        elemento: 'Viento',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Wind Bead', meta: '6 golpes · Daño 154% · Medidor +21 · Magia +6', descripcion: 'El golpe final reduce el enfriamiento de la Habilidad normal en 1 s. 1.er golpe: 25%, 2.º: 27%, 3.º: 43%, 4.º: 59%.' },

          { tipo: 'Habilidad normal', nombre: 'Razorwind', meta: 'CD 17.3 s · 2 golpes · Daño 202% · Coste 171 T·150 M', descripcion: 'Inflige daño igual al 202% del Ataque. Cada golpe crítico aumenta el Daño Crítico del héroe en un 20% durante 5 s (máx. 3).' },

          { tipo: 'Ataque especial', nombre: 'Whirlwind Veil', meta: '1 golpe · Daño 66%', descripcion: 'Inflige daño igual al 66% del Ataque cada 1 s mientras se mantiene la postura. Cada golpe reduce el enfriamiento de la Habilidad normal en 3 s.' },

          { tipo: 'Definitiva', nombre: 'Wind Blast', meta: 'CD 10 s · 2 golpes · Daño 402% · Cargas 3', descripcion: 'Inflige daño igual al 402% del Ataque. Reduce el enfriamiento de la Habilidad normal del héroe en 15 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Forest Tornado', meta: '1 golpe · Daño 138% · Coste 225 M', descripcion: 'Inflige daño igual al 138% del Ataque. Cada golpe crítico restaura 35 del Medidor de Relevo.' },

          { tipo: 'Pasiva', nombre: "Saintess's Judgment", meta: '1 golpe · Daño 33%', descripcion: 'Cada ataque contra un enemigo con Estallido de Viento activo aumenta la Probabilidad Crítica en un 33% durante 5 s.' },

        ],

      },

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Ruptor',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Light Seed', meta: '5 golpes · Daño 109% · Medidor +10 · Magia +3', descripcion: 'Ataque básico con bastón de atributo Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Divine Forest Swarm', meta: 'CD 12 s · 1 golpe · Daño 33% · Coste 114 T·90 M', descripcion: 'Inflige daño igual al 33% del Ataque a los enemigos en rango cada 1.5 s durante 8 s.' },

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

          { tipo: 'Definitiva', nombre: 'Super Ham Explosion', meta: 'CD 11 s · 3 golpes · Coste 67 T·26 M', descripcion: 'Cada golpe aumenta el daño en un 40% (ver valores registrados en captura).' },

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

        elemento: 'Ice',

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

        elemento: 'Holy',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Aqua Parade', meta: '4 golpes · Daño 88% · Medidor +29 · Magia +15', descripcion: 'Ataque básico con varita.' },

          { tipo: 'Habilidad normal', nombre: 'Tidal Grove', meta: 'CD 26 s · 2 golpes · Coste 434 T·511 M', descripcion: 'Cura 1% PS máx. + 15% DEF/s por 20 s; invoca 6 Almejas Protectoras y 6 Estrellas Explosivas.' },

          { tipo: 'Ataque especial', nombre: 'Dolphin Drive', meta: 'CD 10 s · 1 golpe · Daño 10% · Cargas 3', descripcion: 'Inmune a Reacciones, +10% VEL movimiento por 4.5 s y aplica Delfín de Ataque.' },

          { tipo: 'Definitiva', nombre: 'Heavenly Deluge', meta: 'CD 16 s · 7 golpes · Daño 50% · Coste 232 T·134 M', descripcion: 'Cura aliados en rango y otorga barreras según los valores registrados.' },

          { tipo: 'Habilidad de relevo', nombre: 'Ocean Ensemble', meta: '5 golpes · Daño 77% · Coste 650 M', descripcion: 'Ataque de relevo con varita.' },

          { tipo: 'Pasiva', nombre: 'Aqua Companions', meta: '1 golpe · Daño 40%', descripcion: '+40% Daño Crítico aliado por 30 s al usar Habilidad normal; -15% daño de enemigos con Delfín de Ataque.' },

        ],

      },

      {

        arma: 'Maestría de Estoque (Rapier Mastery)',

        rol: 'Atacante',

        elemento: 'Ice',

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

        elemento: 'Thunder',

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

        elemento: 'Thunder',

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

        elemento: 'Thunder',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Lightning Thrust', meta: '4 golpes · Daño 138% · Medidor +36 · Magia +12', descripcion: 'Ataque básico con lanza de Trueno (ver valores en captura).' },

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

        elemento: 'Physical',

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

        elemento: 'Thunder',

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

        elemento: 'Thunder',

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

        elemento: 'Physical',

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

        elemento: 'Physical',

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

        elemento: 'Physical',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Gravity Punch', meta: '4 golpes · Daño 61% · Medidor +54 · Magia +12', descripcion: 'Ataque básico con guanteletes.' },

          { tipo: 'Habilidad normal', nombre: 'Shield Rush', meta: 'CD 17 s · 1 golpe · Daño 128% · Coste 532 T·230 M', descripcion: '128% ATQ; restaura 300 del Medidor de Relevo si el objetivo está Aturdido.' },

          { tipo: 'Ataque especial', nombre: 'Power Punch', meta: 'CD 10.5 s · 1 golpe · Daño 83% · Coste 296 T·63 M', descripcion: '83% ATQ y Aturde por 5 s.' },

          { tipo: 'Definitiva', nombre: 'Emission Shield', meta: 'CD 10 s · 1 golpe · Daño 179% · Cargas 3', descripcion: '179% ATQ; +30% daño contra enemigos Aturdidos.' },

          { tipo: 'Habilidad de relevo', nombre: 'Shield Fist', meta: '1 golpe · Daño 59% · Coste 350 M', descripcion: '59% ATQ y otorga Barreras a aliados (valores pendientes en captura).' },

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

        elemento: 'Fire',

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

        elemento: 'Fire',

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

        elemento: 'Fire',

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

    id: 'hendrickson',

    nombre: 'Hendrickson',

    imagen: 'Hendrickson.webp',

    rol: 'Guardián / Atacante',

    elemento: 'Sagrado / Físico / Oscuridad',

    arma: 'Espada larga / Espadas dobles / Lanza',

    rareza: 'SR',

    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },

    pasivaAventura: { nombre: 'Phytocommunication', descripcion: 'Marca puntos de recolección cercanos.' },

    historia: 'Un druida que ahora dirige una botica. En el pasado sirvió como Gran Maestro de los Caballeros Sagrados, pero fue manipulado por Fraudrin y actuó para provocar el resurgimiento de los Demonios. Tras liberarse de ese control, se dedica incansablemente a expiar sus errores.',

    maestrias: [

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Guardián',

        elemento: 'Holy',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Radiant Slash', meta: '4 golpes · Daño 75% · Medidor +38 · Magia +17', descripcion: 'Ataque básico con espada larga de atributo Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Defensive Spell', meta: 'CD 14 s · 1 golpe · Coste 316 T·372 M', descripcion: 'Aumenta la Defensa de todos los héroes aliados en un 20% durante 40 s.' },

          { tipo: 'Ataque especial', nombre: 'Divine Pierce', meta: 'CD 7.5 s · 1 golpe · Daño 99% · Coste 163 T·94 M', descripcion: 'Inflige daño igual al 99% del Ataque. Aumenta la Eficiencia de Curación del héroe en un 10% durante 30 s.' },

          { tipo: 'Definitiva', nombre: 'Magic Unleashed', meta: 'CD 10 s · 1 golpe · Cargas 4', descripcion: 'Restaura los PS de los aliados en rango en un 0.5% de PS máx. + 25% del Ataque cada 1 s durante 10 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Thrusting Slash', meta: '1 golpe · Daño 85% · Coste 650 M', descripcion: 'Ataque de relevo con espada larga.' },

          { tipo: 'Pasiva', nombre: "Grandmaster's Rally", meta: '1 golpe', descripcion: 'Usar la Habilidad de relevo restaura el Medidor Mágico en 500 si tienes 3 puntos de Magia o menos.' },

        ],

      },

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Atacante',

        elemento: 'Physical',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dual Strike', meta: '8 golpes · Daño 143% · Medidor +21 · Magia +7', descripcion: 'Inflige daño igual al 143% del Ataque. 15% de probabilidad de reducir el enfriamiento del Ataque especial en 1 s. 1.er golpe: 21%, 2.º: 22%, 3.º: 37%, 4.º: 63%.' },

          { tipo: 'Habilidad normal', nombre: 'Rapid Edge', meta: 'CD 12 s · 1 golpe · Daño 281% · Coste 133 T·116 M', descripcion: 'Inflige daño igual al 281% del Ataque. Los ataques por la espalda aumentan el Daño Crítico en un 30%.' },

          { tipo: 'Ataque especial', nombre: 'Flash Sword', meta: 'CD 11.6 s · 1 golpe · Daño 178% · Coste 101 T·43 M', descripcion: 'Se teletransporta detrás del enemigo e inflige daño igual al 178% del Ataque. Atacar a un enemigo con velocidad de movimiento reducida lo Aturde durante 5 s y aumenta la Probabilidad Crítica del héroe en un 10% durante 20 s.' },

          { tipo: 'Definitiva', nombre: "Knight's Sword", meta: 'CD 10 s · 1 golpe · Daño 421% · Cargas 3', descripcion: 'Inflige daño igual al 421% del Ataque. Reduce la velocidad de movimiento en un 30% durante 20 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Double Slash', meta: '2 golpes · Daño 127% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },

          { tipo: 'Pasiva', nombre: 'Morale Boost', meta: '1 golpe', descripcion: 'Cuando un héroe aliado ataca a un enemigo con velocidad de movimiento reducida, su Probabilidad Crítica aumenta en un 10%.' },

        ],

      },

      {

        arma: 'Maestría de Lanza (Lance Mastery)',

        rol: 'Atacante',

        elemento: 'Dark',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Abyss Lance', meta: '4 golpes · Daño 110% · Medidor +23 · Magia +7', descripcion: 'Ataque básico con lanza de atributo Oscuridad.' },

          { tipo: 'Habilidad normal', nombre: '"Acid Tower"', meta: 'CD 15.7 s · 1 golpe · Daño 273% · Coste 160 T·140 M', descripcion: 'Inflige daño igual al 273% del Ataque. Aumenta el daño en un 30% cuando el héroe tiene Berserk.' },

          { tipo: 'Ataque especial', nombre: 'Abyss Lance Breaker', meta: 'CD 15 s · 1 golpe · Daño 161% · Coste 121 T·52 M', descripcion: 'Inflige daño igual al 161% del Ataque. El héroe obtiene Berserk durante 10 s (Prob. Crít. +15%, Daño Crítico +30%, consume 2% de PS máx./s; no consume PS si está en 5% o menos).' },

          { tipo: 'Definitiva', nombre: '"Acid Down"', meta: 'CD 10 s · 1 golpe · Daño 387% · Cargas 2', descripcion: 'Inflige daño igual al 387% del Ataque. Atacar a enemigos con Estallido de Oscuridad activo aumenta la Probabilidad Crítica en un 25%. El golpe final elimina el Estallido de Oscuridad del objetivo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Dark Stab', meta: '1 golpe · Daño 130% · Coste 225 M', descripcion: 'Ataque de relevo con lanza de Oscuridad.' },

          { tipo: 'Pasiva', nombre: 'Veteran Holy Knight', meta: '1 golpe · Daño 12%', descripcion: 'Inflige daño adicional igual al 12% del Ataque al atacar a un enemigo con Estallido de Oscuridad activo.' },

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

    pasivaAventura: { nombre: 'Updraft', descripcion: 'Crea una potente corriente ascendente para generar impulso.' },

    historia: 'Actual Gran Maestro de los Caballeros Sagrados del Reino de Liones. Sus técnicas emplean su magia "Tempest". Nació plebeyo y escaló rangos hasta liderar la orden con un fuerte sentido del deber.',

    maestrias: [

      {

        arma: 'Maestría de Lanza (Lance Mastery)',

        rol: 'Atacante',

        elemento: 'Wind',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Lance Strike', meta: '4 golpes · Daño 158% · Medidor +21 · Magia +7', descripcion: 'Inflige daño igual al 158% del Ataque. 1.er golpe: 22%, 2.º: 24%, 3.º: 42%, 4.º: 70%.' },

          { tipo: 'Habilidad normal', nombre: 'Pulling Gust', meta: 'CD 15.7 s · 1 golpe · Daño 276% · Coste 160 T·140 M', descripcion: 'Inflige daño igual al 276% del Ataque. Aplica Sangrado durante 20 s si el héroe tiene Ráfaga (10% del daño/s, -20% Eficiencia de Curación; -6% adicional en crítico, máx. 10).' },

          { tipo: 'Ataque especial', nombre: 'Gale Lance Burst', meta: 'CD 18 s · 1 golpe · Daño 147% · Coste 120 T·51 M', descripcion: 'Inflige daño igual al 147% del Ataque. El héroe obtiene Ráfaga durante 20 s (+15% daño adicional en Habilidad normal o Definitiva).' },

          { tipo: 'Definitiva', nombre: 'Super Cyclone', meta: 'CD 10 s · 2 golpes · Daño 406% · Cargas 3', descripcion: 'Inflige daño igual al 406% del Ataque y atrae a los enemigos hacia el centro. Aumenta la Probabilidad Crítica en un 50% contra objetivos Sangrando.' },

          { tipo: 'Habilidad de relevo', nombre: 'Wind Drop', meta: '5 golpes · Daño 135% · Coste 225 M', descripcion: 'Ataque de relevo con lanza de Viento.' },

          { tipo: 'Pasiva', nombre: 'Heart of the Storm', meta: '1 golpe', descripcion: 'Cada ataque contra un enemigo con Estallido de Viento activo aumenta el daño de Viento en un 3% durante 20 s (máx. 8 veces).' },

        ],

      },

      {

        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',

        rol: 'Soporte',

        elemento: 'Wind',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Wind Punch', meta: '6 golpes · Daño 75% · Medidor +54 · Magia +12', descripcion: 'Inflige daño igual al 75% del Ataque. 50% de probabilidad de reiniciar el enfriamiento del Ataque especial en el golpe final. 1.er: 11%, 2.º: 12%, 3.º: 19%, 4.º: 33%.' },

          { tipo: 'Habilidad normal', nombre: 'Combo', meta: 'CD 18.7 s · 2 golpes · Daño 107% · Coste 570 T·247 M', descripcion: 'Inflige daño igual al 107% del Ataque. 50% de probabilidad de reiniciar el enfriamiento del Ataque especial.' },

          { tipo: 'Ataque especial', nombre: 'Cyclone Impact', meta: 'CD 10.8 s · 2 golpes · Daño 75% · Coste 106 T·25 M', descripcion: 'Inflige daño igual al 75% del Ataque. El segundo golpe reduce la Resistencia Crítica en un 5% durante 40 s si el objetivo está Sangrando (máx. 3). 1.er: 25%, 2.º: 50%.' },

          { tipo: 'Definitiva', nombre: 'Whirl Shock', meta: 'CD 10 s · 5 golpes · Cargas 3', descripcion: 'Aumenta el Daño Crítico de todos los aliados de Viento en un 30% y luego inflige daño igual al 212% del Ataque durante 40 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Rising Fist', meta: '8 golpes · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con guanteletes.' },

          { tipo: 'Pasiva', nombre: 'Roar of the Storm', meta: '1 golpe · Daño 20%', descripcion: 'Cuando un héroe aliado ataca a un enemigo Sangrando, su daño de Viento aumenta en un 20%.' },

        ],

      },

      {

        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',

        rol: 'Guardián',

        elemento: 'Wind',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Wind Smash', meta: '5 golpes · Daño 87% · Medidor +38 · Magia +17', descripcion: 'Inflige daño igual al 87% del Ataque. 1.er: 13%, 2.º: 14%, 3.º: 23%, 4.º: 37%.' },

          { tipo: 'Habilidad normal', nombre: 'Storm Breaker', meta: '1 golpe · Daño 4%', descripcion: 'Inflige 4% del Ataque a enemigos cercanos mientras se mantiene la postura. Otorga Barrera del 75% del Ataque por 15 s tras 10 impactos; el golpe final hace 74% y restaura 200 del Medidor de Relevo.' },

          { tipo: 'Ataque especial', nombre: 'Precise Stab', meta: 'CD 12.6 s · 2 golpes · Daño 80% · Coste 229 T·132 M', descripcion: 'Inflige daño igual al 80% del Ataque, atrae al enemigo hacia el héroe y lo Aturde durante 4 s.' },

          { tipo: 'Definitiva', nombre: 'Gust', meta: 'CD 10 s · 1 golpe · Daño 214% · Cargas 3', descripcion: 'Inflige daño igual al 214% del Ataque. Si el héroe tiene Barrera, reduce la Resistencia Crítica del enemigo en un 15% durante 40 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Chain Uppercut', meta: '2 golpes · Daño 73% · Coste 650 M', descripcion: 'Inflige daño igual al 73% del Ataque. Restaura el Medidor de Relevo en un valor pendiente en captura al asestar un golpe crítico.' },

          { tipo: 'Pasiva', nombre: 'Eye of the Storm', meta: '1 golpe', descripcion: 'Cada ataque contra un enemigo con Estallido de Viento activo reduce su Resistencia al Viento en un 15% durante 20 s.' },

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

          { tipo: 'Habilidad de relevo', nombre: 'Frozen Slash', meta: '1 golpe · Daño 87% · Coste 175 M', descripcion: 'Inflige 87% del Ataque. Aplica Congelar si el objetivo tiene Estallido de Frío activo (duración y daño reflejo pendientes en captura).' },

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

          { tipo: 'Ataque normal', nombre: 'Frost Slash', meta: '7 golpes · Daño 136% · Medidor +21 · Magia +6', descripcion: 'Inflige 136% del Ataque; 19% de probabilidad de reducir la DEF de Frío (valores exactos pendientes en captura). 1.er: 21%, 2.º: 35%, 3.º: 61%.' },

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

          { tipo: 'Habilidad normal', nombre: 'Whirlwind', meta: '1 golpe', descripcion: 'Inmune a Reacciones al lanzar; valores de daño y medidor pendientes en captura.' },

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

          { tipo: 'Ataque normal', nombre: 'Twin Edge', meta: '19 golpes · Daño 232% · Medidor +4 · Magia +2', descripcion: '232% ATQ; 10 golpes otorgan Shaper - Espadas dobles (+30% daño de Viento en combate). Sin Espejo-Shaper, +15 Magia por golpe. 1.er: 26%, 2.º: 29%, 3.º: 46%, 4.º: 58%, 5.º: 73%.' },

          { tipo: 'Habilidad normal', nombre: 'Blade Volley', meta: 'CD 19 s · 12 golpes · Daño 164% · Coste 97 T·85 M', descripcion: 'Otorga Shaper - Espadas dobles (164% ATQ); con Espejo-Shaper se convierte en Ataque normal: Shaper - Blade Volley (otorga Shaper - Espada larga, +60% DEF crítica, 184% ATQ).' },

          { tipo: 'Ataque especial', nombre: 'Mirror Dive', meta: 'CD 13 s · 3 golpes · Daño 115% · Coste 66 T·28 M', descripcion: 'Otorga Shaper - Espadas dobles (115% ATQ); con Espejo-Shaper se convierte en Ataque normal: Shaper - Mirror Dive (otorga Shaper - Hacha, +20% Resistencia Crítica, 137% ATQ).' },

          { tipo: 'Definitiva', nombre: 'Mirror Arsenal', meta: 'CD 10 s · 1 golpe · Cargas 1', descripcion: 'Zona 20 s que otorga Espejo-Shaper cada 1 s por 10 s; con Espejo-Shaper pasa a Shaper - Mirage Blade (294% ATQ, +1 Espejismo, máx. 5; con los 3 Shaper, +360% ATQ extra).' },

          { tipo: 'Habilidad de relevo', nombre: 'Hook Slash', meta: '6 golpes · Daño 131% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },

          { tipo: 'Pasiva', nombre: 'Copycat', meta: '1 golpe · Daño 40%', descripcion: '+40% Resistencia Crítica como Prob. Crít. (máx. 30%) y +35% DEF crítica como Daño Crítico (máx. 70%). Con los 3 Shaper reinicia CDs; cada Shaper - Espadas dobles da +10% daño básico y +6 Perforación por 20 s (máx. 10).' },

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

    historia: 'Miembro de <Los Siete Pecados Capitales> que porta la marca de la Pereza. También es conocido como Harlequin, el rey de las Hadas. Tras perder todo lo que amaba durante los 700 años que pasó lejos del bosque, abandonó el nombre de Harlequin y ahora vive como King, miembro de <Los Siete Pecados Capitales>.',

    maestrias: [

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Atacante',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Piercing Staff', meta: '4 golpes · Daño 140% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con bastón de atributo Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Holy Swarm', meta: 'CD 12 s · 2 golpes · Daño 245% · Coste 133 T·116 M', descripcion: 'Inflige daño igual al 245% del Ataque y otorga acumulaciones de Floración (Bloom) por 20 s (máx. 15). +2% daño por acumulación; con Floración Plena +40% daño.' },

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

          { tipo: 'Ataque especial', nombre: 'Guardian Shield', meta: '1 golpe · Daño 65%', descripcion: 'Inmune a Reacciones y -65% daño recibido en postura (hasta 5 s); al terminar inflige 97% ATQ y cura 15% PS máx. + 150% ATQ.' },

          { tipo: 'Definitiva', nombre: "Forest's Protection", meta: 'CD 10 s · 1 golpe · Cargas 4', descripcion: 'Otorga Protección del Bosque por 20 s (Barrera del 18% PS máx. y cura 0.8% PS máx. + 25% ATQ cada 2 s).' },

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

    pasivaAventura: { nombre: 'Fox Form', descripcion: 'Lancelot se transforma en un zorro. Mientras está transformado, los intentos de captura tienen un 30% de probabilidad de Impulso de Suerte, amplificando la tasa de captura en un 50% respecto a la base.' },

    historia: 'Hijo de Ban y Elaine, quien desapareció hace tres años tras ser arrastrado a un espacio misterioso, pero regresó hace poco. Gracias a la sangre de Hada que heredó, puede leer la mente de los demás y transformarse en distintas formas.',

    maestrias: [

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Atacante',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Chain Spear', meta: '10 golpes · Daño 160% · Medidor +5 · Magia +2', descripcion: 'Ataque básico con bastón Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Holy Spear', meta: 'CD 17.8 s · 1 golpe · Daño 140% · Coste 75 T·67 M', descripcion: 'Inflige 140% del Ataque; convierte la Habilidad normal en Definitiva: Burst Spear (325% ATQ).' },

          { tipo: 'Ataque especial', nombre: 'Light Rush', meta: 'CD 10.6 s · 1 golpe · Daño 73% · Coste 20 T·14 M', descripcion: 'Inflige 73% del Ataque; 2 usos convierten el Ataque especial en Definitiva: Divine Rush (251% ATQ).' },

          { tipo: 'Definitiva', nombre: 'Shining Road', meta: 'CD 10 s · 2 golpes · Daño 353% · Cargas 2', descripcion: 'Inflige 353% del Ataque; usar un Ataque Combinado basado en su Definitiva reinicia todos los enfriamientos.' },

          { tipo: 'Habilidad de relevo', nombre: 'Lightfall', meta: '2 golpes · Daño 138% · Coste 225 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Insight', meta: '1 golpe · Daño 450%', descripcion: 'Tras usar Divine Rush y Burst Spear, convierte los Ataques normales en Definitiva: Swift Light (450% ATQ).' },

        ],

      },

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Atacante',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Chain Flash', meta: '7 golpes · Daño 165% · Medidor +1 · Magia +1', descripcion: 'Inflige 165% del Ataque; Afterflash inflige 105% ATQ (+12% daño de Habilidad normal, máx. 6).' },

          { tipo: 'Habilidad normal', nombre: 'Skycleave', meta: '6 golpes · Valores pendientes (?)', descripcion: 'Valores mostrados como "?" en la captura original (pendientes de actualizar).' },

          { tipo: 'Ataque especial', nombre: 'Iai Stance', meta: 'CD 8 s · 1 golpe · Daño 85% · Coste 28 T·22 M', descripcion: 'Inmune a Reacciones; una carga perfecta activa Falling Fang (85% ATQ y +30% daño recibido del héroe por 10 s).' },

          { tipo: 'Definitiva', nombre: 'Instant Flash', meta: 'CD 10 s · 5 golpes · Daño 435% · Cargas 2', descripcion: 'Inflige 435% del Ataque y otorga la pasiva Mind’s Eye.' },

          { tipo: 'Habilidad de relevo', nombre: 'Stormblade', meta: '1 golpe · Daño 133% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },

          { tipo: 'Pasiva', nombre: "Mind's Eye", meta: '1 golpe', descripcion: 'Una carga perfecta de Iai Stance convierte básicos/habilidades; tras usar Habilidad de relevo, +130% ATQ adicional en golpes finales por 15 s.' },

        ],

      },

      {

        arma: 'Maestría de Guanteletes (Gauntlet Mastery)',

        rol: 'Soporte',

        elemento: 'Tierra',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Step Shot', meta: '8 golpes · Daño 75% · Medidor +14 · Magia +3', descripcion: 'Ataque básico con guanteletes de Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Arrow Rain', meta: '1 golpe · 4/8 s según carga', descripcion: 'Inflige 5%/7% ATQ cada 0.3 s y reduce la DEF de Tierra en un 24% por 40 s; carga máxima restaura 1 Punto de Relevo.' },

          { tipo: 'Ataque especial', nombre: 'Anchor Shot', meta: 'CD 20 s · 1 golpe · Daño 72% · Coste 416 T·88 M', descripcion: 'Inflige 72% ATQ y aplica Anchor Shot por 20 s (10% ATQ/s; 120% ATQ al expirar).' },

          { tipo: 'Definitiva', nombre: 'Grand Rift', meta: 'CD 10 s · 1 golpe · Daño 250% · Cargas 2', descripcion: 'Inflige 250% ATQ; crítico garantizado contra objetivos con Anchor Shot.' },

          { tipo: 'Habilidad de relevo', nombre: 'Burst Arrow', meta: '1 golpe · Daño 59% · Coste 350 M', descripcion: 'Ataque de relevo con guanteletes.' },

          { tipo: 'Pasiva', nombre: 'Heart Reading', meta: '1 golpe', descripcion: 'Restaura Medidor de Relevo (10 + 0.4% ATQ, máx. 100) cada 0.5 s; +15% Daño Crítico de Tierra por relevo (máx. 4); esquiva inflige 48% ATQ.' },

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

    pasivaAventura: { nombre: 'Starlight Resonance', descripcion: 'Resalta los Fragmentos Estelares cercanos al resonar con ellos. (El efecto se activa al obtener al héroe)' },

    historia: 'Sacerdotisa Mannie de los Dracos. Su aspecto es distinto al de los demás Dracos, pero le otorga un aire virtuoso.',

    maestrias: [

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Soporte',

        elemento: 'Sagrado',

        habilidades: [

          { tipo: 'Ataque normal', nombre: "Priestess's Light", meta: '5 golpes · Daño 83% · Medidor +55 · Magia +12', descripcion: 'Ataque básico con bastón Sagrado.' },

          { tipo: 'Habilidad normal', nombre: 'Holy Judgment', meta: 'CD 21 s · 1 golpe · Daño 168% · Coste 623 T·270 M', descripcion: 'Inflige 168% ATQ y aplica Punishment por 15 s (crítico garantizado contra objetivos afectados).' },

          { tipo: 'Ataque especial', nombre: "Priestess's Blessing", meta: 'CD 15 s · 1 golpe · Coste 390 T·90 M', descripcion: 'Otorga Draco Priestess por 15 s (+30% Daño Crítico y +25% eficiencia de carga mágica).' },

          { tipo: 'Definitiva', nombre: 'Flash Explosion', meta: 'CD 10 s · 2 golpes · Daño 93% · Cargas 3', descripcion: 'Reinicia el CD de Habilidad normal aliado; inflige 93% ATQ y aplica Star Trace por 30 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Holy Light', meta: '1 golpe · Daño 87% · Coste 350 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Dragon Priestess', meta: '1 golpe · Daño 30%', descripcion: '+30% daño de Definitiva vs Punishment; +15 Medidor Mágico en básicos; +30% daño de Combinado aliado por 10 s al usar Definitiva.' },

        ],

      },

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Soporte',

        elemento: 'Hielo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Flying Blades', meta: '11 golpes · Daño 71% · Medidor +27 · Magia +6', descripcion: 'Inflige 71% ATQ; 25% de probabilidad de aplicar Frostbite por 20 s (máx. 10).' },

          { tipo: 'Habilidad normal', nombre: 'Frozen Soul Shatter', meta: 'CD 26.9 s · 5 golpes · Daño 113% · Coste 758 T·328 M', descripcion: 'Inflige 113% ATQ; cada golpe aplica Frostbite (+10% daño por acumulación).' },

          { tipo: 'Ataque especial', nombre: 'Frost Spike Dash', meta: 'CD 13.6 s · 2 golpes · Daño 73% · Coste 355 T·75 M', descripcion: 'Inflige 73% ATQ y reduce Resistencia al Frío en un 15% por 40 s (máx. 2).' },

          { tipo: 'Definitiva', nombre: 'Snowfield of the Void', meta: 'CD 10 s · 2 golpes · Daño 225% · Cargas 3', descripcion: 'Inflige 225% ATQ, aplica Frostbite y aumenta el ATQ de Frío aliado en un 15% por 40 s.' },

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

          { tipo: 'Habilidad normal', nombre: 'Frost Release', meta: 'CD 31 s · 1 golpe · Daño 120% · Coste 264 T·230 M', descripcion: 'Inflige 120% ATQ y otorga Frost por 20 s; 15 básicos convierten la Habilidad normal en Frost Strike (350% ATQ).' },

          { tipo: 'Ataque especial', nombre: 'Frost Blade Whirl', meta: 'CD 10 s · 1 golpe · Daño 33% · Cargas 3', descripcion: 'Inflige 33% ATQ; +10 golpes si el objetivo está Cristalizado.' },

          { tipo: 'Definitiva', nombre: "Priestess's Barrier", meta: 'CD 10 s · 1 golpe · Daño 33% · Cargas 3', descripcion: 'Crea un área por 10 s con +40% daño de Frío propio y 33% ATQ/s.' },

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

    pasivaAventura: {

      nombre: 'Cocoon of Life',

      descripcion: 'Con Melascula en el equipo, Energía Vital se carga cada vez que muere un monstruo que ha recibido daño (máx. 5 cargas). Usar una Habilidad de Aventura consume toda la Energía Vital y recupera un 10% de PS máx. por cada carga consumida.',

    },

    historia: 'Un Demonio perteneciente a <Los Diez Mandamientos>, una fuerza de élite bajo el mando directo del Rey Demonio. Porta el Mandamiento de la «Fe». Su forma verdadera es la de una serpiente gigante, tras haber adquirido una magia inmensa al habitar en el miasma del Reino Demoníaco durante tres siglos.',

    maestrias: [

      {

        arma: 'Maestría de Espada y escudo (Sword and Shield Mastery)',

        rol: 'Guardián',

        elemento: 'Oscuridad',

        habilidades: [

          {

            tipo: 'Ataque normal',

            nombre: 'Viper Needle',

            meta: '17 golpes · Daño 68% · Medidor +15 · Magia +8',

            descripcion: 'Inflige daño igual al 68% de la Defensa y reduce la Resistencia a la Oscuridad un 5% durante 40 s (máx. 5 veces). 1.er golpe: 10%, 2.º: 12%, 3.º: 16%, 4.º: 30%.',

          },

          {

            tipo: 'Habilidad normal',

            nombre: 'Viper Chaser',

            meta: 'CD 22.5 s · 1 golpe · Coste 381 T·449 M',

            descripcion: 'Invoca una serpiente que rastrea enemigos e inflige daño igual al 6% de la Defensa cada 0.3 s durante 10 s. Provoca a los enemigos cercanos y aplica Veneno durante 30 s con cada golpe (máx. 10 veces). Veneno: +3% daño de Oscuridad y -4% DEF crítica.',

          },

          {

            tipo: 'Ataque especial',

            nombre: 'Soul Siphon',

            meta: 'CD 25 s · 2 golpes · Daño 70% · Coste 348 T·201 M',

            descripcion: 'Inmune a Reacciones al usarla. Otorga a todos los aliados barreras iguales al 120% de la Defensa por 15 s, inflige 70% de la Defensa y restaura los PS de todos los aliados en un 230% de la Defensa.',

          },

          {

            tipo: 'Definitiva',

            nombre: 'Deadly Poison',

            meta: 'CD 30 s · 1 golpe · Daño 10% · Cargas 3',

            descripcion: 'Inflige daño igual al 10% de la Defensa hasta un 290%. Cada 5 golpes otorga barreras a los aliados cercanos del 200% de la Defensa por 20 s. Cada golpe contra un enemigo con acumulaciones máximas de Veneno aumenta la eficiencia de barrera aliada un 10% por 5 s (máx. 20 veces).',

          },

          {

            tipo: 'Habilidad de relevo',

            nombre: 'Venom Rain',

            meta: '8 golpes · Daño 59% · Coste 650 M',

            descripcion: 'Ataque de relevo con espada y escudo de Oscuridad.',

          },

          {

            tipo: 'Pasiva',

            nombre: "Viper's Embrace",

            meta: '1 golpe · Daño 8%',

            descripcion: 'Si un aliado tiene barrera, aumenta el Ataque de Oscuridad un 8% de la Defensa del héroe (máx. 4500) y restaura el Medidor Mágico un 0.2% de la Defensa (máx. 100) cada 1 s.',

          },

        ],

      },

      {

        arma: 'Maestría de Estoque (Rapier Mastery)',

        rol: 'Soporte',

        elemento: 'Oscuridad',

        habilidades: [

          {

            tipo: 'Ataque normal',

            nombre: "Death's Beckoning",

            meta: '7 golpes · Daño 72% · Medidor +22 · Magia +4',

            descripcion: 'Inflige 72% del Ataque. Al golpear 5 veces obtiene Devorador de Almas por 20 s (1.er: 11%, 2.º: 11%, 3.º: 18%, 4.º: 32%). Devorador de Almas: -4% Resistencia Crítica enemiga por golpe durante 40 s (máx. 5) y restaura Medidor de Relevo del 0.4% del ATQ (máx. 100, CD 0.5 s).',

          },

          {

            tipo: 'Ataque especial',

            nombre: 'Soul Surge',

            meta: 'CD 10 s · 1 golpe · Daño 321% · Cargas 3',

            descripcion: 'Inflige 321% del Ataque. Si Devorador de Almas y Espíritu Sombrío están activos, aplica Desgarro de Almas durante 100% de duración (-40 Resistencia a Ruptura y -50% DEF).',

          },

          {

            tipo: 'Definitiva',

            nombre: 'Black Bloom',

            meta: 'CD 19.3 s · 1 golpe · Daño 74% · Coste 402 T·85 M',

            descripcion: 'Inflige 74% del Ataque. +40 Daño Crítico si Devorador de Almas está activo; si Espíritu Sombrío está activo, +15% daño recibido por enemigos durante 10 s.',

          },

          {

            tipo: 'Habilidad de relevo',

            nombre: 'Hand of Darkness',

            meta: '1 golpe · Daño 63% · Coste 350 M',

            descripcion: 'Ataque de relevo con estoque de Oscuridad.',

          },

          {

            tipo: 'Pasiva',

            nombre: 'Soul Thirst',

            meta: '1 golpe · Daño 30%',

            descripcion: 'Si Devorador de Almas y Espíritu Sombrío están activos, -30% consumo de Magia y +120% daño de Definitiva. Cuando un aliado tiene Estallido, +40% Daño Crítico aliado por 30 s.',

          },

        ],

      },

      {

        arma: 'Maestría de Lanza (Lance Mastery)',

        rol: 'Atacante',

        elemento: 'Fuego',

        habilidades: [

          {

            tipo: 'Ataque normal',

            nombre: 'Light of Karmic Fire',

            meta: '6 golpes · Daño 159% · Medidor +7 · Magia +3',

            descripcion: 'Inflige 159% del Ataque. Golpear 10 veces a un enemigo sin Velo Oscuro reinicia el CD de Habilidad normal. 1.er: 23%, 2.º: 25%, 3.º: 42%, 4.º: 69%.',

          },

          {

            tipo: 'Habilidad normal',

            nombre: 'Demonic Reach',

            meta: 'CD 20 s · 1 golpe · Daño 249% · Coste 160 T·140 M',

            descripcion: 'Inflige 249% del Ataque y aplica Velo Oscuro por 15 s (máx. 10). Velo Oscuro: -1% Prob. Bloqueo y +5% daño de Fuego contra ataques de Melascula.',

          },

          {

            tipo: 'Ataque especial',

            nombre: 'Hellgate Breach',

            meta: 'CD 15 s · 1 golpe · Daño 68% · Coste 55 T·24 M',

            descripcion: 'Inflige 68% del Ataque hasta un 340%. Cada golpe contra Estallido de Fuego activo aumenta el Ataque de Fuego en 500 por 12 s (máx. 10 veces).',

          },

          {

            tipo: 'Definitiva',

            nombre: 'Ring of Repose',

            meta: 'CD 10 s · 1 golpe · Daño 45% · Cargas 2',

            descripcion: 'Otorga Muda por 10 s, reinicia el CD del Ataque especial y lo reduce un 95% por 9 s; inflige 45% del Ataque hasta un 540%. Muda: +20% daño adicional del daño infligido.',

          },

          {

            tipo: 'Habilidad de relevo',

            nombre: 'Infernal Grip',

            meta: '1 golpe · Daño 135% · Coste 225 M',

            descripcion: 'Ataque de relevo con lanza de Fuego.',

          },

          {

            tipo: 'Pasiva',

            nombre: 'Mark of the Vengeful Spirit',

            meta: '1 golpe',

            descripcion: 'Cada golpe a un objetivo con Velo Oscuro aplica +1 acumulación extra por 15 s (máx. 10). Al atacar objetivos con Velo Oscuro, +5% Daño Crítico y +4% Ataque de Fuego por acumulación.',

          },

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

    historia: 'Dueño de la taberna móvil <Boar Hat> y líder de <Los Siete Pecados Capitales>, buscados por intentar derrocar al reino. Viaja junto a Elizabeth, tercera princesa de Liones, en busca de los demás miembros dispersos por la tierra.',

    maestrias: [

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Atacante',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dark Slash', meta: '8 golpes · Daño 160% · Medidor +11 · Magia +4', descripcion: 'Ataque básico con espada larga de Oscuridad.' },

          { tipo: 'Habilidad normal', nombre: 'Chain Attack', meta: 'CD 27 s · 6 golpes · Daño 286% · Coste 197 T·173 M', descripcion: 'Inflige 286% del Ataque. Cada golpe contra Estallido de Oscuridad activo reduce el CD en 2 s por cada acumulación de Prisa.' },

          { tipo: 'Ataque especial', nombre: 'Abyssal Dash', meta: 'CD 17 s · 2 golpes · Daño 93% · Coste 133 T·57 M', descripcion: 'Otorga Prisa por 7 s e inflige 93% del Ataque. Reinicia el CD al atacar un objetivo con Estallido de Oscuridad. Prisa: +25% daño de Speed Master y +15% ATQ de Oscuridad (máx. 2).' },

          { tipo: 'Definitiva', nombre: 'Blazing Cross', meta: 'CD 10 s · 3 golpes · Daño 449% · Cargas 3', descripcion: 'Inflige 449% del Ataque (+100% vs Estallido de Oscuridad; el golpe final elimina Estallido de Oscuridad). Combinado basado en su Definitiva aplica Apertura por 20 s (+50% daño de Speed Master recibido).' },

          { tipo: 'Habilidad de relevo', nombre: 'Dark Force', meta: '1 golpe · Daño 133% · Coste 225 M', descripcion: 'Ataque de relevo con espada larga.' },

          { tipo: 'Pasiva', nombre: 'Speed Master', meta: '1 golpe · Daño 200%', descripcion: 'Reduce la duración de Estallido de Oscuridad en 2 s e inflige 200% adicional del Ataque al acertar la Habilidad normal contra Estallido de Oscuridad.' },

        ],

      },

      {

        arma: 'Maestría de Hacha (Axe Mastery)',

        rol: 'Atacante',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dark Axe', meta: '5 golpes · Daño 164% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con hacha de Oscuridad.' },

          { tipo: 'Habilidad normal', nombre: 'Circle Slash', meta: 'CD 22 s · 2 golpes · Daño 184% · Coste 205 T·180 M', descripcion: 'Se teletransporta tras un enemigo con Energía Demoníaca en un radio de 24 m e inflige 184% del Ataque. Golpearlo reinicia el CD de Habilidad normal y consume su Energía Demoníaca.' },

          { tipo: 'Ataque especial', nombre: 'Abyssal Power Smash', meta: '2 golpes · Daño 140% · Coste 152 T·65 M', descripcion: 'Inflige 140% / 302% del Ataque según carga. Cada proyectil oscuro aplica Energía Demoníaca por 10 s (120% ATQ al eliminarse).' },

          { tipo: 'Definitiva', nombre: "Demon's Fighting Spirit", meta: 'CD 10 s · 1 golpe · Daño 407% · Cargas 3', descripcion: 'Inflige 407% del Ataque. Reinicia todos los enfriamientos si tiene 3 o más acumulaciones de Liberación Infernal.' },

          { tipo: 'Habilidad de relevo', nombre: 'Power Arc', meta: '5 golpes · Daño 134% · Coste 225 M', descripcion: 'Inflige 134% del Ataque y aplica Energía Demoníaca (120% ATQ al eliminarse).' },

          { tipo: 'Pasiva', nombre: 'Strike Master', meta: '1 golpe · Daño 120%', descripcion: 'Aplicar Energía Demoníaca sobre un objetivo que ya la tiene la elimina al instante (120% ATQ) y otorga Liberación Infernal por 10 s (máx. 3; +30% daño de Oscuridad).' },

        ],

      },

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Atacante',

        elemento: 'Oscuridad',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dark Dual Slash', meta: '13 golpes · Daño 162% · Medidor +12 · Magia +4', descripcion: 'Inflige 162% del Ataque. Con Poder Demoníaco activo, cada golpe reduce el CD de Habilidad normal en 1 s. 1.er: 24%, 2.º: 26%, 3.º: 43%, 4.º: 69%.' },

          { tipo: 'Habilidad normal', nombre: 'Burning Slash', meta: 'CD 32 s · 6 golpes · Daño 267% · Coste 195 T·171 M', descripcion: 'Inflige 267% del Ataque + 200% ATQ en área con el golpe final; si Poder Demoníaco está activo, cura 90% del Ataque.' },

          { tipo: 'Ataque especial', nombre: 'Dark Rapid Slash', meta: 'CD 20 s · 3 golpes · Daño 160% · Coste 94 T·40 M', descripcion: 'Inflige 160% del Ataque. Con Poder Demoníaco activo, cada golpe aumenta la duración de Estallido de Oscuridad en 3 s.' },

          { tipo: 'Definitiva', nombre: 'X Slash - Flurry', meta: 'CD 10 s · 10 golpes · Daño 411% · Cargas 3', descripcion: 'Inflige 411% del Ataque. Cada golpe contra Fuego Infernal consume 1 acumulación (+15% daño); crítico en el golpe final si consume al menos 1. Combinado base consume Magia (+30% daño por punto por 10 s).' },

          { tipo: 'Habilidad de relevo', nombre: 'X Slash', meta: '2 golpes · Daño 132% · Coste 225 M', descripcion: 'Ataque de relevo con espadas dobles.' },

          { tipo: 'Pasiva', nombre: 'Spirit Master', meta: '1 golpe · Daño 20%', descripcion: 'Otorga Poder Demoníaco por 20 s tras 5 golpes contra Estallido de Oscuridad (20% ATQ cada 0.5 s + Fuego Infernal 10 s; +100% daño con Fuego Infernal al máx., máx. 10: -3% Res. Crít. y -50% DEF crítica).' },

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

    pasivaAventura: { nombre: 'Elemental Harmony', descripcion: 'Dispara un proyectil infundido con el poder de 5 elementos (Fuego, Viento, Rayo, Tierra y Frío), controlable manualmente hacia su objetivo.' },

    historia: 'Miembro de <Los Siete Pecados Capitales> que porta la marca de la Gula. Aunque posee vasto conocimiento, su sed de aprender es insaciable y no se detendrá ante ningún desafío para encontrar las respuestas que busca.',

    maestrias: [

      {

        arma: 'Maestría de Grimorio (Grimoire Mastery)',

        rol: 'Atacante',

        elemento: 'Hielo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Spatial Freeze', meta: '6 golpes · Daño 150% · Medidor +14 · Magia +5', descripcion: 'Ataque básico con grimorio de Hielo.' },

          { tipo: 'Habilidad normal', nombre: 'Frost Seed', meta: 'CD 25 s · 1 golpe · Coste 195 T·171 M', descripcion: '22% ATQ cada 0.5 s por 5 s y aplica Marcas de Escarcha por 10 s. Al máx., +10% ATQ de Frío por 20 s. Marca de Escarcha: +150 Relevo (CD 3 s); con Relevo al máx., 300% ATQ extra (se elimina tras 3 activaciones).' },

          { tipo: 'Ataque especial', nombre: 'Cold Intellect', meta: 'CD 8 s · 1 golpe · Coste 60 T·26 M', descripcion: '50% ATQ y reemplaza básicos por Perforación Glacial por 6 s (6% ATQ hasta 312%; 15 golpes Congelan 6 s; 8 golpes +1 Marca de Escarcha, máx. 4). Congelar: +80% daño recibido al golpear con habilidad y se elimina.' },

          { tipo: 'Definitiva', nombre: 'Iceberg Descent', meta: 'CD 10 s · 2 golpes · Daño 394% · Cargas 2', descripcion: '+50% Daño Crítico por 15 s e inflige 394% ATQ. Con Combinado base en su Definitiva, cada golpe no físico añade 10% ATQ, +50% Daño Crítico por 15 s y +1 Punto de Relevo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Frost Sweep', meta: '1 golpe · Daño 150% · Coste 225 M', descripcion: 'Inflige 150% ATQ (+30% daño por cada Marca de Escarcha).' },

          { tipo: 'Pasiva', nombre: 'Infinite Frost', meta: '1 golpe · Daño 40%', descripcion: 'Básicos de todo el equipo aplican Marca de Escarcha 10 s (máx. 4); al aplicar la 1.ª, +40% ATQ de Frío por 15 s y +50% daño vs objetivos marcados.' },

        ],

      },

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Ruptor',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Ignition Calculation', meta: '4 golpes · Daño 96% · Medidor +12 · Magia +4', descripcion: 'Ataque básico con bastón de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Seeking Crimson', meta: 'CD 16.5 s · 1 golpe · Coste 117 T·92 M', descripcion: 'Zona rastreadora por 12 s (5% ATQ cada 0.3 s); cada golpe -1% Resistencia a Fuego por 30 s (máx. 30) y +1 + 0.1% ATQ a Medidor de Estallido (máx. 20).' },

          { tipo: 'Ataque especial', nombre: 'Illusory Heat', meta: 'CD 9.4 s · 2 golpes · Coste 59 T·23 M', descripcion: 'Señuelo por 5 s que Provoca y reduce Resistencia a Estallido de Fuego un 20% por 30 s cada 1 s; al expirar explota por 100% ATQ.' },

          { tipo: 'Definitiva', nombre: 'Celestial Collapse', meta: 'CD 10 s · 2 golpes · Daño 196% · Cargas 3', descripcion: '196% ATQ inicial + 8% ATQ/s por 10 s; vs Estallido de Fuego, +10% daño por debilidad de Fuego. Combinado base restaura 100 Magia/s por 10 s (+10% ATQ en golpes no físicos).' },

          { tipo: 'Habilidad de relevo', nombre: 'Infinite Deployment', meta: '7 golpes · Daño 86% · Coste 175 M', descripcion: 'Ataque de relevo con bastón.' },

          { tipo: 'Pasiva', nombre: 'Core Ignition', meta: '1 golpe', descripcion: 'Al activar Estallido de Fuego, Habilidad normal y Ataque especial pasan a Definitiva sin coste de Magia por 10 s (CD 10 s; 1 uso, sin Combinado, +100% daño vs Estallido de Fuego).' },

        ],

      },

      {

        arma: 'Maestría de Varita (Wand Mastery)',

        rol: 'Atacante',

        elemento: 'Rayo',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Electrostream', meta: '8 golpes · Daño 154% · Medidor +14 · Magia +5', descripcion: 'Inflige 154% ATQ; cada golpe vs Estallido de Rayo reduce el CD de Habilidad normal en 1 s. 1.er: 23%, 2.º: 25%, 3.º: 39%, 4.º: 67%.' },

          { tipo: 'Habilidad normal', nombre: 'Judgment of Thunder', meta: 'CD 19.9 s · 1 golpe · Daño 159% · Coste 160 T·140 M', descripcion: '159% ATQ; 2 usos en 7 s convierten la Habilidad normal en Juicio Divino por 5 s (329% ATQ; el golpe final reduce CD en 5 s).' },

          { tipo: 'Ataque especial', nombre: 'Electromagnetic Field', meta: 'CD 16.5 s · 1 golpe · Coste 111 T·48 M', descripcion: 'Inmune a Reacciones; 16% ATQ cada 0.5 s por 5 s. Cada golpe -1 s CD de Habilidad normal y +10% daño de Habilidad normal por 20 s (máx. 5).' },

          { tipo: 'Definitiva', nombre: 'Plasma Dome: Overload', meta: 'CD 10 s · 2 golpes · Daño 406% · Cargas 2', descripcion: '406% ATQ. Combinado base otorga +20% ATQ Elemental del ATQ (máx. 5000) por 10 s y +10% ATQ en golpes no físicos.' },

          { tipo: 'Habilidad de relevo', nombre: 'Lightning Ray', meta: '1 golpe · Daño 124% · Coste 225 M', descripcion: 'Ataque de relevo con varita.' },

          { tipo: 'Pasiva', nombre: 'Circuit Break', meta: '1 golpe', descripcion: 'Combinado base otorga Sobrecarga por 25 s (+50% daño de Rayo); con Sobrecarga, Juicio de Trueno aplica Vulnerable por 10 s (+30% Ruptura de Defensa).' },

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

    historia: 'Apóstol del 「Abyss」 que sigue a Sarasik. Posee la habilidad de controlar los sentidos de un objetivo para hacerle caer en cualquier ilusión que desee. Actúa según las órdenes de Sarasik, aunque conserva un lado salvaje.',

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

    nombre: 'Slader',

    imagen: 'Slader.webp',

    rol: 'Atacante / Soporte / Ruptor',

    elemento: 'Fuego / Físico',

    arma: 'Espadón / Hacha / Nunchakus',

    rareza: 'SR',

    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },

    pasivaAventura: {

      nombre: 'Erase Presence',

      descripcion: 'Reinicia el aggro de los enemigos normales y evita que vuelvan a generar aggro mientras se usa Aguante.',

    },

    historia: 'Antiguo capitán de <Roars of Dawn>, una orden de caballeros que sirvió directamente bajo el rey. Guarda lealtad inquebrantable al antiguo rey Bartra y actúa conforme a su voluntad.',

    maestrias: [

      {

        arma: 'Maestría de Espadón (Greatsword Mastery)',

        rol: 'Atacante',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Giant Sword', meta: '7 golpes · Daño 143% · Medidor +20 · Magia +7', descripcion: 'Ataque básico con espadón de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Power Drop', meta: 'CD 12 s · 5 golpes · Daño 278% · Coste 133 T·116 M', descripcion: 'Inflige daño igual al 278% del Ataque. Aumenta el daño infligido a enemigos Aturdidos en un 20%.' },

          { tipo: 'Ataque especial', nombre: 'Finishing Strike', meta: 'CD 7.5 s · 3 golpes · Daño 186% · Coste 152 T·66 M', descripcion: 'Inflige daño igual al 186% del Ataque.' },

          { tipo: 'Definitiva', nombre: 'Power Smite', meta: 'CD 10 s · 2 golpes · Daño 416% · Cargas 3', descripcion: 'Inflige daño igual al 416% del Ataque. Si el enemigo tiene Estallido de Fuego activado, queda Aturdido durante 5 s.' },

          { tipo: 'Habilidad de relevo', nombre: 'Strike', meta: '1 golpe · Daño 118% · Coste 225 M', descripcion: 'Ataque de relevo con espadón de Fuego.' },

          { tipo: 'Pasiva', nombre: 'Burning Flame', meta: '1 golpe · Daño 15%', descripcion: 'Atacar a un enemigo con Estallido de Fuego activado aumenta el daño en un 15% y potencia el Ataque especial durante 10 s para infligir daño igual al 242% del Ataque.' },

        ],

      },

      {

        arma: 'Maestría de Hacha (Axe Mastery)',

        rol: 'Soporte',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Axe Swing', meta: '5 golpes · Daño 51% · Medidor +30 · Magia +6', descripcion: 'Ataque básico con hacha de atributo Físico.' },

          { tipo: 'Habilidad normal', nombre: 'Axe Charge', meta: 'CD 12 s · 2 golpes · Daño 121% · Coste 417 T·181 M', descripcion: 'Inflige daño igual al 121% del Ataque y otorga al héroe Sangrado Potenciado durante 20 s (aumenta el daño de Sangrado infligido en un 20%).' },

          { tipo: 'Ataque especial', nombre: 'Charged Strike', meta: '1 golpe · Daño 64%', descripcion: 'Inflige 64% / 110% del Ataque según el nivel de carga y aplica Sangrado durante 20 s. A carga máxima reduce la Resistencia Crítica del enemigo en un 20% por 30 s (Sangrado: daño de Viento del 10%/s, -20% Eficiencia de Curación, -6% adicional al acertar crítico, máx. 10).' },

          { tipo: 'Definitiva', nombre: 'Bloody Arc', meta: 'CD 10 s · 5 golpes · Daño 190% · Cargas 3', descripcion: 'Inflige daño igual al 190% del Ataque. El golpe final es crítico y aplica Herida Profunda durante 15 s si el enemigo está Sangrando (+25% daño recibido).' },

          { tipo: 'Habilidad de relevo', nombre: 'Axe Slash', meta: '3 golpes · Daño 63% · Coste 350 M', descripcion: 'Ataque de relevo con hacha.' },

          { tipo: 'Pasiva', nombre: 'Bloodstain', meta: '1 golpe · Daño 30%', descripcion: 'Cuando un héroe aliado ataca a un enemigo Sangrando, su Daño Crítico aumenta en un 30%.' },

        ],

      },

      {

        arma: 'Maestría de Nunchakus (Nunchaku Mastery)',

        rol: 'Ruptor',

        elemento: 'Físico',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Triple Swing', meta: '4 golpes · Daño 102% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con nunchakus de atributo Físico.' },

          { tipo: 'Habilidad normal', nombre: 'Chain Thrust', meta: 'CD 16.2 s · 4 golpes · Daño 171% · Coste 140 T·111 M', descripcion: 'Inflige daño igual al 171% del Ataque. Además aumenta el Medidor de Estallido en 30 cada vez que golpea a un enemigo Aturdido.' },

          { tipo: 'Ataque especial', nombre: 'Chain Stab', meta: 'CD 10.5 s · 1 golpe · Daño 93% · Coste 81 T·31 M', descripcion: 'Inflige daño igual al 93% del Ataque y Aturde durante 5 s.' },

          { tipo: 'Definitiva', nombre: 'Iron Fury', meta: 'CD 10 s · 1 golpe · Daño 252% · Cargas 3', descripcion: 'Aumenta el daño de Habilidad de relevo de todos los héroes aliados en un 40% por 30 s y luego inflige daño igual al 252% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Blade Wave', meta: '1 golpe · Daño 86% · Coste 175 M', descripcion: 'Inflige daño igual al 86% del Ataque. Aumenta el Medidor de Estallido en 100 al atacar enemigos Aturdidos.' },

          { tipo: 'Pasiva', nombre: 'Roaring Mask', meta: '1 golpe', descripcion: 'Restaura 2 Puntos de Relevo cuando el héroe activa un Estallido.' },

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

    pasivaAventura: {

      nombre: 'Vines of the Sacred Tree',

      descripcion: 'Invoca lianas sagradas para moverse rápidamente una distancia determinada.',

    },

    historia: 'La séptima hija de King, el Rey de las Hadas, y Diane, la Reina Gigante. Incapaz de resistir su anhelo y curiosidad por el mundo exterior, dejó el Bosque del Rey Hada para viajar al Reino de Liones. Aunque su audacia puede causar malentendidos, posee un corazón cálido y amable.',

    maestrias: [

      {

        arma: 'Maestría de Grimorio (Grimoire Mastery)',

        rol: 'Soporte',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Fire Bolt', meta: '10 golpes · Daño 62% · Medidor +57 · Magia +12', descripcion: 'Inflige 62% del Ataque (1.er: 10%, 2.º: 11%, 3.º: 16%, 4.º: 25%). Los Ataques normales potenciados infligen 95% del Ataque (1.er: 14%, 2.º: 15%, 3.º: 24%, 4.º: 42%).' },

          { tipo: 'Habilidad normal', nombre: 'Fire Ejection', meta: 'CD 20.8 s · 10 golpes · Daño 350% · Coste 618 T·268 M', descripcion: 'Inflige 350% del Ataque mientras se mantiene la postura y reduce la Resistencia al Fuego del enemigo un 15% por 40 s. Usarla de nuevo cancela la postura por 86% ATQ. +10% daño cada 5 golpes contra Combustión (máx. 15).' },

          { tipo: 'Ataque especial', nombre: 'Lion Beam', meta: 'CD 15 s · 1 golpe · Coste 381 T·81 M', descripcion: 'Potencia los Ataques normales por 10 s (233% ATQ; 1.er: 34%, 2.º: 37%, 3.º: 61%, 4.º: 101%) y aplica Combustión por 20 s con cada golpe (-20% ATQ).' },

          { tipo: 'Definitiva', nombre: 'Dragon Breath', meta: 'CD 10 s · 2 golpes · Daño 180% · Cargas 2', descripcion: 'Inflige 180% del Ataque. Aumenta el daño infligido a enemigos afectados por Combustión en un 20%.' },

          { tipo: 'Habilidad de relevo', nombre: 'Fire Strike', meta: '1 golpe · Daño 65% · Coste 350 M', descripcion: 'Ataque de relevo con grimorio de Fuego.' },

          { tipo: 'Pasiva', nombre: 'Blessing of the Spirits: Dragon', meta: '1 golpe · Daño 8%', descripcion: 'Cuando un héroe aliado ataca a un enemigo con Resistencia al Fuego reducida, su Probabilidad Crítica aumenta en un 8%.' },

        ],

      },

      {

        arma: 'Maestría de Varita (Wand Mastery)',

        rol: 'Guardián',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Fairy Flame', meta: '5 golpes · Daño 110% · Medidor +33 · Magia +15', descripcion: 'Ataque básico con varita de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Healing Fox', meta: 'CD 28 s · 1 golpe · Coste 565 T·666 M', descripcion: 'Restaura los PS de los aliados en rango en un 0.35% de PS máx. + 14% del Ataque cada 0.7 s durante 10 s.' },

          { tipo: 'Ataque especial', nombre: 'Bear Embrace', meta: '1 golpe', descripcion: 'Por cada 1 s que el héroe mantenga la postura, la Defensa de todos los aliados aumenta en un 5% durante 40 s (máx. 3 veces).' },

          { tipo: 'Definitiva', nombre: 'Burning Lion', meta: 'CD 10 s · 1 golpe · Daño 227% · Cargas 2', descripcion: 'Inflige 227% del Ataque y aplica Quemadura por 20 s (máx. 5; daño de Fuego del 3% ATQ/s y -0.15% DEF por activación, máx. 100).' },

          { tipo: 'Habilidad de relevo', nombre: 'Fire Mist', meta: '1 golpe · Daño 72% · Coste 650 M', descripcion: 'Ataque de relevo con varita de Fuego.' },

          { tipo: 'Pasiva', nombre: 'Blessing of the Spirits: Fox', meta: '1 golpe · Daño 30%', descripcion: 'Usar la Habilidad de relevo restaura un 15% de PS si los PS restantes son del 30% o menos (CD: 60 s).' },

        ],

      },

      {

        arma: 'Maestría de Bastón (Staff Mastery)',

        rol: 'Soporte',

        elemento: 'Tierra',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Shooting Star', meta: '6 golpes · Daño 74% · Medidor +54 · Magia +12', descripcion: 'Ataque básico con bastón de Tierra.' },

          { tipo: 'Habilidad normal', nombre: 'Summon: Sheep', meta: 'CD 25 s · 1 golpe · Daño 138% · Coste 646 T·279 M', descripcion: 'Inflige 138% del Ataque y crea 5 Lanas alrededor. Aumenta el Medidor de Estallido de los enemigos que pisan Lana en 100 e inflige daño igual al 20% de la Defensa.' },

          { tipo: 'Ataque especial', nombre: 'Celestial Bloom', meta: 'CD 10.2 s · 1 golpe · Coste 290 T·62 M', descripcion: 'Durante 5 s, cada 1 s aumenta el daño de Tierra de los aliados en rango en un 3% durante 40 s (máx. 5 veces).' },

          { tipo: 'Definitiva', nombre: 'Bear Landing', meta: 'CD 10 s · 1 golpe · Daño 161% · Cargas 2', descripcion: 'Inflige 161% del Ataque. Atacar a un enemigo con Estallido de Tierra activado inflige daño adicional igual al 80% de la Defensa.' },

          { tipo: 'Habilidad de relevo', nombre: 'Earth Circle', meta: '1 golpe · Daño 62% · Coste 350 M', descripcion: 'Ataque de relevo con bastón de Tierra.' },

          { tipo: 'Pasiva', nombre: 'Blessing of the Spirits: Bear', meta: '1 golpe', descripcion: 'Aumenta la Defensa de todos los héroes aliados en un 25% durante 40 s cuando un aliado activa Estallido de Tierra.' },

        ],

      },

    ],

  },

  {

    id: 'tristan',

    nombre: 'Tristan',

    imagen: 'Tristan.webp',

    rol: 'Ruptor / Atacante',

    elemento: 'Fuego / Viento',

    arma: 'Espadas dobles / Espadón / Espada larga',

    rareza: 'SR',

    stats: { hp: '1,200', atk: '200', def: '160', spd: '500', accuracy: '50', block: '30', crit: '5' },

    pasivaAventura: {

      nombre: 'Control Locus Stone',

      descripcion: 'Controla Piedras Locus, las cuales están cargadas con poder místico.',

    },

    historia: 'El hijo de Meliodas y Elizabeth, y príncipe del Reino de Liones. Admira y toma como ejemplo a <Los Siete Pecados Capitales>. Aunque por naturaleza es educado y cauteloso, afrontará cualquier peligro si significa proteger a quienes le importan.',

    maestrias: [

      {

        arma: 'Maestría de Espadas dobles (Dual Swords Mastery)',

        rol: 'Ruptor',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Dual Flame Slash', meta: '9 golpes · Daño 111% · Medidor +10 · Magia +3', descripcion: 'Ataque básico con espadas dobles de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Vertical Slice', meta: 'CD 16.2 s · 3 golpes · Daño 200% · Coste 140 T·111 M', descripcion: 'Inflige 200% del Ataque. Además aumenta el Medidor de Estallido en 200 si la Resistencia al Fuego del enemigo está reducida.' },

          { tipo: 'Ataque especial', nombre: 'Dual Inferno Slash', meta: 'CD 7.8 s · 1 golpe · Daño 91% · Coste 67 T·26 M', descripcion: 'Inflige 91% del Ataque y reduce la Resistencia al Fuego del enemigo en un 10% durante 30 s.' },

          { tipo: 'Definitiva', nombre: 'Rain of Fire', meta: 'CD 10 s · 2 golpes · Daño 241% · Cargas 2', descripcion: 'Aumenta la Eficiencia de Estallido de Fuego del héroe en un 30% por 20 s y luego inflige daño igual al 241% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Burning Blow', meta: '2 golpes · Daño 87% · Coste 175 M', descripcion: 'Ataque de relevo con espadas dobles de Fuego.' },

          { tipo: 'Pasiva', nombre: 'Vigorous Spirit', meta: '1 golpe', descripcion: 'Aumenta el daño de Fuego de todos los aliados en un 5% por 30 s cuando un aliado activa Estallido de Fuego (máx. 5 veces).' },

        ],

      },

      {

        arma: 'Maestría de Espadón (Greatsword Mastery)',

        rol: 'Atacante',

        elemento: 'Fuego',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Flame Sword', meta: '5 golpes · Daño 162% · Medidor +22 · Magia +7', descripcion: 'Ataque básico con espadón de Fuego.' },

          { tipo: 'Habilidad normal', nombre: 'Punisher', meta: 'CD 12 s · 1 golpe · Daño 275% · Coste 133 T·116 M', descripcion: 'Inflige 275% del Ataque y luego elimina Ascua (Ember) de sí mismo.' },

          { tipo: 'Ataque especial', nombre: 'Infinite Fire Slash', meta: '1 golpe · Daño 8%', descripcion: 'Inflige 8% del Ataque a enemigos cercanos mientras se mantiene la postura y 81% con el golpe final. 50% de probabilidad de obtener 1 acumulación de Ascua por 10 s con cada golpe (máx. 10; Ascua: +2% daño de Habilidad normal y +3% daño de Definitiva).' },

          { tipo: 'Definitiva', nombre: 'Severing Cut', meta: 'CD 10 s · 5 golpes · Daño 405% · Cargas 3', descripcion: 'Inflige 405% / 435% / 467% del Ataque según el nivel de carga y luego elimina Ascua de sí mismo.' },

          { tipo: 'Habilidad de relevo', nombre: 'Surprise Attack', meta: '1 golpe · Daño 137% · Coste 225 M', descripcion: 'Ataque de relevo con espadón de Fuego.' },

          { tipo: 'Pasiva', nombre: 'Sense of Justice', meta: '1 golpe', descripcion: 'Cada vez que el Ataque especial golpea, la Probabilidad Crítica del héroe aumenta en un 1% durante 10 s (máx. 20 veces).' },

        ],

      },

      {

        arma: 'Maestría de Espada larga (Longsword Mastery)',

        rol: 'Ruptor',

        elemento: 'Viento',

        habilidades: [

          { tipo: 'Ataque normal', nombre: 'Wind Sword', meta: '5 golpes · Daño 106% · Medidor +21 · Magia +7', descripcion: 'Ataque básico con espada larga de Viento.' },

          { tipo: 'Habilidad normal', nombre: 'Wind Thrust', meta: 'CD 17.9 s · 2 golpes · Daño 173% · Coste 151 T·119 M', descripcion: 'Inflige 173% del Ataque. Además aumenta el Medidor de Estallido en 200 si el enemigo está Sangrando.' },

          { tipo: 'Ataque especial', nombre: 'Storm Sword', meta: 'CD 9.3 s · 1 golpe · Daño 103% · Coste 75 T·29 M', descripcion: 'Inflige 103% del Ataque y aplica Sangrado durante 20 s (daño de Viento del 10%/s, -20% Eficiencia de Curación, -6% adicional al acertar crítico, máx. 10).' },

          { tipo: 'Definitiva', nombre: 'Blade Storm', meta: 'CD 10 s · 9 golpes · Daño 263% · Cargas 2', descripcion: 'Aumenta la Eficiencia de Estallido de Viento del héroe en un 30% por 20 s y luego inflige daño igual al 263% del Ataque.' },

          { tipo: 'Habilidad de relevo', nombre: 'Wind Strike', meta: '1 golpe · Daño 88% · Coste 175 M', descripcion: 'Ataque de relevo con espada larga de Viento.' },

          { tipo: 'Pasiva', nombre: 'Heightened Spirit', meta: '1 golpe', descripcion: 'Cuando el héroe activa Estallido de Viento, el daño de Viento de todos los aliados aumenta en un 15% por 30 s.' },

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
