import express from "express";
import React from "react";
import { renderToString } from "react-dom/server";
import App from "./pages/index";

const app = express();
app.use(express.static("public"));
const content = renderToString(<App />);

app.get("/", (req, res) =>
  res.send(`
<html>
   <head>
       <title>Tiny React SSR</title>
   </head>
   <body>
    <div id='root' data-from="ssr">${content}</div>
   <script>
    window.__rootEl = document.getElementById('root');
    window.__firstChild = window.__rootEl.firstChild;
    </script>

    <script>
    setTimeout(() => {
        const s = document.createElement('script');
        s.src = '/client.bundle.js';
        document.body.appendChild(s);
    }, 3000);
    </script>

   </body>
</html>
`)
);

app.listen(3000, () => console.log("listening on port 3000!"));
