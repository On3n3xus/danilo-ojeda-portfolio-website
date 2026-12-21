import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import App from "./App";
import "./styles.css";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Missing application root");
}

const localPreview = ["localhost", "127.0.0.1", "[::1]"].includes(window.location.hostname);
const content = (
  <StrictMode>
    <App urlPath={window.location.pathname} />
    {!localPreview && <Analytics />}
  </StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, content);
else createRoot(root).render(content);
