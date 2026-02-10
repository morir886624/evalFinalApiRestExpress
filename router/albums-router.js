const express = require("express")
const albumController = require("../controller/album.controller")
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware")
const router = express.Router()

// ═══════════════════════════════════════════════════════════════
// ROUTES PUBLIQUES (pas d'authentification requise)
// ═══════════════════════════════════════════════════════════════

//  GET /albums afficher tous les albums
router.get("/", albumController.getAllAlbums)


//  GET /albums/:id afficher un album
router.get("/:id", albumController.getAlbumById)

// post /albums - Créer un album 
router.post( "/", authMiddleware, albumController.createAlbum )


//  PUT /albums/:id  Modifier un album
router.put( "/:id", authMiddleware, albumController.updateAlbum )


//  DELETE /albums/:id Supprimer un album
router.delete( "/:id", authMiddleware, adminMiddleware, albumController.deleteAlbum )

module.exports = router
