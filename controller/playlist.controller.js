const playlistService = require("../service/playlist.service")

// CONTROLLER



// POST /playlists - Creer une playlist 
const createPlaylist = async (req, res) => {
    try {
        
        const userId = req.user.id
        
        // Recuperer les donnees du body
        const { name, description } = req.body

        // Appeler le service
        const newPlaylist = await playlistService.createPlaylist(userId, {
            name,
            description
        })

        res.status(201).json({
            success: true,
            data: newPlaylist
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}


// GET /playlists/me - Voir MES playlists 
const getMyPlaylists = async (req, res) => {
    try {
        
        const userId = req.user.id

        // Appeler le service
        const playlists = await playlistService.getMyPlaylists(userId)

        res.status(200).json({
            success: true,
            data: playlists
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}



// GET /playlists/:id - Voir une playlist 
const getPlaylistById = async (req, res) => {
    try {
        const playlistId = req.params.id

        // Appeler le service
        const playlist = await playlistService.getPlaylistById(playlistId)

        res.status(200).json({
            success: true,
            data: playlist
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

// PUT /playlists/:id - Modifier une playlist 
const updatePlaylist = async (req, res) => {
    try {
        const playlistId = req.params.id
        const userId = req.user.id
        const isAdmin = req.user.role === "ADMIN"

        
        const { name, description } = req.body

        // Appeler le service
        const updated = await playlistService.updatePlaylist(playlistId, userId, isAdmin, {
            name,
            description
        })

        res.status(200).json({
            success: true,
            data: updated
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

// DELETE /playlists/:id - Supprimer une playlist 
const deletePlaylist = async (req, res) => {
    try {
        const playlistId = req.params.id
        const userId = req.user.id
        const isAdmin = req.user.role === "ADMIN"

        // Appeler le service
        await playlistService.deletePlaylist(playlistId, userId, isAdmin)

        res.status(200).json({
            success: true,
            message: "Playlist deleted successfully"
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

// POST /playlists/:id/albums - Ajouter un album 
const addAlbumToPlaylist = async (req, res) => {
    try {
        const playlistId = req.params.id
        const albumId = req.body.albumId
        const userId = req.user.id
        const isAdmin = req.user.role === "ADMIN"

        // Appeler le service
        const updated = await playlistService.addAlbumToPlaylist(playlistId, albumId, userId, isAdmin)

        res.status(200).json({
            success: true,
            data: updated
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

// DELETE /playlists/:id/albums/:albumId - Retirer un album 
const removeAlbumFromPlaylist = async (req, res) => {
    try {
        const playlistId = req.params.id
        const albumId = req.params.albumId
        const userId = req.user.id
        const isAdmin = req.user.role === "ADMIN" || "admin"

        // Appeler le service
        const updated = await playlistService.removeAlbumFromPlaylist(playlistId, albumId, userId, isAdmin)

        res.status(200).json({
            success: true,
            data: updated
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

module.exports = {
    createPlaylist,
    getMyPlaylists,
    getPlaylistById,
    updatePlaylist,
    deletePlaylist,
    addAlbumToPlaylist,
    removeAlbumFromPlaylist
}
