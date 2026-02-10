const prisma = require("../config/prisma-client");

// PLAYLIST REPOSITORY

// Recuperer TOUTES les playlists d'un utilisateur
const getPlaylistsByUserId = async (userId) => {
  return await prisma.playlist.findMany({
    where: { userId: userId },
    include: {
      albums: {
        include: {
          album: {
            include: {
              artist: true,
            },
          },
        },
      },
    },
  });
};

// Recuperer UNE playlist par ID
const getPlaylistById = async (playlistId) => {
  return await prisma.playlist.findUnique({
    where: { id: playlistId },
    include: {
      albums: {
        include: {
          album: {
            include: {
              artist: true,
            },
          },
        },
      },
    },
  });
};

// Creer une nouvelle playlist
const createPlaylist = async (playlistData) => {
  return await prisma.playlist.create({
    data: {
      name: playlistData.name,
      description: playlistData.description || null,
      userId: playlistData.userId,
    },
    include: {
      albums: {
        include: {
          album: {
            include: {
              artist: true,
            },
          },
        },
      },
    },
  });
};

// Modifier une playlist
const updatePlaylist = async (playlistId, playlistData) => {
  return await prisma.playlist.update({
    where: { id: playlistId },
    data: {
      name: playlistData.name,
      description: playlistData.description,
    },
    include: {
      albums: {
        include: {
          album: {
            include: {
              artist: true,
            },
          },
        },
      },
    },
  });
};

// Supprimer une playlist
const deletePlaylist = async (playlistId) => {
  return await prisma.playlist.delete({
    where: { id: playlistId },
  });
};

// Ajouter un album a une playlist (relation N:N)
const addAlbumToPlaylist = async (playlistId, albumId) => {
  return await prisma.playlistAlbum.create({
    data: {
      playlistId: playlistId,
      albumId: albumId,
    },
  });
};

// Verifier si un album est deja dans une playlist
const isAlbumInPlaylist = async (playlistId, albumId) => {
  const result = await prisma.playlistAlbum.findUnique({
    where: {
      playlistId_albumId: {
        playlistId: playlistId,
        albumId: albumId,
      },
    },
  });
  return result !== null;
};

// Retirer un album d'une playlist
const removeAlbumFromPlaylist = async (playlistId, albumId) => {
  return await prisma.playlistAlbum.delete({
    where: {
      playlistId_albumId: {
        playlistId: playlistId,
        albumId: albumId,
      },
    },
  });
};

module.exports = {
  getPlaylistsByUserId,
  getPlaylistById,
  createPlaylist,
  updatePlaylist,
  deletePlaylist,
  addAlbumToPlaylist,
  isAlbumInPlaylist,
  removeAlbumFromPlaylist,
};
