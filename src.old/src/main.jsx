import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { LangProvider } from "./hooks/useLang.jsx";
import { ThemeProvider } from "./hooks/useTheme.jsx";
import { BagProvider } from "./hooks/useBag.jsx";
import "./styles/variables.css";
import "./styles/base.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider>
        <LangProvider>
          <BagProvider>
            <App />
          </BagProvider>
        </LangProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
