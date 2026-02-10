const express = require("express")
const playlistController = require("../controller/playlist.controller")
const { authMiddleware } = require("../middleware/auth.middleware")

const router = express.Router()

// POST /playlists - Creer une playlist
router.post("/", authMiddleware, playlistController.createPlaylist)

// GET /playlists/me - Voir MES playlists
router.get("/me", authMiddleware, playlistController.getMyPlaylists)

// GET /playlists/:id - Voir une playlist 
router.get("/:id", playlistController.getPlaylistById)

// PUT /playlists/:id - Modifier une playlist
router.put("/:id", authMiddleware, playlistController.updatePlaylist)

// DELETE /playlists/:id - Supprimer une playlist 
router.delete("/:id", authMiddleware, playlistController.deletePlaylist)

// POST /playlists/:id/albums - Ajouter un album 
router.post("/:id/albums", authMiddleware, playlistController.addAlbumToPlaylist)

// DELETE /playlists/:id/albums/:albumId - Retirer un album 
router.delete("/:id/albums/:albumId", authMiddleware, playlistController.removeAlbumFromPlaylist)

module.exports = router
