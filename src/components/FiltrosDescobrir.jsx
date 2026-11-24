import { BAIRROS } from "../services/extrasService"

function FiltrosDescobrir({ filtros, cidades, aoMudar, aoLimpar }) {
  return (
    <details className="filtros">
      <summary>Filtros de busca</summary>
      <div className="filtros-campos">
        <div className="campo">
          <label htmlFor="distancia">Distância máxima: {filtros.distancia} km</label>
          <input
            id="distancia"
            type="range"
            min="1"
            max="30"
            value={filtros.distancia}
            onChange={(e) => aoMudar("distancia", Number(e.target.value))}
          />
        </div>
        <div className="campo">
          <label htmlFor="filtroCidade">Cidade</label>
          <input
            id="filtroCidade"
            list="cidades-filtro"
            value={filtros.cidade}
            onChange={(e) => aoMudar("cidade", e.target.value)}
            placeholder="Todas"
          />
          <datalist id="cidades-filtro">
            {cidades.map((c) => <option key={c} value={c} />)}
          </datalist>
        </div>
        <div className="campo">
          <label htmlFor="filtroBairro">Bairro</label>
          <select id="filtroBairro" value={filtros.bairro} onChange={(e) => aoMudar("bairro", e.target.value)}>
            <option value="">Todos</option>
            {BAIRROS.map((b) => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div className="campo">
          <label htmlFor="filtroSexualidade">Sexualidade</label>
          <select id="filtroSexualidade" value={filtros.sexualidade} onChange={(e) => aoMudar("sexualidade", e.target.value)}>
            <option value="">Todas</option>
            <option value="heterossexual">Heterossexual</option>
            <option value="homossexual">Homossexual</option>
            <option value="bissexual">Bissexual</option>
            <option value="pansexual">Pansexual</option>
          </select>
        </div>
        <div className="campo">
          <label htmlFor="idadeMin">Idade mínima</label>
          <input id="idadeMin" type="number" min="18" max="120" value={filtros.idadeMin} onChange={(e) => aoMudar("idadeMin", e.target.value)} />
        </div>
        <div className="campo">
          <label htmlFor="idadeMax">Idade máxima</label>
          <input id="idadeMax" type="number" min="18" max="120" value={filtros.idadeMax} onChange={(e) => aoMudar("idadeMax", e.target.value)} />
        </div>
      </div>
      <button type="button" onClick={aoLimpar}>Limpar filtros</button>
    </details>
  )
}

export default FiltrosDescobrir
