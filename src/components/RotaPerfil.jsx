import { Link } from "react-router-dom"
import { lerPerfil, perfilCompleto } from "../services/perfilService"

function RotaPerfil({ children }) {
  if (!perfilCompleto(lerPerfil())) {
    return (
      <section className="bloqueio">
        <h2>🔒 Finalize seu perfil</h2>
        <p>Para usar o match você precisa preencher o seu perfil (nome, idade, cidade, bairro e preferência sexual).</p>
        <Link to="/meu-perfil" className="botao">Finalizar meu perfil</Link>
      </section>
    )
  }

  return children
}

export default RotaPerfil
