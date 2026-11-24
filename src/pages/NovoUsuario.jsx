import { useState } from "react"
import { Link } from "react-router-dom"
import { criarUsuario } from "../services/usuariosService"
import FormUsuario from "../components/FormUsuario"
import Mensagem from "../components/Mensagem"

function NovoUsuario() {
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [chave, setChave] = useState(0)

  async function cadastrar(dados) {
    setEnviando(true)
    setErro("")
    setSucesso("")
    try {
      const resposta = await criarUsuario(dados)
      setSucesso("Usuário " + resposta.firstName + " " + resposta.lastName + " criado com o id " + resposta.id + " (simulado pela API, não fica salvo)")
      setChave(chave + 1)
    } catch (e) {
      setErro("Não foi possível criar o usuário. " + e.message)
    } finally {
      setEnviando(false)
    }
  }

  const dadosIniciais = { firstName: "", lastName: "", email: "", age: "", phone: "" }

  return (
    <section>
      <h2>Novo usuário</h2>
      <Mensagem tipo="erro" texto={erro} />
      <Mensagem tipo="sucesso" texto={sucesso} />
      <FormUsuario
        key={chave}
        dadosIniciais={dadosIniciais}
        aoEnviar={cadastrar}
        textoBotao="Cadastrar"
        enviando={enviando}
      />
      <Link to="/">Voltar para a lista</Link>
    </section>
  )
}

export default NovoUsuario
