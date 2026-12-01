import { useEffect, useRef } from "react"
import { Link } from "react-router-dom"

function ModalMatch({ meuPerfil, pessoa, superLike, aoFechar }) {
  const caixaRef = useRef(null)

  useEffect(() => {
    const anterior = document.activeElement
    function aoApertar(e) {
      if (e.key === "Escape") {
        aoFechar()
        return
      }
      // Mantém o Tab dentro do modal
      if (e.key === "Tab" && caixaRef.current) {
        const itens = caixaRef.current.querySelectorAll("a[href], button:not([disabled])")
        if (itens.length === 0) {
          return
        }
        const primeiro = itens[0]
        const ultimo = itens[itens.length - 1]
        if (e.shiftKey && document.activeElement === primeiro) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primeiro.focus()
        }
      }
    }
    window.addEventListener("keydown", aoApertar)
    return () => {
      window.removeEventListener("keydown", aoApertar)
      if (anterior && anterior.focus && document.contains(anterior)) {
        anterior.focus()
      }
    }
  }, [])

  return (
    <div className="fundo-modal">
      <div className="modal-match" ref={caixaRef} role="dialog" aria-modal="true" aria-labelledby="titulo-match">
        <h2 id="titulo-match">É um match!</h2>
        {superLike ? (
          <p>Você mandou um super like e deu match com {pessoa.firstName}!</p>
        ) : (
          <p>Você e {pessoa.firstName} curtiram um ao outro.</p>
        )}
        <div className="fotos-match">
          <img src={meuPerfil.image} alt={"Sua foto"} />
          <span className="coracao-match" aria-hidden="true">♥</span>
          <img src={pessoa.image} alt={"Foto de " + pessoa.firstName} />
        </div>
        <div className="acoes acoes-centro">
          <Link to={"/chat/" + pessoa.id} className="botao" onClick={aoFechar}>Mandar mensagem</Link>
          <button className="perigo" onClick={aoFechar} autoFocus>Continuar</button>
        </div>
      </div>
    </div>
  )
}

export default ModalMatch
