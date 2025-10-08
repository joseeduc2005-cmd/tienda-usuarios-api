// routes/auth.routes.js
const express = require("express");
const { body, validationResult } = require("express-validator");
const { loginLimiter } = require("../middlewares/ratelimit");
const ctrl = require("../controllers/auth.controller");
const { isAuth } = require("../middlewares/auth");

const router = express.Router();

function validate(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ message: "Validación fallida", errors: errors.array() });
  next();
}

router.post(
  "/register",
  [
    body("nombre").isString().trim().notEmpty(),
    body("apellido").isString().trim().notEmpty(),
    body("email").isEmail().normalizeEmail(),
    body("password").isString().isLength({ min: 6 }),
    body("telefono").optional({ nullable: true }).isString().trim().isLength({ min: 5 })
  ],
  validate,
  ctrl.register
);

router.post(
  "/login",
  loginLimiter,
  [
    body("email").isEmail().normalizeEmail(),
    body("password").isString().isLength({ min: 6 })
  ],
  validate,
  ctrl.login
);

router.get("/me", isAuth, ctrl.me);

module.exports = router;
