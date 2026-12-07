
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/auth");

const User = require("../models/User");
const roleMiddleware = require("../middleware/role");

const {
    createNote,
    getNotes,
    updateNote,
    deleteNote
} = require("../controllers/notes.controller");

console.log("Controller functions:", {
    createNote: typeof createNote,
    getNotes: typeof getNotes,
    updateNote: typeof updateNote,
    deleteNote: typeof deleteNote
});

// All routes require JWT authentication
router.use(authMiddleware);

// Create note
router.post("/", createNote);

// Get all user's notes
router.get("/", getNotes);

// Update note
router.put("/:id", updateNote);

// Delete note
router.delete("/:id", deleteNote);

// Admin-only route (RBAC Test)
router.get("/admin-check", roleMiddleware("admin"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome Admin! Access granted."
    });
});

// Admin-only: Get all registered users
router.get("/admin/users", roleMiddleware("admin"), async (req, res) => {
    try {
        const users = await User.findAll();

        res.status(200).json({
            success: true,
            users
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to fetch users."
        });
    }
});


module.exports = router;
