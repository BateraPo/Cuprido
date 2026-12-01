import { useEffect, useRef, useState } from "react"
import { useParams, Link, NavLink } from "react-router-dom"
import { lerPerfil } from "../services/perfilService"
import { lerMatches } from "../services/matchService"
import { agora, lerConversa, salvarConversa, responder, infoIA, intervaloGratis } from "../services/chatService"
import Mensagem from "../components/Mensagem"

const MAXIMO = 300

function validar(texto) {
  const limpo = texto.trim()
  if (limpo === "") {
    return "Escreva uma mensagem antes de enviar."
  }
  if (limpo.length < 2) {
    return "A mensagem precisa ter pelo menos 2 caracteres."
  }
  if (limpo.length > MAXIMO) {
    return "A mensagem pode ter no máximo " + MAXIMO + " caracteres."
  }
  return ""
}

function Chat() {
  const { id } = useParams()
  const [meuPerfil] = useState(lerPerfil())
  const [matches] = useState(lerMatches())
  const [mensagens, setMensagens] = useState([])
  const [texto, setTexto] = useState("")
  const [erroCampo, setErroCampo] = useState("")
  // fase: "ocioso" | "esperando" | "digitando"
  const [fase, setFase] = useState("ocioso")
  const [segundos, setSegundos] = useState(0)
  const [erroIA, setErroIA] = useState("")
  const [sucesso, setSucesso] = useState("")
  const listaRef = useRef(null)
  const campoRef = useRef(null)
  const cancelarRef = useRef(null)

  const match = matches.find((m) => String(m.id) === id)
  const ocupado = fase !== "ocioso"

  // Troca de conversa: cancela o pedido em andamento e carrega a conversa salva.
  useEffect(() => {
    if (cancelarRef.current) {
      cancelarRef.current.abort()
      cancelarRef.current = null
    }
    setFase("ocioso")
    setErroIA("")
    setSucesso("")
    setErroCampo("")
    setTexto("")
    if (!match) {
      setMensagens([])
      return
    }
    const conversa = lerConversa(match.id)
    setMensagens(conversa)
    const ultima = conversa[conversa.length - 1]
    if (ultima && ultima.autor === "eu") {
      setErroIA("Esta mensagem ainda não foi respondida pela IA.")
    }
    return () => {
      if (cancelarRef.current) {
        cancelarRef.current.abort()
        cancelarRef.current = null
      }
    }
  }, [id])

  useEffect(() => {
    if (listaRef.current) {
      listaRef.current.scrollTop = listaRef.current.scrollHeight
    }
  }, [mensagens, fase])

  useEffect(() => {
    if (sucesso === "") {
      return
    }
    const relogio = setTimeout(() => setSucesso(""), 4000)
    return () => clearTimeout(relogio)
  }, [sucesso])

  async function pedirResposta(historico) {
    const controle = new AbortController()
    cancelarRef.current = controle
    setErroIA("")
    setSucesso("")
    setFase("digitando")
    try {
      const resposta = await responder(
        match,
        meuPerfil,
        historico,
        (status) => {
          setFase(status.fase)
          if (status.fase === "esperando") {
            setSegundos(status.segundos)
          }
        },
        controle.signal
      )
      const completa = [...historico, { autor: "ele", texto: resposta, hora: agora() }]
      salvarConversa(match.id, completa)
      setMensagens(completa)
      setSucesso(match.firstName + " respondeu.")
    } catch (e) {
      if (e.name === "AbortError") {
        return
      }
      setErroIA(e.amigavel ? e.message : "Não foi possível obter a resposta da IA. Tente de novo.")
    } finally {
      if (cancelarRef.current === controle) {
        cancelarRef.current = null
        setFase("ocioso")
        if (campoRef.current) {
          campoRef.current.focus()
        }
      }
    }
  }

  function mudarTexto(e) {
    setTexto(e.target.value)
    if (erroCampo !== "") {
      setErroCampo("")
    }
  }

  function enviar(e) {
    e.preventDefault()
    if (ocupado) {
      setErroCampo("Espere a resposta de " + match.firstName + " antes de enviar outra mensagem.")
      return
    }
    const problema = validar(texto)
    if (problema !== "") {
      setErroCampo(problema)
      if (campoRef.current) {
        campoRef.current.focus()
      }
      return
    }
    const comMinha = [...mensagens, { autor: "eu", texto: texto.trim(), hora: agora() }]
    setMensagens(comMinha)
    salvarConversa(match.id, comMinha)
    setTexto("")
    setErroCampo("")
    pedirResposta(comMinha)
  }

  function tentarDeNovo() {
    pedirResposta(mensagens)
  }

  if (matches.length === 0) {
    return (
      <section className="bloqueio">
        <h2>Nenhum match ainda</h2>
        <p>O chat só funciona com quem deu match com você. Vá em Descobrir e curta alguém.</p>
        <Link to="/descobrir" className="botao">Ir para Descobrir</Link>
      </section>
    )
  }

  const ultima = mensagens[mensagens.length - 1]
  const podeTentar = erroIA !== "" && !ocupado && ultima && ultima.autor === "eu"

  return (
    <section>
      <h2>Chat</h2>
      <div className="chat">
        <nav aria-label="Seus matches">
          <ul className="chat-lista">
            {matches.map((m) => (
              <li key={m.id}>
                <NavLink to={"/chat/" + m.id}>
                  <img src={m.image} alt="" />
                  <span>{m.firstName}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {!id && (
          <div className="chat-conversa chat-vazio">
            <p>Escolha um match para começar a conversar ♥</p>
          </div>
        )}

        {id && !match && (
          <div className="chat-conversa chat-vazio">
            <Mensagem tipo="erro" texto="Você só pode conversar com quem deu match." />
          </div>
        )}

        {match && (
          <div className="chat-conversa">
            <div className="chat-topo">
              <img src={match.image} alt={"Foto de " + match.firstName} />
              <strong>{match.firstName} {match.lastName}</strong>
            </div>

            <div className="mensagens" ref={listaRef} role="log" aria-label={"Conversa com " + match.firstName} aria-live="polite">
              {mensagens.length === 0 && fase === "ocioso" && (
                <p className="chat-dica">Vocês deram match! Mande a primeira mensagem para {match.firstName} ♥</p>
              )}
              {mensagens.map((m, i) => (
                <p key={i} className={"balao " + m.autor}>
                  <span className="sr-only">{m.autor === "eu" ? "Você: " : match.firstName + ": "}</span>
                  {m.texto}
                  <small>{m.hora}</small>
                </p>
              ))}
              {fase === "digitando" && (
                <p className="digitando" role="status">{match.firstName} está digitando...</p>
              )}
              {fase === "esperando" && (
                <p className="digitando" role="status">
                  A IA gratuita aceita 1 mensagem a cada {intervaloGratis()} segundos. Enviando em {segundos} s...
                </p>
              )}
            </div>

            <div className="chat-estado">
              <Mensagem tipo="sucesso" texto={sucesso} />
              <Mensagem tipo="erro" texto={erroIA} />
              {podeTentar && (
                <button type="button" onClick={tentarDeNovo}>Tentar de novo</button>
              )}
            </div>

            <form className="chat-form" onSubmit={enviar} noValidate>
              <div className="chat-campo">
                <label htmlFor="mensagem">Mensagem para {match.firstName}</label>
                <input
                  id="mensagem"
                  ref={campoRef}
                  value={texto}
                  onChange={mudarTexto}
                  placeholder={"Escreva para " + match.firstName + "..."}
                  maxLength={MAXIMO}
                  autoComplete="off"
                  aria-invalid={erroCampo !== ""}
                  aria-describedby={erroCampo !== "" ? "erro-mensagem contador-mensagem" : "contador-mensagem"}
                />
                <div className="chat-campo-rodape">
                  <span id="erro-mensagem" className="erro-campo" role="alert">{erroCampo}</span>
                  <span id="contador-mensagem" className="contador-texto">{texto.length}/{MAXIMO}</span>
                </div>
              </div>
              <button type="submit" aria-disabled={ocupado}>{ocupado ? "Aguarde..." : "Enviar ♥"}</button>
            </form>
            <p className="aviso-chat">
              As respostas são geradas por IA ({infoIA()}). Suas mensagens são enviadas para esse serviço.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Chat
