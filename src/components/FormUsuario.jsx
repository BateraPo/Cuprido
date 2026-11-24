import { useState } from "react"

function FormUsuario({ dadosIniciais, aoEnviar, textoBotao, enviando }) {
  const [form, setForm] = useState(dadosIniciais)
  const [erros, setErros] = useState({})

  function mudar(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validar() {
    const novos = {}
    if (form.firstName.trim() === "") {
      novos.firstName = "Informe o nome"
    }
    if (form.lastName.trim() === "") {
      novos.lastName = "Informe o sobrenome"
    }
    if (!form.email.includes("@") || !form.email.includes(".")) {
      novos.email = "Informe um e-mail válido"
    }
    if (form.age === "" || Number(form.age) < 1 || Number(form.age) > 120) {
      novos.age = "Informe uma idade entre 1 e 120"
    }
    if (form.phone.trim().length < 8) {
      novos.phone = "Informe um telefone com pelo menos 8 caracteres"
    }
    return novos
  }

  function enviar(e) {
    e.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length === 0) {
      aoEnviar({ ...form, age: Number(form.age) })
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      <div className="campo">
        <label htmlFor="firstName">Nome</label>
        <input id="firstName" name="firstName" value={form.firstName} onChange={mudar} aria-invalid={erros.firstName ? "true" : "false"} />
        {erros.firstName && <span className="erro-campo">{erros.firstName}</span>}
      </div>
      <div className="campo">
        <label htmlFor="lastName">Sobrenome</label>
        <input id="lastName" name="lastName" value={form.lastName} onChange={mudar} aria-invalid={erros.lastName ? "true" : "false"} />
        {erros.lastName && <span className="erro-campo">{erros.lastName}</span>}
      </div>
      <div className="campo">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" value={form.email} onChange={mudar} aria-invalid={erros.email ? "true" : "false"} />
        {erros.email && <span className="erro-campo">{erros.email}</span>}
      </div>
      <div className="campo">
        <label htmlFor="age">Idade</label>
        <input id="age" name="age" type="number" value={form.age} onChange={mudar} aria-invalid={erros.age ? "true" : "false"} />
        {erros.age && <span className="erro-campo">{erros.age}</span>}
      </div>
      <div className="campo">
        <label htmlFor="phone">Telefone</label>
        <input id="phone" name="phone" value={form.phone} onChange={mudar} aria-invalid={erros.phone ? "true" : "false"} />
        {erros.phone && <span className="erro-campo">{erros.phone}</span>}
      </div>
      <button type="submit" disabled={enviando}>
        {enviando ? "Enviando..." : textoBotao}
      </button>
    </form>
  )
}

export default FormUsuario
