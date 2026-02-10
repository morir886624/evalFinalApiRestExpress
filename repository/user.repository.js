const prisma = require("../config/prisma-client")

//  Chercher un utilisateur par email

const findUserByEmail = async (userEmail) => {
    return await prisma.user.findUnique({
        where: {
            email: userEmail
        }
    })
}

//  Chercher un utilisateur par ID
const findUserById = async (userId) => {
    return await prisma.user.findUnique({
        where: {
            id: userId
        }
    })
}

// Créer un nouvel utilisateur

const createUser = async (userData) => {
    console.log("Creating user with data:", userData)  // Debug log
    
    return await prisma.user.create({
        data: {
            email: userData.email,
            password: userData.password,  // DOIT ÊTRE DÉJÀ HASHÉ par le service!
            name: userData.name,
            role: userData.role || "USER"  
        }
    })
}

//  Modifier un utilisateur
const updateUser = async (userId, userData) => {
    return await prisma.user.update({
        where: { id: userId },
        data: userData
    })
}

//  Supprimer un utilisateur
const deleteUser = async (userId) => {
    return await prisma.user.delete({
        where: { id: userId }
    })
}

module.exports = {
    findUserByEmail,
    findUserById,
    createUser,
    updateUser,
    deleteUser
}