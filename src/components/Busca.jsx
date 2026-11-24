function Busca({ texto, genero, aoMudarTexto, aoMudarGenero, aoBuscar }) {
  return (
    <form className="busca" onSubmit={aoBuscar}>
      <div className="campo">
        <label htmlFor="texto">Buscar por nome</label>
        <input
          id="texto"
          type="search"
          value={texto}
          onChange={(e) => aoMudarTexto(e.target.value)}
          placeholder="Ex: Emily"
        />
      </div>
      <button type="submit">Buscar</button>
      <div className="campo">
        <label htmlFor="genero">Filtrar por gênero</label>
        <select id="genero" value={genero} onChange={(e) => aoMudarGenero(e.target.value)}>
          <option value="">Todos</option>
          <option value="female">Feminino</option>
          <option value="male">Masculino</option>
        </select>
      </div>
    </form>
  )
}

export default Busca
