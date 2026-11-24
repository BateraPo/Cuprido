import { useEffect } from "react"
import { Link } from "react-router-dom"

function ModalMatch({ meuPerfil, pessoa, superLike, aoFechar }) {
  useEffect(() => {
    function aoApertar(e) {
      if (e.key === "Escape") {
        aoFechar()
      }
    }
    window.addEventListener("keydown", aoApertar)
    return () => window.removeEventListener("keydown", aoApertar)
  }, [])

  return (
    <div className="fundo-modal">
      <div className="modal-match" role="dialog" aria-modal="true" aria-labelledby="titulo-match">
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
