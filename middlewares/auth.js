// middlewares/auth.js
const jwt = require("jsonwebtoken");

function isAuth(req, res, next) {
  const hdr = req.headers.authorization || "";
  const [type, token] = hdr.split(" ");
  if (type !== "Bearer" || !token) {
    return res.status(401).json({ message: "No autenticado" });
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload; // { id, email, rol }
    return next();
  } catch (e) {
    return res.status(401).json({ message: "Token inválido o expirado" });
  }
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ message: "No autenticado" });
    if (!roles.includes(req.user.rol)) {
      return res.status(403).json({ message: "No autorizado" });
    }
    next();
  };
}

module.exports = { isAuth, requireRole };
