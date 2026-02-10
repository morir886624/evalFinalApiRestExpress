const express = require("express")
const artistController = require("../controller/artist.controller")
const { authMiddleware, adminMiddleware } = require("../middleware/auth.middleware")

const router = express.Router()

//  GET /artists - Liste tous les artistes
router.get("/", artistController.getAllArtists)


// GET /artists/:id - Détail d'un artiste avec ses albums
router.get("/:id", artistController.getArtistById)



//  POST /artists - Créer un artiste
router.post( "/", authMiddleware, adminMiddleware, artistController.createArtist )

// PUT /artists/:id - Modifier un artiste
router.put( "/:id", authMiddleware, adminMiddleware, artistController.updateArtist )

// DELETE /artists/:id - Supprimer un artiste
router.delete("/:id", authMiddleware, adminMiddleware, artistController.deleteArtist)

module.exports = router
