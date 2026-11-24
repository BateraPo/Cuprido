import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { listarUsuarios, buscarUsuarios, filtrarUsuarios } from "../services/usuariosService"
import CardUsuario from "../components/CardUsuario"
import Busca from "../components/Busca"
import Carregando from "../components/Carregando"
import Mensagem from "../components/Mensagem"
import { useConta } from "../contexts/ContaContext"

function PessoasPerto() {
  const { acessoPro } = useConta()
  const [usuarios, setUsuarios] = useState([])
  const [total, setTotal] = useState(0)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")
  const [texto, setTexto] = useState("")
  const [busca, setBusca] = useState("")
  const [genero, setGenero] = useState("")
  const [pagina, setPagina] = useState(0)
  const limite = 12

  useEffect(() => {
    async function carregar() {
      setCarregando(true)
      setErro("")
      try {
        if (busca !== "" && genero !== "") {
          const dados = await buscarUsuarios(busca, 0, 0)
          const filtrados = dados.users.filter((u) => u.gender === genero)
          setUsuarios(filtrados.slice(pagina * limite, pagina * limite + limite))
          setTotal(filtrados.length)
        } else if (busca !== "") {
          const dados = await buscarUsuarios(busca, limite, pagina * limite)
          setUsuarios(dados.users)
          setTotal(dados.total)
        } else if (genero !== "") {
          const dados = await filtrarUsuarios("gender", genero, limite, pagina * limite)
          setUsuarios(dados.users)
          setTotal(dados.total)
        } else {
          const dados = await listarUsuarios(limite, pagina * limite)
          setUsuarios(dados.users)
          setTotal(dados.total)
        }
      } catch (e) {
        setErro("Não foi possível carregar as pessoas. " + e.message)
        setUsuarios([])
      } finally {
        setCarregando(false)
      }
    }
    carregar()
  }, [busca, genero, pagina])

  function buscar(e) {
    e.preventDefault()
    setBusca(texto.trim())
    setPagina(0)
  }

  function mudarGenero(valor) {
    setGenero(valor)
    setPagina(0)
  }

  const totalPaginas = Math.ceil(total / limite)

  return (
    <section>
      <h2>Pessoas Perto</h2>
      {!acessoPro && (
        <p className="banner-pro">
          Você está no plano grátis. <Link to="/conta">Assine o PRO</Link> para ver os perfis.
        </p>
      )}
      <Busca
        texto={texto}
        genero={genero}
        aoMudarTexto={setTexto}
        aoMudarGenero={mudarGenero}
        aoBuscar={buscar}
      />
      {carregando && <Carregando />}
      <Mensagem tipo="erro" texto={erro} />
      {!carregando && !erro && usuarios.length === 0 && <p>Ninguém encontrado por perto.</p>}
      {!carregando && usuarios.length > 0 && (
        <>
          <p>{total} pessoa(s) por perto</p>
          <ul className="lista">
            {usuarios.map((usuario) => (
              <CardUsuario key={usuario.id} usuario={usuario} liberado={acessoPro} />
            ))}
          </ul>
          <div className="paginacao">
            <button onClick={() => setPagina(pagina - 1)} disabled={pagina === 0}>Anterior</button>
            <span>Página {pagina + 1} de {totalPaginas}</span>
            <button onClick={() => setPagina(pagina + 1)} disabled={pagina + 1 >= totalPaginas}>Próxima</button>
          </div>
        </>
      )}
    </section>
  )
}

export default PessoasPerto
