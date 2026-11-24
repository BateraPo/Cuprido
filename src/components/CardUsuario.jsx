import { Link } from "react-router-dom"

function CardUsuario({ usuario, liberado }) {
  const distancia = usuario.distancia

  if (!liberado) {
    return (
      <li className="card card-bloqueado">
        <div className="foto-bloqueada">
          <img src={usuario.image} alt="" />
          <span className="cadeado" aria-hidden="true">🔒</span>
        </div>
        <h3>Alguém perto de você</h3>
        <p>a {distancia} km de você</p>
        <Link to="/conta">Seja PRO para ver</Link>
      </li>
    )
  }

  return (
    <li className="card">
      <img src={usuario.image} alt={"Foto de " + usuario.firstName} />
      <h3>{usuario.firstName} {usuario.lastName}, {usuario.age}</h3>
      <p>a {distancia} km de você</p>
      <p>{usuario.company.title}</p>
      <Link to={"/usuarios/" + usuario.id}>Ver perfil</Link>
    </li>
  )
}

export default CardUsuario
