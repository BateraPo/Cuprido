import { useState } from "react"
import Campo from "./Campo"
import { BAIRROS } from "../services/extrasService"

function FormPerfil({ dadosIniciais, aoEnviar, aoCancelar, enviando }) {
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
    if (form.age === "" || Number(form.age) < 18 || Number(form.age) > 120) {
      novos.age = "Informe uma idade entre 18 e 120"
    }
    if (form.city.trim() === "") {
      novos.city = "Informe a cidade"
    }
    if (form.bairro.trim() === "") {
      novos.bairro = "Informe o bairro"
    }
    if (form.sexualidade === "") {
      novos.sexualidade = "Escolha uma opção"
    }
    return novos
  }

  function enviar(e) {
    e.preventDefault()
    const novos = validar()
    setErros(novos)
    if (Object.keys(novos).length === 0) {
      aoEnviar(form)
    }
  }

  return (
    <form className="formulario formulario-perfil" onSubmit={enviar} noValidate>
      <fieldset>
        <legend>Dados pessoais</legend>
        <Campo nome="firstName" rotulo="Nome" valor={form.firstName} aoMudar={mudar} erro={erros.firstName} />
        <Campo nome="lastName" rotulo="Sobrenome" valor={form.lastName} aoMudar={mudar} erro={erros.lastName} />
        <Campo nome="maidenName" rotulo="Nome de solteiro(a)" valor={form.maidenName} aoMudar={mudar} />
        <Campo nome="username" rotulo="Nome de usuário" valor={form.username} aoMudar={mudar} />
        <Campo nome="email" rotulo="E-mail" tipo="email" valor={form.email} aoMudar={mudar} erro={erros.email} />
        <Campo nome="phone" rotulo="Telefone" valor={form.phone} aoMudar={mudar} />
        <Campo nome="age" rotulo="Idade" tipo="number" valor={form.age} aoMudar={mudar} erro={erros.age} />
        <div className="campo">
          <label htmlFor="gender">Gênero</label>
          <select id="gender" name="gender" value={form.gender} onChange={mudar}>
            <option value="female">Feminino</option>
            <option value="male">Masculino</option>
          </select>
        </div>
        <div className="campo">
          <label htmlFor="sexualidade">Preferência sexual</label>
          <select id="sexualidade" name="sexualidade" value={form.sexualidade} onChange={mudar} aria-invalid={erros.sexualidade ? "true" : "false"}>
            <option value="">Selecione</option>
            <option value="heterossexual">Heterossexual</option>
            <option value="homossexual">Homossexual</option>
            <option value="bissexual">Bissexual</option>
            <option value="pansexual">Pansexual</option>
          </select>
          {erros.sexualidade && <span className="erro-campo">{erros.sexualidade}</span>}
        </div>
        <Campo nome="birthDate" rotulo="Data de nascimento" tipo="date" valor={form.birthDate} aoMudar={mudar} />
        <Campo nome="image" rotulo="Link da foto (se deixar vazio, é gerada uma)" valor={form.image} aoMudar={mudar} />
      </fieldset>

      <fieldset>
        <legend>Aparência</legend>
        <div className="campo">
          <label htmlFor="bloodGroup">Tipo sanguíneo</label>
          <select id="bloodGroup" name="bloodGroup" value={form.bloodGroup} onChange={mudar}>
            <option value="">Não informar</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>
        </div>
        <Campo nome="height" rotulo="Altura (cm)" tipo="number" valor={form.height} aoMudar={mudar} />
        <Campo nome="weight" rotulo="Peso (kg)" tipo="number" valor={form.weight} aoMudar={mudar} />
        <Campo nome="eyeColor" rotulo="Cor dos olhos" valor={form.eyeColor} aoMudar={mudar} />
        <Campo nome="hairColor" rotulo="Cor do cabelo" valor={form.hairColor} aoMudar={mudar} />
        <Campo nome="hairType" rotulo="Tipo de cabelo" valor={form.hairType} aoMudar={mudar} />
      </fieldset>

      <fieldset>
        <legend>Endereço</legend>
        <Campo nome="address" rotulo="Rua e número" valor={form.address} aoMudar={mudar} />
        <Campo nome="city" rotulo="Cidade" valor={form.city} aoMudar={mudar} erro={erros.city} />
        <Campo nome="bairro" rotulo="Bairro" lista="bairros" valor={form.bairro} aoMudar={mudar} erro={erros.bairro} />
        <datalist id="bairros">
          {BAIRROS.map((b) => <option key={b} value={b} />)}
        </datalist>
        <Campo nome="state" rotulo="Estado" valor={form.state} aoMudar={mudar} />
        <Campo nome="stateCode" rotulo="Sigla do estado" valor={form.stateCode} aoMudar={mudar} />
        <Campo nome="postalCode" rotulo="CEP" valor={form.postalCode} aoMudar={mudar} />
        <Campo nome="country" rotulo="País" valor={form.country} aoMudar={mudar} />
      </fieldset>

      <fieldset>
        <legend>Estudo e trabalho</legend>
        <Campo nome="university" rotulo="Universidade" valor={form.university} aoMudar={mudar} />
        <Campo nome="companyName" rotulo="Empresa" valor={form.companyName} aoMudar={mudar} />
        <Campo nome="department" rotulo="Departamento" valor={form.department} aoMudar={mudar} />
        <Campo nome="title" rotulo="Cargo" valor={form.title} aoMudar={mudar} />
      </fieldset>

      <div className="acoes">
        <button type="submit" disabled={enviando}>
          {enviando ? "Salvando..." : "Salvar perfil"}
        </button>
        {aoCancelar && <button type="button" className="perigo" onClick={aoCancelar}>Cancelar</button>}
      </div>
    </form>
  )
}

export default FormPerfil
