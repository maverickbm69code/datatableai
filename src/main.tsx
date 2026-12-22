import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import App from "./App";
import "./index.css";

const container = document.getElementById("root");
if (!container) throw new Error("Élément #root introuvable.");

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// Les pages prérendues au build sont reprises telles quelles ; la 404 et le mode développement repartent de zéro.
if (container.hasAttribute("data-prerendered")) hydrateRoot(container, app);
else createRoot(container).render(app);
