import express from "express";

import autenticacaoRoutes from "./routes/autenticacaoRoutes.js";

const app = express();

app.use(express.json());

app.use("/autenticacao", autenticacaoRoutes);

// app.use("/movimentacoes", movimentacaoRoutes);

// app.use("/categorias", categoriaRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
