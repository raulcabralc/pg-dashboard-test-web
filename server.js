require("dotenv").config({ quiet: true });
const express = require("express");
const path = require("path");
const { pgDashboard } = require("pg-dashboard");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const isProduction =
  process.env.VERCEL === "1" || process.env.NODE_ENV === "production";
const dashboardSsl = isProduction ? { rejectUnauthorized: false } : undefined;

app.use(
  "/admin/db",
  pgDashboard({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    maxConnections: 5,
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
