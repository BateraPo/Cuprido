import { fotoDoUsuario } from "./imagensService"

const CHAVE = "meuPerfil"

export const formVazio = {
  firstName: "",
  lastName: "",
  maidenName: "",
  username: "",
  email: "",
  phone: "",
  age: "",
  gender: "female",
  sexualidade: "",
  birthDate: "",
  image: "",
  bloodGroup: "",
  height: "",
  weight: "",
  eyeColor: "",
  hairColor: "",
  hairType: "",
  university: "",
  address: "",
  bairro: "",
  city: "",
  state: "",
  stateCode: "",
  postalCode: "",
  country: "",
  companyName: "",
  department: "",
  title: "",
}

export function lerPerfil() {
  const texto = localStorage.getItem(CHAVE)
  if (texto === null) {
    return null
  }
  const perfil = JSON.parse(texto)
  if (perfil.image.includes("randomuser.me")) {
    perfil.image = fotoDoUsuario(perfil.id, perfil.firstName)
  }
  return perfil
}

export function salvarPerfil(perfil) {
  localStorage.setItem(CHAVE, JSON.stringify(perfil))
}

export function apagarPerfil() {
  localStorage.removeItem(CHAVE)
}

export function perfilParaForm(p) {
  return {
    firstName: p.firstName,
    lastName: p.lastName,
    maidenName: p.maidenName,
    username: p.username,
    email: p.email,
    phone: p.phone,
    age: p.age,
    gender: p.gender,
    sexualidade: p.sexualidade || "",
    birthDate: p.birthDate,
    image: p.image.includes("dicebear.com") ? "" : p.image,
    bloodGroup: p.bloodGroup,
    height: p.height || "",
    weight: p.weight || "",
    eyeColor: p.eyeColor,
    hairColor: p.hair.color,
    hairType: p.hair.type,
    university: p.university,
    address: p.address.address,
    bairro: p.bairro || "",
    city: p.address.city,
    state: p.address.state,
    stateCode: p.address.stateCode,
    postalCode: p.address.postalCode,
    country: p.address.country,
    companyName: p.company.name,
    department: p.company.department,
    title: p.company.title,
  }
}

export function formParaPerfil(f, perfilAnterior) {
  let id = Math.floor(Math.random() * 99) + 1
  if (perfilAnterior !== null) {
    id = perfilAnterior.id
  }
  let imagem = f.image.trim()
  if (imagem === "") {
    imagem = fotoDoUsuario(id, f.firstName)
  }
  return {
    id: id,
    firstName: f.firstName.trim(),
    lastName: f.lastName.trim(),
    maidenName: f.maidenName.trim(),
    username: f.username.trim(),
    email: f.email.trim(),
    phone: f.phone.trim(),
    age: Number(f.age),
    gender: f.gender,
    sexualidade: f.sexualidade,
    birthDate: f.birthDate,
    image: imagem,
    bloodGroup: f.bloodGroup,
    height: Number(f.height),
    weight: Number(f.weight),
    eyeColor: f.eyeColor.trim(),
    hair: {
      color: f.hairColor.trim(),
      type: f.hairType.trim(),
    },
    university: f.university.trim(),
    bairro: f.bairro.trim(),
    address: {
      address: f.address.trim(),
      city: f.city.trim(),
      state: f.state.trim(),
      stateCode: f.stateCode.trim(),
      postalCode: f.postalCode.trim(),
      country: f.country.trim(),
    },
    company: {
      name: f.companyName.trim(),
      department: f.department.trim(),
      title: f.title.trim(),
    },
  }
}

export function perfilCompleto(perfil) {
  if (perfil === null) {
    return false
  }
  if (!perfil.bairro || !perfil.sexualidade) {
    return false
  }
  if (!perfil.firstName || !perfil.lastName || !perfil.email || !perfil.age) {
    return false
  }
  if (!perfil.address.city) {
    return false
  }
  return true
}
