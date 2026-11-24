function CardDescobrir({ usuario, saindo }) {
  let classe = "tinder-card"
  if (saindo === "curtir") {
    classe += " saindo-direita"
  }
  if (saindo === "recusar") {
    classe += " saindo-esquerda"
  }
  if (saindo === "super") {
    classe += " saindo-cima"
  }

  let local = usuario.address.city + " - " + usuario.address.state
  if (usuario.bairro) {
    local = usuario.bairro + ", " + local
  }
  if (usuario.distancia) {
    local += " · a " + usuario.distancia + " km"
  }

  const partes = []
  if (usuario.company.title && usuario.company.name) {
    partes.push(usuario.company.title + " na " + usuario.company.name)
  }
  if (usuario.university) {
    partes.push("Estudou na " + usuario.university)
  }
  if (usuario.height) {
    partes.push(usuario.height + " cm de altura")
  }
  let descricao = partes.join(". ")
  if (partes.length > 0) {
    descricao += "."
  }

  return (
    <article className={classe}>
      <img src={usuario.image} alt={"Foto de " + usuario.firstName} />
      {saindo === "curtir" && <span className="selo selo-curtir">CURTI</span>}
      {saindo === "recusar" && <span className="selo selo-recusar">NÃO</span>}
      {saindo === "super" && <span className="selo selo-super">SUPER ★</span>}
      <div className="tinder-info">
        <h2>{usuario.firstName} {usuario.lastName}, {usuario.age}</h2>
        <p className="tinder-local">{local}</p>
        {usuario.sexualidade && <p className="tinder-tag">{usuario.sexualidade}</p>}
        <p>{descricao}</p>
      </div>
    </article>
  )
}

export default CardDescobrir
