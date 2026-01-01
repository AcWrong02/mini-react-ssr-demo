import React from "react";
import { createRoot } from "react-dom/client";
import App from "./pages/index";

const root = createRoot(document.getElementById("root"));
root.render(<App />);

setTimeout(() => {
  const currentFirstChild = root.firstChild;
  console.log("DOM reused:", currentFirstChild === window.__firstChild);
}, 0);
