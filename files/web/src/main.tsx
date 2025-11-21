import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App";
import { MediaConfigProvider } from "./hooks/useMediaConfig";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MediaConfigProvider>
        <App />
      </MediaConfigProvider>
    </BrowserRouter>
  </StrictMode>,
);
