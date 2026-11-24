import { Link } from "react-router-dom"
import { useConta } from "../contexts/ContaContext"

function RotaAdmin({ children }) {
  const { admin } = useConta()

  if (!admin) {
    return (
      <section className="bloqueio">
        <h2>🔒 Área só para administradores</h2>
        <p>Entre como admin para adicionar ou editar pessoas.</p>
        <Link to="/conta" className="botao">Ir para Conta</Link>
      </section>
    )
  }

  return children
}

export default RotaAdmin
