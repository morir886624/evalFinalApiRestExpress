const artistRepository = require("../repository/artist.repository")

//  ARTIST SERVICE

// Récupérer tous les artistes (public)
const getAllArtists = async () => {
    try {
        const artists = await artistRepository.getAllArtists()
        return artists
    } catch (error) {
        throw {
            status: 500,
            message: "Error fetching artists"
        }
    }
}

//  Récupérer un artiste par ID (public)
const getArtistById = async (artistId) => {
    // Validation
    if (!artistId || isNaN(artistId)) {
        throw {
            status: 400,
            message: "Invalid artist ID"
        }
    }

    // Chercher l'artiste
    const artist = await artistRepository.getArtistById(parseInt(artistId))
    
    if (!artist) {
        throw {
            status: 404,
            message: "Artist not found"
        }
    }

    return artist
}

//  Créer un artiste (admin only)
const createArtist = async (artistData) => {
    // Validation
    if (!artistData.name) {
        throw {
            status: 400,
            message: "Artist name is required"
        }
    }

    if (artistData.name.trim().length === 0) {
        throw {
            status: 400,
            message: "Artist name cannot be empty"
        }
    }

    // Vérifier que le nom est unique
    const existingArtist = await artistRepository.getAllArtists()
    if (existingArtist.some(a => a.name.toLowerCase() === artistData.name.toLowerCase())) {
        throw {
            status: 409,
            message: "Artist name already exists"
        }
    }

    // Créer l'artiste
    const newArtist = await artistRepository.createArtist({
        name: artistData.name.trim(),
        bio: artistData.bio || null,
        photoUrl: artistData.photoUrl || null
    })

    return newArtist
}

//  Modifier un artiste (admin only)
const updateArtist = async (artistId, artistData) => {
    // Validation ID
    if (!artistId || isNaN(artistId)) {
        throw {
            status: 400,
            message: "Invalid artist ID"
        }
    }

    // Vérifier que l'artiste existe
    const artist = await artistRepository.getArtistById(parseInt(artistId))
    if (!artist) {
        throw {
            status: 404,
            message: "Artist not found"
        }
    }

    // Validation champs
    if (artistData.name && artistData.name.trim().length === 0) {
        throw {
            status: 400,
            message: "Artist name cannot be empty"
        }
    }

    // Vérifier unicité du nom si modifié
    if (artistData.name && artistData.name !== artist.name) {
        const existingArtist = await artistRepository.getAllArtists()
        if (existingArtist.some(a => a.name.toLowerCase() === artistData.name.toLowerCase())) {
            throw {
                status: 409,
                message: "Artist name already exists"
            }
        }
    }

    // Mettre à jour
    const updated = await artistRepository.updateArtist(parseInt(artistId), {
        name: artistData.name || artist.name,
        bio: artistData.bio !== undefined ? artistData.bio : artist.bio,
        photoUrl: artistData.photoUrl !== undefined ? artistData.photoUrl : artist.photoUrl
    })

    return updated
}

// Supprimer un artiste (admin only)
const deleteArtist = async (artistId) => {
    // Validation ID
    if (!artistId || isNaN(artistId)) {
        throw {
            status: 400,
            message: "Invalid artist ID"
        }
    }

    // Vérifier que l'artiste existe
    const artist = await artistRepository.getArtistById(parseInt(artistId))
    if (!artist) {
        throw {
            status: 404,
            message: "Artist not found"
        }
    }

    // Supprimer l'artiste
    await artistRepository.deleteArtist(parseInt(artistId))

    return {
        message: "Artist deleted successfully"
    }
}

module.exports = {
    getAllArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist
}
