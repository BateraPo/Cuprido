import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { buscarUsuario, editarUsuario } from "../services/usuariosService"
import FormUsuario from "../components/FormUsuario"
import Carregando from "../components/Carregando"
import Mensagem from "../components/Mensagem"

function EditarUsuario() {
  const { id } = useParams()
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")

  useEffect(() => {
    async function carregar() {
      setCarregando(true)
      setErro("")
      try {
        const dados = await buscarUsuario(id)
        setUsuario(dados)
      } catch (e) {
        setErro("Não foi possível carregar o usuário. " + e.message)
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [id])

  async function salvar(dados) {
    setEnviando(true)
    setErro("")
    setSucesso("")
    try {
      const resposta = await editarUsuario(id, dados)
      setSucesso("Usuário atualizado: " + resposta.firstName + " " + resposta.lastName + " (simulado pela API, não fica salvo)")
    } catch (e) {
      setErro("Não foi possível atualizar o usuário. " + e.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section>
      <h2>Editar usuário</h2>
      {carregando && <Carregando />}
      <Mensagem tipo="erro" texto={erro} />
      <Mensagem tipo="sucesso" texto={sucesso} />
      {usuario && (
        <FormUsuario
          dadosIniciais={{
            firstName: usuario.firstName,
            lastName: usuario.lastName,
            email: usuario.email,
            age: usuario.age,
            phone: usuario.phone,
          }}
          aoEnviar={salvar}
          textoBotao="Salvar alterações"
          enviando={enviando}
        />
      )}
      <Link to={"/usuarios/" + id}>Voltar para os detalhes</Link>
    </section>
  )
}

export default EditarUsuario
