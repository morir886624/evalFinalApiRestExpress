const userRepository = require("../repository/user.repository")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


const register = async (bodyData) => {
    
    const { name, email, password } = bodyData
    
    if (!name || !email || !password) {
        throw {
            status: 400,
            message: "Missing required fields: name, email, password"
        }
    }
    
    // Valider le format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        throw {
            status: 400,
            message: "Invalid email format"
        }
    }
    
    // Valider que le password fait au moins 6 caractères
    if (password.length < 6) {
        throw {
            status: 400,
            message: "Password must be at least 6 characters"
        }
    }

    //  Vérifier que l'utilisateur n'existe pas déjà
    const existingUser = await userRepository.findUserByEmail(email)
    
    if (existingUser) {
        throw {
            status: 409,
            message: "Email already registered"
        }
    }
    
    // Hasher le password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Appeler le repository pour sauvegarder
    const newUser = await userRepository.createUser({
        name,
        email,
        password: hashedPassword,
        role: bodyData.role
    })

    return {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        message: "User registered successfully"
    }
}

//  LOGIN 

const login = async (bodyData) => {
    // Validation
    const { email, password } = bodyData
    
    if (!email || !password) {
        throw {
            status: 400,
            message: "Email and password are required"
        }
    }

    // Chercher l'utilisateur
    const user = await userRepository.findUserByEmail(email)
    
    // Si pas trouvé, erreur 
    if (!user) {
        throw {
            status: 401,
            message: "Invalid email or password"
        }
    }

    //  Comparer le password avec le hash
    const passwordMatch = await bcrypt.compare(password, user.password)
    
    if (!passwordMatch) {
        throw {
            status: 401,
            message: "Invalid email or password"
        }
    }

    //  Générer un JWT token
    // Charge utile du token: id et name
    // Expire après 24h
    const token = jwt.sign(
        {
            id: user.id,
            name: user.name,
            role: user.role,
        },
        process.env.JWT_SECRET ,  
        { expiresIn: "24h" }
    )
    
    //  Retourner le token
    return {
        token,
        user: {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
        }
    }
}

//  Vérifier qu'un JWT est valide
// Utilisé par le middleware authMiddleware

const verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        return decoded  //  id, name, role 
    } catch (error) {
        throw {
            status: 401,
            message: "Invalid or expired token"
        }
    }
}

module.exports = {
    register,
    login,
    verifyToken
}