
require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");
const path = require("path");

const { connectDB } = require("./config/db");

// Import routes
const authRoutes = require("./routes/auth.routes");
const notesRoutes = require("./routes/notes.routes");

// Import Socket.IO chat
const initializeChat = require("./sockets/chat");

// Import EventEmitter
const appEvents = require("./events/appEvents");

const app = express();

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend
app.use(express.static(path.join(__dirname, "public")));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

// Home route
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Initialize chat
initializeChat(io);

// Listen for application events
appEvents.on("userRegistered", (username) => {
    console.log(`New user registered: ${username}`);
});

appEvents.on("userLoggedIn", (username) => {
    console.log(`User logged in: ${username}`);
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
            console.log("Socket.IO is ready!");
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
