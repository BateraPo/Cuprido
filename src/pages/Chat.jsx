import { useEffect, useRef, useState } from "react"
import { useParams, Link, NavLink } from "react-router-dom"
import { lerPerfil } from "../services/perfilService"
import { lerMatches } from "../services/matchService"
import { agora, saudacaoInicial, lerConversa, salvarConversa, responder } from "../services/chatService"
import Mensagem from "../components/Mensagem"

function Chat() {
  const { id } = useParams()
  const [meuPerfil] = useState(lerPerfil())
  const [matches] = useState(lerMatches())
  const [mensagens, setMensagens] = useState([])
  const [texto, setTexto] = useState("")
  const [digitando, setDigitando] = useState(false)
  const [aviso, setAviso] = useState("")
  const listaRef = useRef(null)
  const idAtual = useRef(id)
  idAtual.current = id

  const match = matches.find((m) => String(m.id) === id)

  useEffect(() => {
    if (!match) {
      return
    }
    let conversa = lerConversa(match.id)
    if (conversa.length === 0) {
      conversa = [{ autor: "ele", texto: saudacaoInicial(meuPerfil), hora: agora() }]
      salvarConversa(match.id, conversa)
    }
    setMensagens(conversa)
    setAviso("")
  }, [id])

  useEffect(() => {
    if (listaRef.current) {
      listaRef.current.scrollTop = listaRef.current.scrollHeight
    }
  }, [mensagens, digitando])

  async function enviar(e) {
    e.preventDefault()
    const limpo = texto.trim()
    if (limpo === "" || digitando) {
      return
    }
    const comMinha = [...mensagens, { autor: "eu", texto: limpo, hora: agora() }]
    setMensagens(comMinha)
    salvarConversa(match.id, comMinha)
    setTexto("")
    setDigitando(true)
    setAviso("")

    const resposta = await responder(match, meuPerfil, comMinha)
    const completa = [...comMinha, { autor: "ele", texto: resposta.texto, hora: agora() }]
    salvarConversa(match.id, completa)
    if (idAtual.current === String(match.id)) {
      setMensagens(completa)
      if (!resposta.ia) {
        setAviso("A IA não respondeu agora, então usei uma resposta pronta.")
      }
    }
    setDigitando(false)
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

  return (
    <section>
      <h2>Chat</h2>
      <div className="chat">
        <ul className="chat-lista" aria-label="Seus matches">
          {matches.map((m) => (
            <li key={m.id}>
              <NavLink to={"/chat/" + m.id}>
                <img src={m.image} alt="" />
                <span>{m.firstName}</span>
              </NavLink>
            </li>
          ))}
        </ul>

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
            <div className="mensagens" ref={listaRef} aria-live="polite">
              {mensagens.map((m, i) => (
                <p key={i} className={"balao " + m.autor}>
                  {m.texto}
                  <small>{m.hora}</small>
                </p>
              ))}
              {digitando && <p className="digitando" role="status">{match.firstName} está digitando...</p>}
            </div>
            {aviso !== "" && <p className="aviso-chat">{aviso}</p>}
            <form className="chat-form" onSubmit={enviar}>
              <label htmlFor="mensagem" className="sr-only">Mensagem</label>
              <input
                id="mensagem"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder={"Escreva para " + match.firstName + "..."}
                maxLength={300}
                autoComplete="off"
              />
              <button type="submit" disabled={digitando}>Enviar ♥</button>
            </form>
            <p className="aviso-chat">Conversa simulada com IA (Pollinations). Suas mensagens são enviadas para esse serviço.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Chat
