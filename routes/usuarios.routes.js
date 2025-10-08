// routes/usuarios.routes.js (reemplazar contenido)
const express = require("express");
const { body, param, query, validationResult } = require("express-validator");
const ctrl = require("../controllers/usuarios.controller");
const { isAuth, requireRole } = require("../middlewares/auth");

const router = express.Router();

function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validación fallida", errors: errors.array() });
  next();
}

// Solo ADMIN puede listar/gestionar usuarios
router.get(
  "/",
  isAuth, requireRole("admin"),
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 })
  ],
  handleValidation,
  ctrl.list
);

router.get(
  "/:id",
  isAuth, requireRole("admin"),
  [param("id").isInt({ min: 1 })],
  handleValidation,
  ctrl.getById
);

router.post(
  "/",
  isAuth, requireRole("admin"),
  [
    body("nombre").isString().trim().notEmpty(),
    body("apellido").isString().trim().notEmpty(),
    body("email").isEmail().normalizeEmail(),
    body("telefono").optional({ nullable: true }).isString().trim().isLength({ min: 5 }),
    body("password").isString().isLength({ min: 6 }),
    body("rol").optional().isIn(["cliente", "admin"])
  ],
  handleValidation,
  ctrl.create
);

router.put(
  "/:id",
  isAuth, requireRole("admin"),
  [
    param("id").isInt({ min: 1 }),
    body("email").optional().isEmail().normalizeEmail(),
    body("telefono").optional({ nullable: true }).isString().trim().isLength({ min: 5 }),
    body("password").optional().isString().isLength({ min: 6 }),
    body("rol").optional().isIn(["cliente", "admin"])
  ],
  handleValidation,
  ctrl.update
);

router.delete(
  "/:id",
  isAuth, requireRole("admin"),
  [param("id").isInt({ min: 1 })],
  handleValidation,
  ctrl.remove
);

module.exports = router;
