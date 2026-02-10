const albumRepository = require("../repository/album.repository")
const artistRepository = require("../repository/artist.repository")

// ALBUM SERVICE

//  Récupérer TOUS les albums
const getAllAlbums = async () => {
    try {
        const albums = await albumRepository.getAllAlbums()
        return albums
    } catch (error) {
        throw {
            status: 500,
            message: "Error fetching albums"
        }
    }
}

//  Récupérer UN album par ID
const getAlbumById = async (albumId) => {
    // Vérifier que l'ID est valide
    if (!albumId || isNaN(albumId)) {
        throw {
            status: 400,
            message: "Invalid album ID"
        }
    }

    // Chercher l'album
    const album = await albumRepository.getAlbumById(parseInt(albumId))
    
    if (!album) {
        throw {
            status: 404,
            message: "Album not found"
        }
    }

    return album
}

//  Créer un album 
const createAlbum = async (albumData) => {
    // Validation: titre obligatoire
    if (!albumData.title || albumData.title.trim() === "") {
        throw {
            status: 400,
            message: "Album title is required"
        }
    }

    // Validation: artistId obligatoire
    if (!albumData.artistId || isNaN(albumData.artistId)) {
        throw {
            status: 400,
            message: "Artist ID is required"
        }
    }

    // Validation: vérifier que l'artiste existe
    const artist = await artistRepository.getArtistById(parseInt(albumData.artistId))
    if (!artist) {
        throw {
            status: 404,
            message: "Artist not found"
        }
    }

    // Validation: date de release (si fournie)
    if (albumData.releaseDate) {
        const date = new Date(albumData.releaseDate)
        if (isNaN(date.getTime())) {
            throw {
                status: 400,
                message: "Invalid release date format"
            }
        }
    }

    // Créer l'album
    const newAlbum = await albumRepository.createAlbum({
        title: albumData.title.trim(),
        description: albumData.description || null,
        releaseDate: albumData.releaseDate || new Date(),
        coverUrl: albumData.coverUrl || null,
        artistId: parseInt(albumData.artistId)
    })

    return newAlbum
}

//  Modifier un album (authentifié)
const updateAlbum = async (albumId, albumData) => {
    // Vérifier que l'ID est valide
    if (!albumId || isNaN(albumId)) {
        throw {
            status: 400,
            message: "Invalid album ID"
        }
    }

    // Vérifier que l'album existe
    const album = await albumRepository.getAlbumById(parseInt(albumId))
    if (!album) {
        throw {
            status: 404,
            message: "Album not found"
        }
    }

    // Validation: titre peut être modifié mais ne peut pas être vide
    if (albumData.title !== undefined && albumData.title.trim() === "") {
        throw {
            status: 400,
            message: "Album title cannot be empty"
        }
    }

    // Si artistId est modifié, vérifier qu'il existe
    if (albumData.artistId && albumData.artistId !== album.artistId) {
        const artist = await artistRepository.getArtistById(parseInt(albumData.artistId))
        if (!artist) {
            throw {
                status: 404,
                message: "Artist not found"
            }
        }
    }

    // Validation: date de release (si fournie)
    if (albumData.releaseDate) {
        const date = new Date(albumData.releaseDate)
        if (isNaN(date.getTime())) {
            throw {
                status: 400,
                message: "Invalid release date format"
            }
        }
    }

    // Mettre à jour l'album
    const updated = await albumRepository.updateAlbum(parseInt(albumId), {
        title: albumData.title !== undefined ? albumData.title.trim() : album.title,
        description: albumData.description !== undefined ? albumData.description : album.description,
        releaseDate: albumData.releaseDate ? new Date(albumData.releaseDate) : album.releaseDate,
        coverUrl: albumData.coverUrl !== undefined ? albumData.coverUrl : album.coverUrl,
        artistId: albumData.artistId || album.artistId
    })

    return updated
}

//  Supprimer un album 
const deleteAlbum = async (albumId) => {
    // Vérifier que l'ID est valide
    if (!albumId || isNaN(albumId)) {
        throw {
            status: 400,
            message: "Invalid album ID"
        }
    }

    // Vérifier que l'album existe
    const album = await albumRepository.getAlbumById(parseInt(albumId))
    if (!album) {
        throw {
            status: 404,
            message: "Album not found"
        }
    }

    // Supprimer l'album
    await albumRepository.deleteAlbum(parseInt(albumId))

    return {
        message: "Album deleted successfully"
    }
}

module.exports = {
    getAllAlbums,
    getAlbumById,
    createAlbum,
    updateAlbum,
    deleteAlbum
}
