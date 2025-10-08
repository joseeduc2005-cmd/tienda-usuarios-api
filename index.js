require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const { initPoolWithRetry } = require("./db");
const { globalLimiter } = require("./middlewares/ratelimit");

const usuariosRoutes = require("./routes/usuarios.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();

// Seguridad y utilidades
app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(morgan("combined"));
app.use(globalLimiter);
app.use(express.json());

// Health
app.get("/health", (_req, res) => res.status(200).json({ status: "ok" }));

// Auth público
app.use("/api/auth", authRoutes);

// Usuarios (protegido por middlewares dentro de las rutas)
app.use("/api/usuarios", usuariosRoutes);

// 404
app.use((req, res) => res.status(404).json({ message: "Ruta no encontrada" }));

// Arranque
(async () => {
  try {
    await initPoolWithRetry();
    const port = process.env.PORT || 3000;
    app.listen(port, () => {
      console.log(`Servidor corriendo en http://localhost:${port}`);
      console.log(`Auth: POST /api/auth/register, POST /api/auth/login, GET /api/auth/me`);
      console.log(`Usuarios (admin): /api/usuarios`);
    });
  } catch (err) {
    console.error("Error al iniciar servidor:", err.message);
    process.exit(1);
  }
})();
