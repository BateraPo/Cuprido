import { useEffect, useState } from "react"
import { useParams, Link } from "react-router-dom"
import { buscarUsuario, deletarUsuario } from "../services/usuariosService"
import Carregando from "../components/Carregando"
import Mensagem from "../components/Mensagem"
import { useConta } from "../contexts/ContaContext"

function DetalhesUsuario() {
  const { id } = useParams()
  const { admin } = useConta()
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [excluido, setExcluido] = useState(false)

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

  async function excluir() {
    if (!window.confirm("Deseja realmente excluir este usuário?")) {
      return
    }
    setErro("")
    try {
      const resposta = await deletarUsuario(id)
      setSucesso("Usuário " + resposta.firstName + " " + resposta.lastName + " excluído (simulado pela API, isDeleted: " + resposta.isDeleted + ")")
      setExcluido(true)
    } catch (e) {
      setErro("Não foi possível excluir o usuário. " + e.message)
    }
  }

  return (
    <section>
      <Link to="/">Voltar para Pessoas Perto</Link>
      {carregando && <Carregando />}
      <Mensagem tipo="erro" texto={erro} />
      <Mensagem tipo="sucesso" texto={sucesso} />
      {usuario && !excluido && (
        <article className="detalhes">
          <img src={usuario.image} alt={"Foto de " + usuario.firstName} />
          <h2>{usuario.firstName} {usuario.lastName}</h2>
          <dl>
            <dt>Usuário</dt>
            <dd>{usuario.username}</dd>
            <dt>E-mail</dt>
            <dd>{usuario.email}</dd>
            <dt>Telefone</dt>
            <dd>{usuario.phone}</dd>
            <dt>Idade</dt>
            <dd>{usuario.age}</dd>
            <dt>Gênero</dt>
            <dd>{usuario.gender === "female" ? "Feminino" : "Masculino"}</dd>
            <dt>Preferência sexual</dt>
            <dd className="maiuscula">{usuario.sexualidade}</dd>
            <dt>Nascimento</dt>
            <dd>{usuario.birthDate}</dd>
            <dt>Bairro</dt>
            <dd>{usuario.bairro}</dd>
            <dt>Cidade</dt>
            <dd>{usuario.address.city} - {usuario.address.state}</dd>
            <dt>Empresa</dt>
            <dd>{usuario.company.name}</dd>
            <dt>Cargo</dt>
            <dd>{usuario.company.title}</dd>
            <dt>Universidade</dt>
            <dd>{usuario.university}</dd>
          </dl>
          <div className="acoes">
            {admin && <Link to={"/usuarios/" + usuario.id + "/editar"} className="botao">Editar</Link>}
            <button className="perigo" onClick={excluir}>Excluir</button>
          </div>
        </article>
      )}
    </section>
  )
}

export default DetalhesUsuario
