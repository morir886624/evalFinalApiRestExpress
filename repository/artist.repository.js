const prisma = require("../config/prisma-client")

// ARTIST REPOSITORY

//  Récupérer tous les artistes 
const getAllArtists = async () => {
    return await prisma.artist.findMany({
        include: {
            albums: true  
        }
    })
}

//  Récupérer un artiste par ID 
const getArtistById = async (artistId) => {
    return await prisma.artist.findUnique({
        where: { id: artistId },
        include: {
            albums: true  
        }
    })
}

// Créer un nouvel artiste
const createArtist = async (artistData) => {
    return await prisma.artist.create({
        data: {
            name: artistData.name,
            bio: artistData.bio ,
            photoUrl: artistData.photoUrl 
        },
        include: {
            albums: true
        }
    })
}

//  Modifier un artiste
const updateArtist = async (artistId, artistData) => {
    return await prisma.artist.update({
        where: { id: artistId },
        data: {
            name: artistData.name,
            bio: artistData.bio,
            photoUrl: artistData.photoUrl
        },
        include: {
            albums: true
        }
    })
}

//  Supprimer un artiste (et ses albums en cascade)
const deleteArtist = async (artistId) => {
    return await prisma.artist.delete({
        where: { id: artistId }
    })
}

module.exports = {
    getAllArtists,
    getArtistById,
    createArtist,
    updateArtist,
    deleteArtist
}
