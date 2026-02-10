const artistService = require("../service/artist.service")

//  ARTIST CONTROLLER

//  GET /artists - Liste tous les artistes PUBLIC
const getAllArtists = async (req, res) => {
    try {
        const artists = await artistService.getAllArtists()
        res.status(200).json({
            success: true,
            data: artists
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

//  GET /artists/:id - Récupère un artiste  PUBLIC
const getArtistById = async (req, res) => {
    try {
        const artistId = req.params.id
        const artist = await artistService.getArtistById(artistId)
        res.status(200).json({
            success: true,
            data: artist
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

//  POST /artists - Créer un artiste (ADMIN ONLY)
const createArtist = async (req, res) => {
    try {
        // Recuperer les donnees du body
        const { name, bio, photoUrl } = req.body

        // Appeler le service
        const newArtist = await artistService.createArtist({
            name,
            bio,
            photoUrl
        })

        res.status(201).json({
            success: true,
            data: newArtist
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

//  PUT /artists/:id - Modifier un artiste ADMIN_ONLY
const updateArtist = async (req, res) => {
    try {
        const artistId = req.params.id
        const { name, bio , photoUrl} = req.body

        // Appeler le service
        const updated = await artistService.updateArtist(artistId, {
            name,
            bio,
            photoUrl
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

//  DELETE /artists/:id - Supprimer un artiste ADMIN_ONLY
const deleteArtist = async (req, res) => {
    try {
        const artistId = req.params.id
        
        // Appeler le service
        await artistService.deleteArtist(artistId)

        res.status(200).json({
            success: true,
            message: "Artist deleted successfully"
        })
    } catch (error) {
        res.status(error.status || 500).json({
            success: false,
            error: error.message
        })
    }
}

module.exports = {
    getAllArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist
}
