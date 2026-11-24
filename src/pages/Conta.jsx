import { useState } from "react"
import { useConta } from "../contexts/ContaContext"
import Mensagem from "../components/Mensagem"

function Conta() {
  const { pro, admin, assinarPro, cancelarPro, entrarAdmin, sairAdmin } = useConta()
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState("")

  function entrar(e) {
    e.preventDefault()
    setErro("")
    const deuCerto = entrarAdmin(senha)
    if (!deuCerto) {
      setErro("Senha incorreta")
    }
    setSenha("")
  }

  return (
    <section className="painel-conta">
      <h2>Minha conta</h2>

      <article className="detalhes">
        <h3>Plano</h3>
        {pro ? (
          <>
            <p>Você é <strong>PRO</strong>. Dá pra ver todos os perfis em Pessoas Perto.</p>
            <button className="perigo" onClick={cancelarPro}>Cancelar PRO</button>
          </>
        ) : (
          <>
            <p>Você está no plano <strong>grátis</strong>. Com o PRO você vê os perfis completos em Pessoas Perto.</p>
            <button onClick={assinarPro}>Assinar PRO</button>
            <p className="aviso">Assinatura simulada, nenhum pagamento é feito.</p>
          </>
        )}
      </article>

      <article className="detalhes">
        <h3>Administrador</h3>
        {admin ? (
          <>
            <p>Você está como <strong>admin</strong>. Pode adicionar e editar pessoas.</p>
            <button className="perigo" onClick={sairAdmin}>Sair do modo admin</button>
          </>
        ) : (
          <form onSubmit={entrar} className="form-admin">
            <div className="campo">
              <label htmlFor="senha">Senha de admin</label>
              <input id="senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
            </div>
            <button type="submit">Entrar como admin</button>
          </form>
        )}
        <Mensagem tipo="erro" texto={erro} />
      </article>
    </section>
  )
}

export default Conta
