// controllers/auth.controller.js
const { getPool } = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

function signToken(user) {
  const payload = { id: user.id, email: user.email, rol: user.rol };
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || "1h" });
}

function toPublicUser(r) {
  return {
    id: r.id, nombre: r.nombre, apellido: r.apellido, email: r.email,
    telefono: r.telefono, rol: r.rol, fecha_nacimiento: r.fecha_nacimiento,
    direccion: r.direccion, activo: !!r.activo, created_at: r.created_at, updated_at: r.updated_at
  };
}

exports.register = async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, password, rol = "cliente", fecha_nacimiento, direccion } = req.body;

    const pool = getPool();
    const [dup] = await pool.query("SELECT id FROM usuarios WHERE email = ? OR telefono = ?", [email, telefono || null]);
    if (dup.length) return res.status(409).json({ message: "Email o teléfono ya registrado" });

    const salt = bcrypt.genSaltSync(10);
    const password_hash = bcrypt.hashSync(password, salt);

    const [result] = await pool.query(
      `INSERT INTO usuarios (nombre, apellido, email, telefono, password_hash, rol, fecha_nacimiento, direccion)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [nombre, apellido, email, telefono || null, password_hash, rol, fecha_nacimiento || null, direccion || null]
    );

    const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [result.insertId]);
    const user = rows[0];
    const token = signToken(user);
    res.status(201).json({ token, user: toPublicUser(user) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Error en registro" });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    if (!rows.length) return res.status(401).json({ message: "Credenciales inválidas" });

    const user = rows[0];
    const ok = bcrypt.compareSync(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

    const token = signToken(user);
    res.status(200).json({ token, user: toPublicUser(user) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Error en login" });
  }
};

exports.me = async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [req.user.id]);
    if (!rows.length) return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(200).json(toPublicUser(rows[0]));
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: "Error obteniendo perfil" });
  }
};
