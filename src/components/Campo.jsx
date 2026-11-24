function Campo({ nome, rotulo, valor, aoMudar, erro, tipo, lista }) {
  return (
    <div className="campo">
      <label htmlFor={nome}>{rotulo}</label>
      <input
        id={nome}
        name={nome}
        type={tipo || "text"}
        list={lista}
        value={valor}
        onChange={aoMudar}
        aria-invalid={erro ? "true" : "false"}
      />
      {erro && <span className="erro-campo">{erro}</span>}
    </div>
  )
}

export default Campo
