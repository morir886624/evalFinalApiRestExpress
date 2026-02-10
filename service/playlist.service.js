const playlistRepository = require("../repository/playlist.repository")
const albumRepository = require("../repository/album.repository")

// SERVICE - PLAYLIST
// =======================================================
// RESPONSABILITE: Logique metier
// -> Validation
// -> Appels repository
// -> Gestion erreurs metier
// =======================================================

// Recuperer TOUTES les playlists d'un utilisateur (authentifie)
const getMyPlaylists = async (userId) => {
    try {
        const playlists = await playlistRepository.getPlaylistsByUserId(userId)
        return playlists
    } catch (error) {
        throw {
            status: 500,
            message: "Error fetching playlists"
        }
    }
}

// Recuperer UNE playlist par ID (publique)
const getPlaylistById = async (playlistId) => {
    // Validation
    if (!playlistId || isNaN(playlistId)) {
        throw {
            status: 400,
            message: "Invalid playlist ID"
        }
    }

    // Chercher la playlist
    const playlist = await playlistRepository.getPlaylistById(parseInt(playlistId))
    
    if (!playlist) {
        throw {
            status: 404,
            message: "Playlist not found"
        }
    }

    return playlist
}

// Creer une playlist (authentifie)
const createPlaylist = async (userId, playlistData) => {
    // Validation
    if (!playlistData.name || playlistData.name.trim() === "") {
        throw {
            status: 400,
            message: "Playlist name is required"
        }
    }

    // Creer la playlist liee a l'utilisateur
    const newPlaylist = await playlistRepository.createPlaylist({
        name: playlistData.name.trim(),
        description: playlistData.description || null,
        userId: userId
    })

    return newPlaylist
}

// Modifier une playlist (propriétaire ou admin)
const updatePlaylist = async (playlistId, userId, isAdmin, playlistData) => {
    // Validation
    if (!playlistId || isNaN(playlistId)) {
        throw {
            status: 400,
            message: "Invalid playlist ID"
        }
    }

    // Chercher la playlist
    const playlist = await playlistRepository.getPlaylistById(parseInt(playlistId))
    if (!playlist) {
        throw {
            status: 404,
            message: "Playlist not found"
        }
    }

    // Verifier que c'est le proprietaire ou un admin
    if (playlist.userId !== userId && !isAdmin) {
        throw {
            status: 403,
            message: "You can only modify your own playlists"
        }
    }

    // Validation
    if (playlistData.name && playlistData.name.trim() === "") {
        throw {
            status: 400,
            message: "Playlist name cannot be empty"
        }
    }

    // Mettre a jour
    const updated = await playlistRepository.updatePlaylist(parseInt(playlistId), {
        name: playlistData.name || playlist.name,
        description: playlistData.description !== undefined ? playlistData.description : playlist.description
    })

    return updated
}

// Supprimer une playlist (propriétaire ou admin)
const deletePlaylist = async (playlistId, userId, isAdmin) => {
    // Validation
    if (!playlistId || isNaN(playlistId)) {
        throw {
            status: 400,
            message: "Invalid playlist ID"
        }
    }

    // Chercher la playlist
    const playlist = await playlistRepository.getPlaylistById(parseInt(playlistId))
    if (!playlist) {
        throw {
            status: 404,
            message: "Playlist not found"
        }
    }

    // Verifier que c'est le proprietaire ou un admin
    if (playlist.userId !== userId && !isAdmin) {
        throw {
            status: 403,
            message: "You can only delete your own playlists"
        }
    }

    // Supprimer
    await playlistRepository.deletePlaylist(parseInt(playlistId))

    return {
        message: "Playlist deleted successfully"
    }
}

// Ajouter un album a une playlist (propriétaire ou admin)
const addAlbumToPlaylist = async (playlistId, albumId, userId, isAdmin) => {
    // Validation
    if (!playlistId || isNaN(playlistId)) {
        throw {
            status: 400,
            message: "Invalid playlist ID"
        }
    }

    if (!albumId || isNaN(albumId)) {
        throw {
            status: 400,
            message: "Invalid album ID"
        }
    }

    // Chercher la playlist
    const playlist = await playlistRepository.getPlaylistById(parseInt(playlistId))
    if (!playlist) {
        throw {
            status: 404,
            message: "Playlist not found"
        }
    }

    // Verifier que c'est le proprietaire ou un admin
    if (playlist.userId !== userId && !isAdmin) {
        throw {
            status: 403,
            message: "You can only modify your own playlists"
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

    // Verifier que l'album n'est pas deja dans la playlist
    const already = await playlistRepository.isAlbumInPlaylist(parseInt(playlistId), parseInt(albumId))
    if (already) {
        throw {
            status: 409,
            message: "Album already in playlist"
        }
    }

    // Ajouter l'album
    await playlistRepository.addAlbumToPlaylist(parseInt(playlistId), parseInt(albumId))

    // Retourner la playlist mise a jour
    const updated = await playlistRepository.getPlaylistById(parseInt(playlistId))
    return updated
}

// Retirer un album d'une playlist (propriétaire ou admin)
const removeAlbumFromPlaylist = async (playlistId, albumId, userId, isAdmin) => {
    // Validation
    if (!playlistId || isNaN(playlistId)) {
        throw {
            status: 400,
            message: "Invalid playlist ID"
        }
    }

    if (!albumId || isNaN(albumId)) {
        throw {
            status: 400,
            message: "Invalid album ID"
        }
    }

    // Chercher la playlist
    const playlist = await playlistRepository.getPlaylistById(parseInt(playlistId))
    if (!playlist) {
        throw {
            status: 404,
            message: "Playlist not found"
        }
    }

    // Verifier que c'est le proprietaire ou un admin
    if (playlist.userId !== userId && !isAdmin) {
        throw {
            status: 403,
            message: "You can only modify your own playlists"
        }
    }

    // Verifier que l'album est dans la playlist
    const exists = await playlistRepository.isAlbumInPlaylist(parseInt(playlistId), parseInt(albumId))
    if (!exists) {
        throw {
            status: 404,
            message: "Album not in this playlist"
        }
    }

    // Retirer l'album
    await playlistRepository.removeAlbumFromPlaylist(parseInt(playlistId), parseInt(albumId))

    // Retourner la playlist mise a jour
    const updated = await playlistRepository.getPlaylistById(parseInt(playlistId))
    return updated
}

module.exports = {
    getMyPlaylists,
    getPlaylistById,
    createPlaylist,
    updatePlaylist,
    deletePlaylist,
    addAlbumToPlaylist,
    removeAlbumFromPlaylist
}
