import { useState } from "react"
import { Link } from "react-router-dom"
import { criarUsuario } from "../services/usuariosService"
import { lerPerfil, salvarPerfil, apagarPerfil, perfilCompleto, formVazio, perfilParaForm, formParaPerfil } from "../services/perfilService"
import FormPerfil from "../components/FormPerfil"
import CardDescobrir from "../components/CardDescobrir"
import Mensagem from "../components/Mensagem"

function MeuPerfil() {
  const [perfil, setPerfil] = useState(lerPerfil())
  const [editando, setEditando] = useState(lerPerfil() === null)
  const [enviando, setEnviando] = useState(false)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")

  async function salvar(form) {
    setEnviando(true)
    setErro("")
    setSucesso("")
    const novo = formParaPerfil(form, perfil)
    salvarPerfil(novo)
    setPerfil(novo)
    setEditando(false)
    try {
      const resposta = await criarUsuario(novo)
      setSucesso("Perfil salvo no navegador. A API respondeu com o id " + resposta.id + " (simulado pela API, não fica salvo lá)")
    } catch (e) {
      setErro("Perfil salvo no navegador, mas a API não respondeu. " + e.message)
    } finally {
      setEnviando(false)
    }
  }

  function apagar() {
    if (!window.confirm("Deseja realmente apagar o seu perfil?")) {
      return
    }
    apagarPerfil()
    setPerfil(null)
    setEditando(true)
    setSucesso("Perfil apagado")
  }

  function comecarEdicao() {
    setSucesso("")
    setErro("")
    setEditando(true)
  }

  return (
    <section>
      <h2>Meu perfil</h2>
      <Mensagem tipo="erro" texto={erro} />
      <Mensagem tipo="sucesso" texto={sucesso} />
      <Mensagem tipo="erro" texto={!editando && perfil !== null && !perfilCompleto(perfil) ? "Seu perfil está incompleto. Clique em Editar e preencha bairro e preferência sexual para liberar o match." : ""} />
      {!editando && perfilCompleto(perfil) && <p>Perfil completo! <Link to="/descobrir">Ir para Descobrir</Link></p>}

      {editando && (
        <FormPerfil
          dadosIniciais={perfil === null ? formVazio : perfilParaForm(perfil)}
          aoEnviar={salvar}
          aoCancelar={perfil === null ? null : () => setEditando(false)}
          enviando={enviando}
        />
      )}

      {!editando && perfil !== null && (
        <div className="meu-perfil">
          <CardDescobrir usuario={perfil} saindo="" />
          <article className="detalhes">
            <dl>
              <dt>Usuário</dt>
              <dd>{perfil.username || "-"}</dd>
              <dt>Nome de solteiro(a)</dt>
              <dd>{perfil.maidenName || "-"}</dd>
              <dt>E-mail</dt>
              <dd>{perfil.email}</dd>
              <dt>Telefone</dt>
              <dd>{perfil.phone || "-"}</dd>
              <dt>Idade</dt>
              <dd>{perfil.age}</dd>
              <dt>Gênero</dt>
              <dd>{perfil.gender === "female" ? "Feminino" : "Masculino"}</dd>
              <dt>Preferência sexual</dt>
              <dd className="maiuscula">{perfil.sexualidade || "-"}</dd>
              <dt>Nascimento</dt>
              <dd>{perfil.birthDate || "-"}</dd>
              <dt>Tipo sanguíneo</dt>
              <dd>{perfil.bloodGroup || "-"}</dd>
              <dt>Altura</dt>
              <dd>{perfil.height ? perfil.height + " cm" : "-"}</dd>
              <dt>Peso</dt>
              <dd>{perfil.weight ? perfil.weight + " kg" : "-"}</dd>
              <dt>Olhos</dt>
              <dd>{perfil.eyeColor || "-"}</dd>
              <dt>Cabelo</dt>
              <dd>{perfil.hair.color || "-"} {perfil.hair.type}</dd>
              <dt>Endereço</dt>
              <dd>{perfil.address.address || "-"}</dd>
              <dt>Bairro</dt>
              <dd>{perfil.bairro || "-"}</dd>
              <dt>Cidade</dt>
              <dd>{perfil.address.city} - {perfil.address.state}</dd>
              <dt>CEP</dt>
              <dd>{perfil.address.postalCode || "-"}</dd>
              <dt>País</dt>
              <dd>{perfil.address.country || "-"}</dd>
              <dt>Universidade</dt>
              <dd>{perfil.university || "-"}</dd>
              <dt>Empresa</dt>
              <dd>{perfil.company.name || "-"}</dd>
              <dt>Departamento</dt>
              <dd>{perfil.company.department || "-"}</dd>
              <dt>Cargo</dt>
              <dd>{perfil.company.title || "-"}</dd>
            </dl>
            <div className="acoes">
              <button onClick={comecarEdicao}>Editar</button>
              <button className="perigo" onClick={apagar}>Apagar perfil</button>
            </div>
          </article>
        </div>
      )}
    </section>
  )
}

export default MeuPerfil
