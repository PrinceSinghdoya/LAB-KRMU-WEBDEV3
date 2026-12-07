
const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

class Message {
    static collection() {
        return getDB().collection("messages");
    }

    static async create(messageData) {
        const message = {
            room: messageData.room,
            sender: new ObjectId(messageData.sender),
            username: messageData.username,
            text: messageData.text,
            createdAt: new Date()
        };

        const result = await this.collection().insertOne(message);

        return {
            _id: result.insertedId,
            ...message
        };
    }

    static async getRoomMessages(room) {
        return await this.collection()
            .find({ room: room })
            .sort({ createdAt: 1 })
            .toArray();
    }
}

module.exports = Message;
