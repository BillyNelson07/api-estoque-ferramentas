import "dotenv/config";
import express from "express";
import sequelize from "./src/db/db.js";
import Ferramenta from "./src/db/models/Ferramenta.js";
import Unidade from "./src/db/models/Unidade.js";
import Usuario from "./src/db/models/Usuario.js";
import usuarioRoutes from "./src/routes/usuariosRoutes.js";
import ferramentaRoutes from "./src/routes/ferramentaRoutes.js";
import unidadeRoutes from "./src/routes/unidadeRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ mensagem: "API de controle de ferramentas funcionando!" });
});

app.use("/usuario", usuarioRoutes);
app.use("/ferramenta", ferramentaRoutes);
app.use("/unidade", unidadeRoutes);

async function iniciar() {
  try {
    await sequelize.authenticate(() => {
      console.log("Autenticado com o banco de dados");
    });
    await sequelize.sync({ force: true }, () => {
      console.log("Modelos dos banco criados");
    });
    console.log("Banco de dados conectado!");

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  } catch (erro) {
    console.error("Erro ao conectar no banco:", erro);
    process.exit(1);
  }
}

iniciar();
