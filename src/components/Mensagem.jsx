function Mensagem({ tipo, texto }) {
  if (!texto) {
    return null
  }
  return (
    <p className={"mensagem " + tipo} role={tipo === "erro" ? "alert" : "status"}>
      {texto}
    </p>
  )
}

export default Mensagem
