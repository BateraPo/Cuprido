import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import App from "./App"
import { ContaProvider } from "./contexts/ContaContext"
import "./App.css"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ContaProvider>
        <App />
      </ContaProvider>
    </BrowserRouter>
  </StrictMode>
)
