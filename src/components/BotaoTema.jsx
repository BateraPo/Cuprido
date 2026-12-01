import { useTema } from "../contexts/TemaContext"

function BotaoTema() {
  const { escuro, alternarTema } = useTema()
  return (
    <button type="button" className="botao-tema" onClick={alternarTema}>
      <span aria-hidden="true">{escuro ? "☀️" : "🌙"}</span>{" "}
      {escuro ? "Ativar modo claro" : "Ativar modo escuro"}
    </button>
  )
}

export default BotaoTema
