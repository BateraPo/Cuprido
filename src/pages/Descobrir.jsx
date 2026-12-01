import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { listarUsuarios } from "../services/usuariosService"
import { filtrarPessoas, filtrosIniciais } from "../services/extrasService"
import { lerPerfil } from "../services/perfilService"
import { deuMatch, lerMatches, salvarMatches, superLikeDisponivel, usarSuperLike } from "../services/matchService"
import { useConta } from "../contexts/ContaContext"
import CardDescobrir from "../components/CardDescobrir"
import FiltrosDescobrir from "../components/FiltrosDescobrir"
import ModalMatch from "../components/ModalMatch"
import Carregando from "../components/Carregando"
import Mensagem from "../components/Mensagem"

function embaralhar(lista) {
  return [...lista].sort(() => Math.random() - 0.5)
}

function Descobrir() {
  const { acessoPro } = useConta()
  const [meuPerfil] = useState(lerPerfil())
  const [todos, setTodos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")
  const [tentativa, setTentativa] = useState(0)
  const [indice, setIndice] = useState(0)
  const [saindo, setSaindo] = useState("")
  const [filtros, setFiltros] = useState(filtrosIniciais)
  const [matches, setMatches] = useState(lerMatches())
  const [matchAtual, setMatchAtual] = useState(null)
  const [superDisponivel, setSuperDisponivel] = useState(superLikeDisponivel())

  useEffect(() => {
    async function carregar() {
      setCarregando(true)
      setErro("")
      try {
        const dados = await listarUsuarios(0, 0)
        setTodos(embaralhar(dados.users))
      } catch (e) {
        setErro("Não foi possível carregar os perfis. " + e.message)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [tentativa])

  const lista = filtrarPessoas(todos, filtros, meuPerfil).filter((p) => !matches.some((m) => m.id === p.id))
  const atual = lista.length > 0 ? lista[indice % lista.length] : null
  const cidades = [...new Set(todos.map((u) => u.address.city))].sort()

  function mudarFiltro(nome, valor) {
    setFiltros({ ...filtros, [nome]: valor })
    setIndice(0)
  }

  function limparFiltros() {
    setFiltros(filtrosIniciais)
    setIndice(0)
  }

  function darMatch(pessoa, foiSuper) {
    const novos = [...matches, {
      id: pessoa.id,
      firstName: pessoa.firstName,
      lastName: pessoa.lastName,
      image: pessoa.image,
      age: pessoa.age,
      gender: pessoa.gender,
      university: pessoa.university,
      bairro: pessoa.bairro,
      cidade: pessoa.address.city,
      cargo: pessoa.company.title,
      empresa: pessoa.company.name,
    }]
    setMatches(novos)
    salvarMatches(novos)
    setMatchAtual({ pessoa: pessoa, super: foiSuper })
  }

  function escolher(tipo) {
    if (saindo !== "" || atual === null) {
      return
    }
    if (tipo === "super" && (!acessoPro || !superLikeDisponivel())) {
      setSuperDisponivel(false)
      return
    }
    const alvo = atual
    setSaindo(tipo)
    setTimeout(() => {
      let matchou = false
      if (tipo === "super") {
        usarSuperLike()
        setSuperDisponivel(false)
        matchou = true
      }
      if (tipo === "curtir" && deuMatch(meuPerfil, alvo)) {
        matchou = true
      }
      if (matchou) {
        darMatch(alvo, tipo === "super")
      } else {
        setIndice(indice + 1)
      }
      setSaindo("")
    }, 300)
  }

  function atalhos(e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      escolher("recusar")
    }
    if (e.key === "ArrowRight") {
      e.preventDefault()
      escolher("curtir")
    }
  }

  return (
    <section className="descobrir">
      <h2>Descobrir</h2>
      <p className="subtitulo">Passe os perfis e curta quem chamar a sua atenção</p>

      <FiltrosDescobrir filtros={filtros} cidades={cidades} aoMudar={mudarFiltro} aoLimpar={limparFiltros} />

      {carregando && <Carregando />}
      <Mensagem tipo="erro" texto={erro} />
      {erro !== "" && <button onClick={() => setTentativa(tentativa + 1)}>Tentar de novo</button>}

      {!carregando && erro === "" && atual === null && (
        <div className="bloqueio">
          <h3>Ninguém por aqui</h3>
          <p>Não tem ninguém com esses filtros. Tente ampliar a busca.</p>
          <button onClick={limparFiltros}>Limpar filtros</button>
        </div>
      )}

      {atual !== null && (
        <>
          <CardDescobrir usuario={atual} saindo={saindo} />
          <div className="botoes-tinder" role="group" aria-label="Ações do perfil" onKeyDown={atalhos}>
            <button className="botao-redondo recusar" onClick={() => escolher("recusar")} aria-label="Recusar" aria-keyshortcuts="ArrowLeft">✕</button>
            <button className="botao-redondo superlike" onClick={() => escolher("super")} disabled={!acessoPro || !superDisponivel} aria-label="Super like">★</button>
            <button className="botao-redondo curtir" onClick={() => escolher("curtir")} aria-label="Curtir" aria-keyshortcuts="ArrowRight">♥</button>
          </div>
          <p className="atalhos-dica">Com o foco nos botões, use as setas ← para recusar e → para curtir.</p>
          {!acessoPro && <p className="info-super">Super like é exclusivo para PRO. <Link to="/conta">Quero ser PRO</Link></p>}
          {acessoPro && superDisponivel && <p className="info-super">Você tem 1 super like hoje: match na hora!</p>}
          {acessoPro && !superDisponivel && <p className="info-super">Você já usou o super like de hoje. Volta amanhã.</p>}
        </>
      )}

      {matches.length > 0 && (
        <div className="area-curtidos">
          <p className="contador">♥ Seus matches ({matches.length})</p>
          <ul className="curtidos">
            {matches.map((m) => (
              <li key={m.id}>
                <Link to={"/chat/" + m.id} aria-label={"Conversar com " + m.firstName}>
                  <img src={m.image} alt="" />
                  <span>{m.firstName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {matchAtual !== null && (
        <ModalMatch
          meuPerfil={meuPerfil}
          pessoa={matchAtual.pessoa}
          superLike={matchAtual.super}
          aoFechar={() => {
            setMatchAtual(null)
            setIndice(indice + 1)
          }}
        />
      )}
    </section>
  )
}

export default Descobrir
