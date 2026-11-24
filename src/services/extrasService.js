export const BAIRROS = ["Centro", "Jardim das Flores", "Vila Nova", "Alto da Colina", "Bela Vista", "Santa Cruz", "São José", "Boa Vista"]

export const SEXUALIDADES = ["heterossexual", "homossexual", "bissexual", "pansexual"]

const SEXUALIDADES_DOS_USUARIOS = ["heterossexual", "heterossexual", "heterossexual", "heterossexual", "heterossexual", "homossexual", "bissexual", "pansexual", "bissexual", "homossexual"]

export const filtrosIniciais = {
  distancia: 30,
  cidade: "",
  bairro: "",
  sexualidade: "",
  idadeMin: "",
  idadeMax: "",
}

export function colocarExtras(usuario) {
  return {
    ...usuario,
    distancia: (usuario.id * 7) % 30 + 1,
    bairro: BAIRROS[usuario.id % BAIRROS.length],
    sexualidade: SEXUALIDADES_DOS_USUARIOS[usuario.id % SEXUALIDADES_DOS_USUARIOS.length],
  }
}

export function temInteresseEm(pessoa, genero) {
  if (pessoa.sexualidade === "bissexual" || pessoa.sexualidade === "pansexual") {
    return true
  }
  const mesmoGenero = pessoa.sexualidade === "homossexual"
  if (mesmoGenero) {
    return pessoa.gender === genero
  }
  return pessoa.gender !== genero
}

export function filtrarPessoas(lista, filtros, meu) {
  return lista.filter((p) => {
    if (meu !== null) {
      if (!temInteresseEm(meu, p.gender)) {
        return false
      }
      if (!temInteresseEm(p, meu.gender)) {
        return false
      }
    }
    if (p.distancia > filtros.distancia) {
      return false
    }
    if (filtros.cidade.trim() !== "" && !p.address.city.toLowerCase().includes(filtros.cidade.trim().toLowerCase())) {
      return false
    }
    if (filtros.bairro !== "" && p.bairro !== filtros.bairro) {
      return false
    }
    if (filtros.sexualidade !== "" && p.sexualidade !== filtros.sexualidade) {
      return false
    }
    if (filtros.idadeMin !== "" && p.age < Number(filtros.idadeMin)) {
      return false
    }
    if (filtros.idadeMax !== "" && p.age > Number(filtros.idadeMax)) {
      return false
    }
    return true
  })
}
