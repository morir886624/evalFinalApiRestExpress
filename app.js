const express = require("express")
const path = require("path")
require("dotenv").config()

const authRouter = require("./router/auth-router")
const artistRouter = require("./router/artistes-router")
const albumRouter = require("./router/albums-router")
const playlistRouter = require("./router/playlists-router")

const app = express();
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Servir les fichiers statiques image uploadée
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// Routers
app.use("/api/auth", authRouter)
app.use("/artists", artistRouter)
app.use("/albums", albumRouter)
app.use("/playlists", playlistRouter)

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route not found"
    })
})

// Error Handler
app.use((error, req, res, next) => {
    console.error("Error:", error)
    res.status(error.status || 500).json({
        success: false,
        error: error.message || "Internal Server Error"
    })
})

const PORT = process.env.PORT || 3005

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
