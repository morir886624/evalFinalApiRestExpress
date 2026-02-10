const prisma = require("../config/prisma-client")

// ALBUM REPOSITORY

// Récupérer TOUS les albums
const getAllAlbums = async () => {
    return await prisma.album.findMany({
        include: {
            artist: true  // Inclure les infos de l'artiste
        }
    })
}

// Récupérer UN album par ID
const getAlbumById = async (albumId) => {
    return await prisma.album.findUnique({
        where: { id: albumId },
        include: {
            artist: true  // Inclure l'artiste
        }
    })
}

//  Créer un nouvel album
const createAlbum = async (albumData) => {
    return await prisma.album.create({
        data: {
            title: albumData.title,
            description: albumData.description || null,
            releaseDate: new Date(albumData.releaseDate),
            coverUrl: albumData.coverUrl || null,
            artistId: albumData.artistId
        },
        include: {
            artist: true
        }
    })
}

//  Modifier un album
const updateAlbum = async (albumId, albumData) => {
    return await prisma.album.update({
        where: { id: albumId },
        data: {
            title: albumData.title,
            description: albumData.description,
            releaseDate: albumData.releaseDate ? new Date(albumData.releaseDate) : undefined,
            coverUrl: albumData.coverUrl,
            artistId: albumData.artistId
        },
        include: {
            artist: true
        }
    })
}

//  Supprimer un album
const deleteAlbum = async (albumId) => {
    return await prisma.album.delete({
        where: { id: albumId }
    })
}

module.exports = {
    getAllAlbums,
    getAlbumById,
    createAlbum,
    updateAlbum,
    deleteAlbum
}
