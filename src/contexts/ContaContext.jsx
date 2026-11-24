import { createContext, useContext, useState } from "react"

const ContaContext = createContext()

const SENHA_ADMIN = "admin123"

export function ContaProvider({ children }) {
  const [pro, setPro] = useState(localStorage.getItem("planoPro") === "sim")
  const [admin, setAdmin] = useState(localStorage.getItem("modoAdmin") === "sim")

  function assinarPro() {
    localStorage.setItem("planoPro", "sim")
    setPro(true)
  }

  function cancelarPro() {
    localStorage.removeItem("planoPro")
    setPro(false)
  }

  function entrarAdmin(senha) {
    if (senha !== SENHA_ADMIN) {
      return false
    }
    localStorage.setItem("modoAdmin", "sim")
    setAdmin(true)
    return true
  }

  function sairAdmin() {
    localStorage.removeItem("modoAdmin")
    setAdmin(false)
  }

  const valor = {
    pro,
    admin,
    acessoPro: pro || admin,
    assinarPro,
    cancelarPro,
    entrarAdmin,
    sairAdmin,
  }

  return <ContaContext.Provider value={valor}>{children}</ContaContext.Provider>
}

export function useConta() {
  return useContext(ContaContext)
}
