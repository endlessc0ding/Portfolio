import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./app/styles/index.scss";
import { App } from "./app/App";
import { BrowserRouter } from "react-router";
import "../config/I18n/i18n";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div>{"Loading..."}</div>}>
        <App />
      </Suspense>
    </BrowserRouter>
  </StrictMode>
);
