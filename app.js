import "dotenv/config";
import express from "express";
import utilizadorRoutes from "./routes/utilizador.routes.js";
import bebeRoutes from "./routes/bebe.routes.js";
import marcoRoutes from "./routes/marco.routes.js";
import fotografiaRoutes from "./routes/fotografia.routes.js";

const app = express();
const port = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", "./views");

app.use(express.json());
app.use("/static", express.static("public"));
app.use(
  "/bootstrap",
  express.static("node_modules/bootstrap/dist")
);

app.get("/", (request, response) => {
  response.render("pages/index", {
    titulo: "BabyBook"
  });
});
app.get("/diario", (request, response) => {
  response.render("pages/diario", {
    titulo: "BabyBook — Diário"
  });
});
app.get("/perfil", (request, response) => {
  response.render("pages/perfil", {
    titulo: "BabyBook - Perfil"
  });
});
app.use("/api/utilizadores", utilizadorRoutes);
app.use("/api/bebes", bebeRoutes);
app.use("/api/marcos", marcoRoutes);
app.use("/api/fotografias", fotografiaRoutes);

app.use((request, response) => {
  response.status(404).json({ erro: "Rota não encontrada" });
});

app.use((erro, request, response, next) => {
  console.error(erro);
  response.status(500).json({ erro: "Erro interno" });
});

app.listen(port, () => {
  console.log(`Servidor em http://localhost:${port}`);
});