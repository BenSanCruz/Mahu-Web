import { useMemo, useState } from "react";
import { BUILD_ELEMENTS, BUILD_ROLES, getSsrBuilds } from "../data/builds";

function AvatarWithFallback({ src, alt, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`build-avatar-fallback ${className}`} aria-label={alt}>
        {(alt || "?").slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export default function BuildsTab() {
  const ssrBuilds = useMemo(() => getSsrBuilds(), []);

  const [query, setQuery] = useState("");
  const [elementFilter, setElementFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(() => ssrBuilds[0]?.id ?? null);
  const [teamTab, setTeamTab] = useState("main");

  const filteredBuilds = useMemo(() => {
    const q = query.trim().toLowerCase();

    return ssrBuilds.filter((build) => {
      if (elementFilter !== "all" && build.element !== elementFilter) {
        return false;
      }
      if (roleFilter !== "all" && build.role !== roleFilter) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        build.name,
        build.variant,
        build.role,
        build.element,
        build.gear?.setName,
        build.engravedGear?.name,
        build.dupesPriority?.target,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [ssrBuilds, query, elementFilter, roleFilter]);

  const activeBuild =
    filteredBuilds.find((b) => b.id === selectedId) ?? filteredBuilds[0] ?? null;

  const activeTeam =
    teamTab === "alternatives"
      ? activeBuild?.teams?.alternatives ?? []
      : activeBuild?.teams?.main ?? [];

  const resetFilters = () => {
    setQuery("");
    setElementFilter("all");
    setRoleFilter("all");
  };

  return (
    <section className="builds-section" aria-label="Builds SSR">
      <header className="builds-header">
        <div>
          <h2>Builds (Solo SSR)</h2>
          <p className="builds-subtitle">
            Equipación, equipo grabado, potenciales y equipos recomendados al seleccionar un personaje.
          </p>
        </div>
        <span className="builds-count">
          {filteredBuilds.length} / {ssrBuilds.length} SSR
        </span>
      </header>

      <div className="builds-filters">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar personaje, set o grabado..."
          aria-label="Buscar build SSR"
        />

        <select
          value={elementFilter}
          onChange={(e) => setElementFilter(e.target.value)}
          aria-label="Filtrar por elemento"
        >
          <option value="all">Todos los elementos</option>
          {Object.entries(BUILD_ELEMENTS).map(([key, info]) => (
            <option key={key} value={key}>
              {info.label}
            </option>
          ))}
        </select>

        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          aria-label="Filtrar por rol"
        >
          <option value="all">Todos los roles</option>
          {BUILD_ROLES.map((role) => (
            <option key={role} value={role}>
              {role}
            </option>
          ))}
        </select>

        {(query || elementFilter !== "all" || roleFilter !== "all") && (
          <button type="button" onClick={resetFilters}>
            Limpiar
          </button>
        )}
      </div>

      {filteredBuilds.length === 0 ? (
        <p className="builds-empty">No hay builds SSR que coincidan con el filtro.</p>
      ) : (
        <div className="builds-grid">
          {filteredBuilds.map((build) => {
            const isSelected = activeBuild?.id === build.id;
            const elemLabel = BUILD_ELEMENTS[build.element]?.label ?? build.element;

            return (
              <button
                key={build.id}
                type="button"
                className={`build-card ${isSelected ? "is-active" : ""}`}
                onClick={() => {
                  setSelectedId(build.id);
                  setTeamTab("main");
                }}
              >
                <AvatarWithFallback
                  src={build.avatar}
                  alt={build.name}
                  className="build-card-avatar"
                />
                <div className="build-card-meta">
                  <strong>{build.name}</strong>
                  <span>{build.variant}</span>
                  <small>
                    {build.role} · {elemLabel}
                  </small>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {activeBuild && (
        <article className="build-detail">
          <div className="build-detail-top">
            <div className="build-detail-identity">
              <AvatarWithFallback
                src={activeBuild.avatar}
                alt={activeBuild.name}
                className="build-detail-avatar"
              />
              <div>
                <h3>
                  {activeBuild.name} — {activeBuild.variant}
                </h3>
                <p>
                  {activeBuild.rarity} · {activeBuild.role} ·{" "}
                  {BUILD_ELEMENTS[activeBuild.element]?.label ?? activeBuild.element}
                </p>
              </div>
            </div>

            {activeBuild.dupesPriority?.target && (
              <div className="build-dupe-badge">
                <span>Prioridad dupes</span>
                <strong>{activeBuild.dupesPriority.target}</strong>
              </div>
            )}
          </div>

          <div className="build-block">
            <h4>Equipación</h4>
            <p className="build-highlight">
              {activeBuild.gear?.setName}
              {activeBuild.gear?.level ? ` (Nv. ${activeBuild.gear.level})` : ""}
            </p>
            {Array.isArray(activeBuild.gear?.pieces) && activeBuild.gear.pieces.length > 0 && (
              <ul className="build-pieces">
                {activeBuild.gear.pieces.map((piece) => (
                  <li key={piece}>{piece}</li>
                ))}
              </ul>
            )}
            {activeBuild.gear?.notes && <p>{activeBuild.gear.notes}</p>}
            {activeBuild.gear?.scalingNote && (
              <p className="build-note-muted">{activeBuild.gear.scalingNote}</p>
            )}
          </div>

          <div className="build-block">
            <h4>Equipo grabado</h4>
            <p className="build-highlight">
              {activeBuild.engravedGear?.name}
              {activeBuild.engravedGear?.level
                ? ` (Nv. ${activeBuild.engravedGear.level})`
                : ""}
            </p>

            {Array.isArray(activeBuild.engravedGear?.transcendence) &&
              activeBuild.engravedGear.transcendence.length > 0 && (
                <div className="build-transcendence">
                  {activeBuild.engravedGear.transcendence.map((t) => (
                    <div key={t.step} className="build-trans-item">
                      <span>{t.step}</span>
                      <strong>{t.value}</strong>
                      <small>{t.label}</small>
                    </div>
                  ))}
                </div>
              )}

            {Array.isArray(activeBuild.engravedGear?.enchants) &&
              activeBuild.engravedGear.enchants.length > 0 && (
                <ol className="build-enchants">
                  {activeBuild.engravedGear.enchants.map((ench) => (
                    <li key={ench}>{ench}</li>
                  ))}
                </ol>
              )}

            {activeBuild.engravedGear?.notes && <p>{activeBuild.engravedGear.notes}</p>}
          </div>

          <div className="build-block">
            <h4>Dupes / Potenciales</h4>
            {activeBuild.dupesPriority?.summary && (
              <p>{activeBuild.dupesPriority.summary}</p>
            )}
            {activeBuild.dupesPriority?.breakpoints && (
              <p className="build-note-muted">{activeBuild.dupesPriority.breakpoints}</p>
            )}
          </div>

          <div className="build-block">
            <div className="build-team-header">
              <h4>Equipo recomendado</h4>
              <div className="build-team-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={teamTab === "main"}
                  className={teamTab === "main" ? "is-active" : ""}
                  onClick={() => setTeamTab("main")}
                >
                  Principal
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={teamTab === "alternatives"}
                  className={teamTab === "alternatives" ? "is-active" : ""}
                  onClick={() => setTeamTab("alternatives")}
                >
                  Alternativas
                </button>
              </div>
            </div>

            {activeTeam.length === 0 ? (
              <p className="build-note-muted">
                Sin alternativas registradas todavía para esta variante.
              </p>
            ) : (
              <div className="build-team-grid">
                {activeTeam.map((member) => (
                  <div key={`${member.name}-${member.role}`} className="build-member-card">
                    <div className="build-member-top">
                      <AvatarWithFallback
                        src={member.avatar}
                        alt={member.name}
                        className="build-member-avatar"
                      />
                      <div>
                        <strong>{member.name}</strong>
                        <span>{member.role}</span>
                      </div>
                    </div>
                    {member.weapon && (
                      <p>
                        <strong>Arma:</strong> {member.weapon}
                      </p>
                    )}
                    {member.altWeapon && (
                      <p>
                        <strong>Alternativa:</strong> {member.altWeapon}
                      </p>
                    )}
                    {member.set && (
                      <p>
                        <strong>Set:</strong> {member.set}
                      </p>
                    )}
                    {member.notes && <p className="build-note-muted">{member.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        </article>
      )}
    </section>
  );
}
