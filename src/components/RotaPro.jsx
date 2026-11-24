import { Link } from "react-router-dom"
import { useConta } from "../contexts/ContaContext"

function RotaPro({ children }) {
  const { acessoPro } = useConta()

  if (!acessoPro) {
    return (
      <section className="bloqueio">
        <h2>🔒 Conteúdo exclusivo PRO</h2>
        <p>Para ver os perfis completos você precisa ser PRO.</p>
        <Link to="/conta" className="botao">Quero ser PRO</Link>
      </section>
    )
  }

  return children
}

export default RotaPro
