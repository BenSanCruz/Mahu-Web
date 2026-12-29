import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import './App.css'

const personajes = [
  {
    id: 'ban',
    nombre: 'Ban',
    imagen: 'Ban.webp',
    rol: 'Daño (DPS) / Soporte',
    elemento: 'Tierra / Oscuridad',
    arma: 'Espadón / Guanteletes / Nunchakus',
    rareza: 'SSR',
    historia: 'El Zorro de la Avaricia de los Siete Pecados Capitales, un bandido que obtuvo la inmortalidad y lucha por proteger a Elaine.',
  },
  {
    id: 'bug',
    nombre: 'Bug',
    imagen: 'Bug.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Tierra / Viento',
    arma: 'Por confirmar',
    rareza: 'SR',
    historia: 'Personaje de rareza SR incorporado al archivo de MAHU para Seven Deadly Sins: Origin.',
  },
  {
    id: 'clotho',
    nombre: 'Clotho',
    imagen: 'Clotho.webp',
    rol: 'Ruptor',
    elemento: 'Viento / Hielo',
    arma: 'Estoque / Grimorio',
    rareza: 'SSR',
    historia: 'Combatiente original de Seven Deadly Sins: Origin conocida por romper las defensas enemigas con agilidad y precisión.',
  },
  {
    id: 'daisy',
    nombre: 'Daisy',
    imagen: 'Daysi.webp',
    rol: 'Soporte',
    elemento: 'Viento / Trueno',
    arma: 'Varita / Grimorio',
    rareza: 'SSR',
    historia: 'Personaje original de Seven Deadly Sins: Origin que apoya a sus aliados con magia elemental y habilidades de fabricación.',
  },
  {
    id: 'derieri',
    nombre: 'Derieri',
    imagen: 'Derieri.webp',
    rol: 'Daño (DPS) / Soporte',
    elemento: 'Oscuridad / Fuego',
    arma: 'Guanteletes / Espadón / Hacha',
    rareza: 'SSR',
    historia: 'Miembro de los Diez Mandamientos portadora de la Pureza, una guerrera implacable que encadena golpes devastadores.',
  },
  {
    id: 'diane',
    nombre: 'Diane',
    imagen: 'Diane.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Tierra',
    arma: 'Hacha / Guanteletes / Nunchakus',
    rareza: 'SSR',
    historia: 'La Serpiente de la Envidia, guerrera del clan de los gigantes con gran conexión con la tierra y un fuerte vínculo con King.',
  },
  {
    id: 'drake',
    nombre: 'Drake',
    imagen: 'Drake.webp',
    rol: 'Daño (DPS) / Ruptor / Soporte',
    elemento: 'Trueno',
    arma: 'Espadón / Espada larga / Bastón',
    rareza: 'SSR',
    historia: 'Rey de los Draco en Seven Deadly Sins: Origin y hermano de Mannie, recordado por su sacrificio para proteger a su tribu.',
  },
  {
    id: 'dredrin',
    nombre: 'Dredrin',
    imagen: 'Dredrin.webp',
    rol: 'Ruptor / Daño (DPS)',
    elemento: 'Oscuridad / Tierra',
    arma: 'Por confirmar',
    rareza: 'SR',
    historia: 'Personaje SR añadido a la colección de MAHU para completar la plantilla de Seven Deadly Sins: Origin.',
  },
  {
    id: 'dreyfus',
    nombre: 'Dreyfus',
    imagen: 'Dreyfus.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Luz / Físico',
    arma: 'Espada larga / Escudo',
    rareza: 'SR',
    historia: 'Gran Caballero Sacro de Liones y padre de Griamore, veterano de combate con fuerte presencia defensiva.',
  },
  {
    id: 'elaine',
    nombre: 'Elaine',
    imagen: 'Elaine.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Viento / Tierra',
    arma: 'Varita / Grimorio',
    rareza: 'SSR',
    historia: 'Hermana menor del Rey Hada King y guardiana de la Fuente de la Juventud, ligada profundamente a la vida de Ban.',
  },
  {
    id: 'elizabeth',
    nombre: 'Elizabeth',
    imagen: 'Elizabeth.webp',
    rol: 'Ruptor / Soporte',
    elemento: 'Tierra / Luz / Viento',
    arma: 'Varita / Grimorio / Bastón',
    rareza: 'SSR',
    historia: 'Princesa de Liones y reencarnación de una antigua diosa, atrapada en una maldición eterna junto a su amado Meliodas.',
  },
  {
    id: 'escanor',
    nombre: 'Escanor',
    imagen: 'Escanor.webp',
    rol: 'Daño (DPS) / Soporte',
    elemento: 'Fuego',
    arma: 'Hacha / Escudo',
    rareza: 'SSR',
    historia: 'El León del Orgullo, cuyo poder se dispara bajo la luz del sol hasta convertirse en el guerrero más imponente.',
  },
  {
    id: 'estia',
    nombre: 'Estia',
    imagen: 'Estia.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Luz / Hielo',
    arma: 'Varita / Grimorio / Estoque',
    rareza: 'SSR',
    historia: 'Heroína de Seven Deadly Sins: Origin dedicada a sostener al equipo mediante magia de luz, hielo y ruptura elemental.',
  },
  {
    id: 'gilthunder',
    nombre: 'Gilthunder',
    imagen: 'Gilthunder.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Trueno',
    arma: 'Espada larga / Lanza',
    rareza: 'SR',
    historia: 'Caballero Sacro de Liones especializado en técnicas eléctricas rápidas y duelos de precisión.',
  },
  {
    id: 'gowther',
    nombre: 'Gowther',
    imagen: 'Gowther.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Físico / Trueno',
    arma: 'Grimorio / Varita',
    rareza: 'SSR',
    historia: 'La Cabra de la Lujuria, un muñeco mágico capaz de alterar los recuerdos y la mente en su búsqueda por comprender las emociones.',
  },
  {
    id: 'griamore',
    nombre: 'Griamore',
    imagen: 'Griamore.webp',
    rol: 'Soporte',
    elemento: 'Tierra / Luz',
    arma: 'Escudo / Espada',
    rareza: 'SR',
    historia: 'Caballero Sacro e hijo de Dreyfus, conocido por su magia de barrera y protección para el grupo.',
  },
  {
    id: 'guila',
    nombre: 'Guila',
    imagen: 'Guila.webp',
    rol: 'Ruptor / Daño (DPS) / Soporte',
    elemento: 'Fuego',
    arma: 'Lanza / Estoque / Escudo',
    rareza: 'SSR',
    historia: 'Caballero Sacro de Liones especializada en ataques explosivos de fuego, dispuesta a todo por proteger a su hermano menor.',
  },
  {
    id: 'hendrickson',
    nombre: 'Hendrickson',
    imagen: 'Hendrickson.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Oscuridad / Luz',
    arma: 'Bastón / Espada',
    rareza: 'SR',
    historia: 'Gran Caballero Sacro de Liones con profundo conocimiento de magia antigua y apoyo táctico.',
  },
  {
    id: 'howzer',
    nombre: 'Howzer',
    imagen: 'Howzer.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Viento',
    arma: 'Hacha / Lanza',
    rareza: 'SR',
    historia: 'Caballero Sacro de Liones de estilo directo, capaz de desatar tornados y golpes amplios.',
  },
  {
    id: 'jericho',
    nombre: 'Jericho',
    imagen: 'Jericho.webp',
    rol: 'Ruptor / Daño (DPS) / Soporte',
    elemento: 'Hielo',
    arma: 'Espadas dobles / Estoque / Lanza',
    rareza: 'SSR',
    historia: 'Aprendiz de Caballero Sacro que domina técnicas de hielo y combate veloz para demostrar su valía.',
  },
  {
    id: 'khala',
    nombre: 'Khala',
    imagen: 'Khala.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Tierra / Viento',
    arma: 'Guanteletes / Espadas dobles',
    rareza: 'SSR',
    historia: 'Personaje de Seven Deadly Sins: Origin enfocado en apoyar al grupo combinando agilidad de viento y fuerza de tierra.',
  },
  {
    id: 'king',
    nombre: 'King',
    imagen: 'King.webp',
    rol: 'Soporte / Ruptor / Daño (DPS)',
    elemento: 'Tierra / Luz / Físico',
    arma: 'Varita / Bastón / Grimorio',
    rareza: 'SSR',
    historia: 'El Oso de la Pereza y Rey de las Hadas, protector del Bosque del Rey Hada junto a su inseparable tesoro sagrado.',
  },
  {
    id: 'lancelot',
    nombre: 'Lancelot',
    imagen: 'Lancelot.webp',
    rol: 'Daño (DPS) / Soporte / Ruptor',
    elemento: 'Físico / Tierra / Luz',
    arma: 'Espada larga / Guanteletes / Bastón',
    rareza: 'SSR',
    historia: 'Hijo de Ban y Elaine, un joven prodigio con un talento de combate extraordinario que viaja por Britannia.',
  },
  {
    id: 'mannie',
    nombre: 'Mannie',
    imagen: 'Mannie.webp',
    rol: 'Daño (DPS) / Soporte / Ruptor',
    elemento: 'Hielo / Luz',
    arma: 'Espada larga / Bastón / Espadas dobles',
    rareza: 'SSR',
    historia: 'Sacerdotisa de la tribu Draco y hermana de Drake; tras su sacrificio, jura proteger y guiar a su pueblo.',
  },
  {
    id: 'melascula',
    nombre: 'Melascula',
    imagen: 'Melascula.webp',
    rol: 'Daño (DPS) / Soporte',
    elemento: 'Fuego / Oscuridad',
    arma: 'Lanza / Estoque / Espada y escudo',
    rareza: 'SSR',
    historia: 'Integrante de los Diez Mandamientos asociada al mandamiento de la Fe, conocida por su magia oscura y su vínculo con las almas.',
  },
  {
    id: 'meliodas',
    nombre: 'Meliodas',
    imagen: 'Meliodas.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Oscuridad',
    arma: 'Espada larga / Hacha / Espadas dobles',
    rareza: 'SSR',
    historia: 'Príncipe de los demonios e hijo del Rey Demonio, quien busca liberar de una maldición a su amada Elizabeth.',
  },
  {
    id: 'merlin',
    nombre: 'Merlin',
    imagen: 'Merlin.webp',
    rol: 'Daño (DPS) / Ruptor',
    elemento: 'Hielo / Trueno / Fuego',
    arma: 'Grimorio / Varita / Bastón',
    rareza: 'SSR',
    historia: 'El Jabalí de la Gula, la maga más grande de Britannia, famosa por su dominio arcano y su insaciable sed de conocimiento.',
  },
  {
    id: 'seranox',
    nombre: 'Seranox',
    imagen: 'Seranox.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Fuego / Hielo',
    arma: 'Grimorio / Nunchakus / Estoque',
    rareza: 'SSR',
    historia: 'Especialista original de Seven Deadly Sins: Origin que potencia equipos de fuego y controla el flujo de los estallidos.',
  },
  {
    id: 'slader',
    nombre: 'Slader',
    imagen: 'Slader.webp',
    rol: 'Ruptor / Soporte',
    elemento: 'Físico / Trueno',
    arma: 'Espada / Guanteletes',
    rareza: 'SR',
    historia: 'Exintegrante de los Dawn Roar y Caballero Sacro con técnicas de control y combate cercano.',
  },
  {
    id: 'tioreh',
    nombre: 'Tioreh',
    imagen: 'Tioreh.webp',
    rol: 'Soporte / Ruptor',
    elemento: 'Viento / Luz',
    arma: 'Por confirmar',
    rareza: 'SR',
    historia: 'Personaje SR agregado a la plantilla de MAHU para clasificar y registrar potenciales.',
  },
  {
    id: 'tristan',
    nombre: 'Tristan',
    imagen: 'Tristan.webp',
    rol: 'Daño (DPS) / Soporte',
    elemento: 'Luz / Oscuridad',
    arma: 'Espada larga / Grimorio',
    rareza: 'SR',
    historia: 'Hijo de Meliodas y Elizabeth, portador de un linaje dual que combina poder celestial y demoníaco.',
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
  // --- ENCICLOPEDIA DE PERSONAJES ---
  const [personajeActivo, setPersonajeActivo] = useState(0)

  function personajeAnterior() {
    setPersonajeActivo(actual =>
      (actual - 1 + personajes.length) % personajes.length
    )
  }

  function personajeSiguiente() {
    setPersonajeActivo(actual =>
      (actual + 1) % personajes.length
    )
  }

  // --- TIER MAKER ---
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

  // --- POTENCIALES DE LA ORDEN ---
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

  const personajesPotenciales = personajes.filter(personaje =>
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
                href="https://www.youtube.com/@Mahu-"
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

        {/* ENCICLOPEDIA CINEMATOGRÁFICA MAHU */}
        <section className="encyclopedia-section" id="personajes">
          <div className="encyclopedia-heading">
            <span>✦ ARCHIVO DE LEYENDAS ✦</span>
            <h2>Enciclopedia de personajes</h2>
            <p>
              Descubre a los héroes y leyendas de Seven Deadly Sins: Origin.
            </p>
          </div>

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
              <span>✦</span>
            </div>
          </div>

          <div className="cinematic-details-card">
            <div className="details-header">
              <span>✦ FICHA DEL PERSONAJE · {personajeActual.rareza}</span>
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

            <div className="details-lore">
              <small>HISTORIA Y RESEÑA</small>
              <p>{personajeActual.historia}</p>
            </div>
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

        {/* POTENCIALES DE LA ORDEN */}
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
