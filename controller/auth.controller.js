const authService = require("../service/auth.service")



const register = async (req, res) => {
    try {
        
        const bodyData = req.body
        
        const user = await authService.register(bodyData)
        
        res.status(201).json({
            success: true,
            data: user
        })
    } catch (error) {

        const status = error.status || 500
        const message = error.message || "Internal server error"
        
        res.status(status).json({
            success: false,
            error: message
        })
    }
}

// Connexion

const login = async (req, res) => {
    try {
        
        const bodyData = req.body
        
        // Appeler le service pour vérifier les identifiants et générer un token
        const result = await authService.login(bodyData)
        
        //  Retourner 200 
        res.status(200).json({
            success: true,
            data: result
        })
    } catch (error) {
        //  Gestion d'erreur
        const status = error.status || 500
        const message = error.message || "Internal server error"
        
        res.status(status).json({
            success: false,
            error: message
        })
    }
}


module.exports = {
    register,
    login
}