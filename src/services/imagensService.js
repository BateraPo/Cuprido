export function fotoDoUsuario(id, nome) {
  const semente = encodeURIComponent(nome + "-" + id)
  return `https://api.dicebear.com/9.x/adventurer/svg?seed=${semente}&backgroundColor=ffd5dc,ffdfbf,c0aede,b6e3f4,d1f4d9`
}

export function colocarFoto(usuario) {
  return { ...usuario, image: fotoDoUsuario(usuario.id, usuario.firstName) }
}

export function colocarFotos(dados) {
  return { ...dados, users: dados.users.map(colocarFoto) }
}
