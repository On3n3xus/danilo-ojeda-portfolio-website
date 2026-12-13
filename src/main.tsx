import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing application root");
}

const content = (
  <StrictMode>
    <App urlPath={window.location.pathname} />
    <Analytics />
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, content);
else createRoot(root).render(content);
