import { Routes, Route, NavLink, Link } from "react-router-dom"
import PessoasPerto from "./pages/PessoasPerto"
import DetalhesUsuario from "./pages/DetalhesUsuario"
import NovoUsuario from "./pages/NovoUsuario"
import EditarUsuario from "./pages/EditarUsuario"
import Descobrir from "./pages/Descobrir"
import MeuPerfil from "./pages/MeuPerfil"
import Conta from "./pages/Conta"
import Chat from "./pages/Chat"
import RotaPro from "./components/RotaPro"
import RotaAdmin from "./components/RotaAdmin"
import RotaPerfil from "./components/RotaPerfil"
import BotaoTema from "./components/BotaoTema"
import { useConta } from "./contexts/ContaContext"

function App() {
  const { pro, admin } = useConta()

  return (
    <>
      <a href="#conteudo" className="pular">Ir para o conteúdo</a>
      <header className="topo">
        <h1><span aria-hidden="true">♥</span> Cupido</h1>
        <nav aria-label="Menu principal">
          <NavLink to="/" end>Pessoas Perto</NavLink>
          <NavLink to="/descobrir">Descobrir</NavLink>
          <NavLink to="/chat">Chat</NavLink>
          <NavLink to="/meu-perfil">Meu perfil</NavLink>
          <NavLink to="/conta">
            Conta
            {pro && <span className="selo-plano">PRO</span>}
            {admin && <span className="selo-plano">ADMIN</span>}
          </NavLink>
          {admin && <NavLink to="/novo">Novo usuário</NavLink>}
          <BotaoTema />
        </nav>
      </header>
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<PessoasPerto />} />
          <Route path="/usuarios/:id" element={<RotaPro><DetalhesUsuario /></RotaPro>} />
          <Route path="/usuarios/:id/editar" element={<RotaAdmin><EditarUsuario /></RotaAdmin>} />
          <Route path="/novo" element={<RotaAdmin><NovoUsuario /></RotaAdmin>} />
          <Route path="/descobrir" element={<RotaPerfil><Descobrir /></RotaPerfil>} />
          <Route path="/chat" element={<RotaPerfil><Chat /></RotaPerfil>} />
          <Route path="/chat/:id" element={<RotaPerfil><Chat /></RotaPerfil>} />
          <Route path="/meu-perfil" element={<MeuPerfil />} />
          <Route path="/conta" element={<Conta />} />
          <Route path="*" element={
            <section>
              <h2>Página não encontrada</h2>
              <Link to="/">Voltar para Pessoas Perto</Link>
            </section>
          } />
        </Routes>
      </main>
      <footer className="rodape">
        <p>Dados da API DummyJSON · Avatares da API DiceBear</p>
      </footer>
    </>
  )
}

export default App
