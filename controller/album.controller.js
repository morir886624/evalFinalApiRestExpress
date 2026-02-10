const albumService = require("../service/album.service")

// ALBUM CONTROLLER

//  GET /albums - Récupérer TOUS les albums 
const getAllAlbums = async (req, res) => {
    try {
        const albums = await albumService.getAllAlbums()
        res.status(200).json({
            success: true,
            data: albums
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

//  GET /albums/:id - Récupérer UN album 
const getAlbumById = async (req, res) => {
    try {
        const albumId = req.params.id
        const album = await albumService.getAlbumById(albumId)
        res.status(200).json({
            success: true,
            data: album
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

//  POST /albums - Créer un album 
const createAlbum = async (req, res) => {
    try {
        // Récupérer les données du body
        const { title, description, releaseDate, artistId, coverUrl } = req.body


        // Appeler le service
        const newAlbum = await albumService.createAlbum({
            title,
            description,
            releaseDate,
            coverUrl,
            artistId
        })

        res.status(201).json({
            success: true,
            data: newAlbum
        })
    } catch (error) {

        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

//  PUT /albums/:id - Modifier un album 
const updateAlbum = async (req, res) => {
    try {
        const albumId = req.params.id
        const { title, description, releaseDate, artistId,coverUrl } = req.body

        // Appeler le service
        const updated = await albumService.updateAlbum(albumId, {
            title,
            description,
            releaseDate,
            coverUrl,
            artistId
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

//  DELETE /albums/:id - Supprimer un album (ADMIN)
const deleteAlbum = async (req, res) => {
    try {
        const albumId = req.params.id

        // Appeler le service
        await albumService.deleteAlbum(albumId)

        res.status(200).json({
            success: true,
            message: "Album deleted successfully"
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

module.exports = {
    getAllAlbums,
    getAlbumById,
    createAlbum,
    updateAlbum,
    deleteAlbum
}
