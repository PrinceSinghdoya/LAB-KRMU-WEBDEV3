
const Note = require("../models/Note");

// Create Note
const createNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required."
            });
        }

        const note = await Note.create({
            title,
            content,
            owner: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Note created successfully!",
            note
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Get All Notes
const getNotes = async (req, res) => {
    try {
        const notes = await Note.findByOwner(req.user.id);

        res.status(200).json({
            success: true,
            count: notes.length,
            notes
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Update Note
const updateNote = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required."
            });
        }

        const updated = await Note.update(
            req.params.id,
            req.user.id,
            { title, content }
        );

        if (!updated) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Note updated successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Note
const deleteNote = async (req, res) => {
    try {
        const deleted = await Note.delete(
            req.params.id,
            req.user.id
        );

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Note not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Note deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    createNote,
    getNotes,
    updateNote,
    deleteNote
};
