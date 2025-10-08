const { getPool } = require("../db");
const bcrypt = require("bcryptjs");

function toPublicUser(row) {
  return {
    id: row.id,
    nombre: row.nombre,
    apellido: row.apellido,
    email: row.email,
    telefono: row.telefono,
    rol: row.rol,
    fecha_nacimiento: row.fecha_nacimiento,
    direccion: row.direccion,
    activo: !!row.activo,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

exports.list = async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM usuarios ORDER BY id DESC");
    res.status(200).json(rows.map(toPublicUser));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error listando usuarios" });
  }
};

exports.create = async (req, res) => {
  try {
    const { nombre, apellido, email, telefono, password, rol = "cliente" } = req.body;
    const salt = bcrypt.genSaltSync(10);
    const password_hash = bcrypt.hashSync(password, salt);
    const pool = getPool();
    const [result] = await pool.query(
      "INSERT INTO usuarios (nombre, apellido, email, telefono, password_hash, rol) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, apellido, email, telefono, password_hash, rol]
    );
    res.status(201).json({ id: result.insertId, nombre, apellido, email, telefono, rol });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error creando usuario" });
  }
};

exports.getById = async (req, res) => {
  try {
    const id = req.params.id;
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(200).json(toPublicUser(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error obteniendo usuario" });
  }
};

exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const { nombre, apellido, telefono, direccion } = req.body;
    const pool = getPool();
    await pool.query(
      "UPDATE usuarios SET nombre=?, apellido=?, telefono=?, direccion=? WHERE id=?",
      [nombre, apellido, telefono, direccion, id]
    );
    res.status(200).json({ message: "Usuario actualizado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error actualizando usuario" });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = req.params.id;
    const pool = getPool();
    const [result] = await pool.query("DELETE FROM usuarios WHERE id = ?", [id]);
    if (result.affectedRows === 0) return res.status(404).json({ message: "Usuario no encontrado" });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error eliminando usuario" });
  }
};
