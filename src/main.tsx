import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/bricolage-grotesque"
import "@fontsource-variable/jetbrains-mono"
import "@fontsource/ibm-plex-sans-arabic/500.css"
import "./index.css"
import App from "./App"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
