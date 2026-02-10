const express = require('express');
const authController = require("../controller/auth.controller")


const router = express.Router();

// Routes d'authentification
router.post("/register", authController.register)

// Route de connexion
router.post("/login", authController.login)



module.exports = router;
