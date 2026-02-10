const authService = require("../service/auth.service")


const authMiddleware = (req, res, next) => {
    try {
        
        const authHeader = req.headers.authorization
        
        
        if (!authHeader) {
            return res.status(401).json({
                success: false,
                error: "No authorization header"
            })
        }
        
        if (!authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                error: "Invalid authorization"
            })
        }
        
        const token = authHeader.substring(7)  
        
        const decoded = authService.verifyToken(token)
        
        //  req.user = { id, name, role }
        req.user = decoded
        
        next()
    } catch (error) {
        // Token invalide ou expiré
        const status = error.status || 401
        res.status(status).json({
            success: false,
            error: error.message || "Unauthorized"
        })
    }
}

//  adminMiddleware - Vérifie que l'utilisateur est ADMIN

const adminMiddleware = (req, res, next) => {
    // authMiddleware doit avoir rempli req.user
    if (!req.user) {
        return res.status(401).json({
            success: false,
            error: "User not authenticated"
        })
    }

    // Vérifier que le role est ADMIN
    if ( req.user.role.toLowerCase() !== "admin") {
        return res.status(403).json({
            success: false,
            error: "Admin access required"
        })
    }
    
    next()
}

module.exports = {
    authMiddleware,
    adminMiddleware
}
