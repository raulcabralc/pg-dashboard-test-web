require("dotenv").config({ quiet: true });
const express = require("express");
const path = require("path");
const { pgDashboard } = require("pg-dashboard");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(
  "/admin/db",
  pgDashboard({
    connectionString: process.env.DATABASE_URL,
    enableCrud: true,
    enableFunctions: true,
  }),
);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Rodando localmente na porta ${PORT}`);
  });
}

module.exports = app;
