import { temInteresseEm } from "./extrasService"

const CHAVE_MATCHES = "matches"
const CHAVE_SUPER = "superLikeUsado"

function hoje() {
  const d = new Date()
  const mes = String(d.getMonth() + 1).padStart(2, "0")
  const dia = String(d.getDate()).padStart(2, "0")
  return d.getFullYear() + "-" + mes + "-" + dia
}

export function calcularChance(meu, pessoa) {
  if (!temInteresseEm(meu, pessoa.gender) || !temInteresseEm(pessoa, meu.gender)) {
    return 0
  }

  let chance = 8

  const diferencaIdade = Math.abs(meu.age - pessoa.age)
  if (diferencaIdade <= 3) {
    chance += 10
  } else if (diferencaIdade <= 7) {
    chance += 5
  } else if (diferencaIdade > 15) {
    chance -= 5
  }

  if (pessoa.distancia <= 5) {
    chance += 10
  } else if (pessoa.distancia <= 15) {
    chance += 5
  }

  if (meu.address.city.trim().toLowerCase() === pessoa.address.city.toLowerCase()) {
    chance += 10
  }

  if (meu.bairro.trim().toLowerCase() === pessoa.bairro.toLowerCase()) {
    chance += 5
  }

  if (meu.university && meu.university.trim().toLowerCase() === pessoa.university.toLowerCase()) {
    chance += 8
  }

  if (chance < 2) {
    chance = 2
  }
  if (chance > 40) {
    chance = 40
  }
  return chance
}

export function deuMatch(meu, pessoa) {
  return Math.random() * 100 < calcularChance(meu, pessoa)
}

export function lerMatches() {
  const texto = localStorage.getItem(CHAVE_MATCHES)
  if (texto === null) {
    return []
  }
  return JSON.parse(texto)
}

export function salvarMatches(lista) {
  localStorage.setItem(CHAVE_MATCHES, JSON.stringify(lista))
}

export function superLikeDisponivel() {
  return localStorage.getItem(CHAVE_SUPER) !== hoje()
}

export function usarSuperLike() {
  localStorage.setItem(CHAVE_SUPER, hoje())
}
