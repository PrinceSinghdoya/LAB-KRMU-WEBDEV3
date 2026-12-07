
const Message = require("../models/Message");
const { ObjectId } = require("mongodb");
const jwt = require("jsonwebtoken");

function initializeChat(io) {
    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        // Join chat room
        socket.on("joinRoom", async ({ room, token }) => {
            try {
                const decoded = jwt.verify(
                    token,
                    process.env.JWT_SECRET
                );

                socket.user = decoded;
                socket.join(room);

                const messages = await Message.getRoomMessages(room);

                socket.emit("previousMessages", messages);
                socket.to(room).emit("userJoined", {
                    username: decoded.username
                });
            } catch (error) {
                socket.emit("chatError", "Invalid token or room");
            }
        });

        // Send message
        socket.on("sendMessage", async ({ room, text }) => {
            try {
                if (!socket.user) {
                    return socket.emit("chatError", "Please login first");
                }

                if (!text || !text.trim()) {
                    return;
                }

                const message = await Message.create({
                    room,
                    sender: new ObjectId(socket.user.id),
                    username: socket.user.username,
                    text: text.trim()
                });

                io.to(room).emit("receiveMessage", message);
            } catch (error) {
                socket.emit("chatError", "Message could not be sent");
            }
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });
}

module.exports = initializeChat;
