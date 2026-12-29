import { useEffect, useRef, useState } from 'react'
import html2canvas from 'html2canvas'
import './App.css'
import { personajes } from './data/personajes'

const YOUTUBE_URL = 'https://www.youtube.com/@Mahu-'

const niveles = [
  { id: 'S', nombre: 'NIVEL S', color: '#C9A45D' },
  { id: 'A', nombre: 'NIVEL A', color: '#9C75C9' },
  { id: 'B', nombre: 'NIVEL B', color: '#7165A8' },
  { id: 'C', nombre: 'NIVEL C', color: '#536C91' },
  { id: 'D', nombre: 'NIVEL D', color: '#72516F' },
]

const tituloInicial = 'Mi lista de niveles de Seven Deadly Sins: Origin'

function leerStorageJSON(clave, fallback) {
  try {
    const raw = localStorage.getItem(clave)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function guardarStorageSeguro(clave, valor) {
  try {
    localStorage.setItem(clave, typeof valor === 'string' ? valor : JSON.stringify(valor))
  } catch {
    // Ignorar errores de cuota o modo privado
  }
}

function App() {
  const [personajeActivo, setPersonajeActivo] = useState(0)
  const [maestriaActiva, setMaestriaActiva] = useState(0)
  const [buildPersonajeId, setBuildPersonajeId] = useState(personajes[0]?.id || '')
  const [buildMaestriaIdx, setBuildMaestriaIdx] = useState(0)
  const [notasBuilds, setNotasBuilds] = useState(() =>
    leerStorageJSON('mahu-builds-notas', {})
  )

  useEffect(() => {
    guardarStorageSeguro('mahu-builds-notas', notasBuilds)
  }, [notasBuilds])

  function seleccionarPersonaje(indice) {
    const normalizado = (indice + personajes.length) % personajes.length
    setPersonajeActivo(normalizado)
    setMaestriaActiva(0)
    setBuildPersonajeId(personajes[normalizado].id)
    setBuildMaestriaIdx(0)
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
  const [ubicaciones, setUbicaciones] = useState(() =>
    leerStorageJSON('mahu-ubicaciones', {})
  )
  const [historial, setHistorial] = useState([])
  const [creandoImagen, setCreandoImagen] = useState(false)
  const areaCapturaRef = useRef(null)

  const [nombreJugador, setNombreJugador] = useState(
    () => localStorage.getItem('mahu-nombre-orden') || ''
  )
  const [busquedaPotencial, setBusquedaPotencial] = useState('')
  const [potenciales, setPotenciales] = useState(() =>
    leerStorageJSON('mahu-potenciales', {})
  )
  const [creandoImagenPotenciales, setCreandoImagenPotenciales] = useState(false)
  const areaPotencialesRef = useRef(null)

  useEffect(() => {
    guardarStorageSeguro('mahu-ubicaciones', ubicaciones)
  }, [ubicaciones])

  useEffect(() => {
    guardarStorageSeguro('mahu-titulo', titulo)
  }, [titulo])

  useEffect(() => {
    guardarStorageSeguro('mahu-potenciales', potenciales)
  }, [potenciales])

  useEffect(() => {
    guardarStorageSeguro('mahu-nombre-orden', nombreJugador)
  }, [nombreJugador])

  useEffect(() => {
    function manejarTeclado(evento) {
      if ((evento.ctrlKey || evento.metaKey) && evento.key.toLowerCase() === 'z') {
        const tag = document.activeElement?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return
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

  const personajesValidos = personajes.filter(
    p => p && p.nombre && p.nombre.toLowerCase() !== 'bug'
  )

  const disponibles = personajesValidos.filter(
    personaje =>
      !ubicaciones[personaje.id] &&
      personaje.nombre.toLowerCase().includes(busqueda.toLowerCase())
  )

  const personajesPotenciales = personajesValidos.filter(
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

  const personajeActual = personajesValidos[personajeActivo] || personajesValidos[0]
  const maestriasActuales = personajeActual?.maestrias || []
  const maestriaSeleccionada = maestriasActuales[maestriaActiva] || maestriasActuales[0]
  const personajeBuild =
    personajesValidos.find(p => p.id === buildPersonajeId) || personajesValidos[0]
  const maestriasBuild = personajeBuild?.maestrias || []
  const maestriaBuild = maestriasBuild[buildMaestriaIdx] || maestriasBuild[0]
  const claveNotaBuild = `${personajeBuild?.id || ''}:${buildMaestriaIdx}`
  const potencialRegistrado = potenciales[personajeBuild?.id]

  return (
    <div className="mahu">
      <header className="navbar">
        <a className="logo" href="#inicio">
          MAHU<span>.</span>
        </a>
        <nav>
          <a href="#inicio">Inicio</a>
          <a href="#personajes">Personajes</a>
          <a href="#builds">Builds</a>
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
              <a href="#builds" className="secondary-button">
                Ver builds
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
                  <small> / {String(personajesValidos.length).padStart(2, '0')}</small>
                </strong>
              </div>

              <button
                type="button"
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
                type="button"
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
                    {maestriaSeleccionada.habilidades.map((skill, idx) => (
                      <div
                        key={`${maestriaSeleccionada.arma}-${skill.tipo}-${skill.nombre}-${idx}`}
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

        <section className="builds-section" id="builds">
          <div className="section-heading">
            <span>✦ GUÍAS Y CONFIGURACIÓN</span>
            <h2>Builds por maestría.</h2>
            <p>Conectadas a tu enciclopedia y a tu registro de Potenciales.</p>
          </div>

          <div className="builds-panel">
            <div className="builds-selector">
              {personajesValidos.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`build-char-chip ${p.id === personajeBuild?.id ? 'is-active' : ''}`}
                  onClick={() => {
                    setBuildPersonajeId(p.id)
                    setBuildMaestriaIdx(0)
                    setPersonajeActivo(idx)
                    setMaestriaActiva(0)
                  }}
                >
                  <img src={`/personajes/${p.imagen}`} alt={p.nombre} />
                  <span>{p.nombre}</span>
                </button>
              ))}
            </div>

            {personajeBuild && (
              <div className="builds-layout">
                <div className="builds-summary-card">
                  <div className="builds-char-head">
                    <img
                      src={`/personajes/${personajeBuild.imagen}`}
                      alt={personajeBuild.nombre}
                      className="builds-avatar"
                    />
                    <div>
                      <span className="editor-label">
                        {personajeBuild.rareza} ·{' '}
                        {potencialRegistrado ? `POTENCIAL P${potencialRegistrado}` : 'SIN POTENCIAL'}
                      </span>
                      <h3>{personajeBuild.nombre}</h3>
                      <p>{maestriaBuild?.arma || personajeBuild.arma}</p>
                    </div>
                  </div>

                  <div className="masteries-tabs">
                    {maestriasBuild.map((m, idx) => (
                      <button
                        key={m.arma}
                        type="button"
                        className={`mastery-tab ${idx === buildMaestriaIdx ? 'is-active' : ''}`}
                        onClick={() => setBuildMaestriaIdx(idx)}
                      >
                        <strong>{m.arma}</strong>
                        <span>{m.rol} · {m.elemento}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="builds-details-grid">
                  <div className="build-block">
                    <small>MAESTRÍA SELECCIONADA</small>
                    <p>
                      {maestriaBuild
                        ? `${maestriaBuild.arma} (${maestriaBuild.rol} · ${maestriaBuild.elemento})`
                        : personajeBuild.arma}
                    </p>
                  </div>

                  <div className="build-block build-notes-block">
                    <small>NOTAS DE EQUIPO / SET</small>
                    <textarea
                      className="build-notes-textarea"
                      rows={3}
                      value={notasBuilds[claveNotaBuild] || ''}
                      onChange={e =>
                        setNotasBuilds(prev => ({
                          ...prev,
                          [claveNotaBuild]: e.target.value,
                        }))
                      }
                      placeholder="Anota aquí tu set, compañeros o ajustes para esta maestría..."
                    />
                  </div>
                </div>
              </div>
            )}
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
                  type="button"
                  className="action-button"
                  onClick={volverAtras}
                  disabled={historial.length === 0}
                  title="Deshacer último movimiento (Ctrl + Z)"
                >
                  Atrás
                </button>
                <button type="button" className="reset-button" onClick={reiniciar}>
                  Reiniciar lista
                </button>
                <button
                  type="button"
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
                      {personajesValidos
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
                  {disponibles.length} disponibles de {personajesValidos.length}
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
                  type="button"
                  className="reset-button"
                  onClick={vaciarPlantillaPotenciales}
                >
                  Vaciar plantilla
                </button>
                <button
                  type="button"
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
                {personajesPotenciales.length === 0 && (
                  <p className="empty-message">
                    No se encontraron personajes para ese filtro.
                  </p>
                )}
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
