import { colocarFoto, colocarFotos } from "./imagensService"
import { colocarExtras } from "./extrasService"

const URL_BASE = "https://dummyjson.com/users"

function prepararLista(dados) {
  const comFotos = colocarFotos(dados)
  return { ...comFotos, users: comFotos.users.map(colocarExtras) }
}

function prepararUsuario(dados) {
  return colocarExtras(colocarFoto(dados))
}

async function tratarResposta(resposta) {
  if (!resposta.ok) {
    throw new Error("Erro na requisição (status " + resposta.status + ")")
  }
  return resposta.json()
}

export async function listarUsuarios(limite, pular) {
  const resposta = await fetch(`${URL_BASE}?limit=${limite}&skip=${pular}`)
  const dados = await tratarResposta(resposta)
  return prepararLista(dados)
}

export async function buscarUsuarios(texto, limite, pular) {
  const resposta = await fetch(`${URL_BASE}/search?q=${encodeURIComponent(texto)}&limit=${limite}&skip=${pular}`)
  const dados = await tratarResposta(resposta)
  return prepararLista(dados)
}

export async function filtrarUsuarios(chave, valor, limite, pular) {
  const resposta = await fetch(`${URL_BASE}/filter?key=${chave}&value=${encodeURIComponent(valor)}&limit=${limite}&skip=${pular}`)
  const dados = await tratarResposta(resposta)
  return prepararLista(dados)
}

export async function buscarUsuario(id) {
  const resposta = await fetch(`${URL_BASE}/${id}`)
  const dados = await tratarResposta(resposta)
  return prepararUsuario(dados)
}

export async function criarUsuario(dados) {
  const resposta = await fetch(`${URL_BASE}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  return tratarResposta(resposta)
}

export async function editarUsuario(id, dados) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  return tratarResposta(resposta)
}

export async function deletarUsuario(id) {
  const resposta = await fetch(`${URL_BASE}/${id}`, {
    method: "DELETE",
  })
  return tratarResposta(resposta)
}
