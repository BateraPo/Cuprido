import { createContext, useContext, useEffect, useState } from "react"

const TemaContext = createContext()

function temaInicial() {
  const salvo = localStorage.getItem("tema")
  if (salvo === "claro" || salvo === "escuro") {
    return salvo
  }
  if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "escuro"
  }
  return "claro"
}

export function TemaProvider({ children }) {
  const [tema, setTema] = useState(temaInicial)

  useEffect(() => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem("tema", tema)
  }, [tema])

  function alternarTema() {
    setTema(tema === "escuro" ? "claro" : "escuro")
  }

  return <TemaContext.Provider value={{ tema, escuro: tema === "escuro", alternarTema }}>{children}</TemaContext.Provider>
}

export function useTema() {
  return useContext(TemaContext)
}
