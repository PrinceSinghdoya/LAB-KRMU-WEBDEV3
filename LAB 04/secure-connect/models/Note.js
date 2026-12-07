
const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

class Note {
    static collection() {
        return getDB().collection("notes");
    }

    static async create(noteData) {
        const note = {
            title: noteData.title,
            content: noteData.content,
            owner: new ObjectId(noteData.owner),
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await this.collection().insertOne(note);

        return {
            _id: result.insertedId,
            ...note
        };
    }

    static async findByOwner(ownerId) {
        return await this.collection()
            .find({ owner: new ObjectId(ownerId) })
            .sort({ createdAt: -1 })
            .toArray();
    }

    static async findByIdAndOwner(noteId, ownerId) {
        if (!ObjectId.isValid(noteId) ||
            !ObjectId.isValid(ownerId)) {
            return null;
        }

        return await this.collection().findOne({
            _id: new ObjectId(noteId),
            owner: new ObjectId(ownerId)
        });
    }

    static async update(noteId, ownerId, data) {
        if (!ObjectId.isValid(noteId) ||
            !ObjectId.isValid(ownerId)) {
            return null;
        }

        const result = await this.collection().updateOne(
            {
                _id: new ObjectId(noteId),
                owner: new ObjectId(ownerId)
            },
            {
                $set: {
                    title: data.title,
                    content: data.content,
                    updatedAt: new Date()
                }
            }
        );

        return result.matchedCount > 0;
    }

    static async delete(noteId, ownerId) {
        if (!ObjectId.isValid(noteId) ||
            !ObjectId.isValid(ownerId)) {
            return false;
        }

        const result = await this.collection().deleteOne({
            _id: new ObjectId(noteId),
            owner: new ObjectId(ownerId)
        });

        return result.deletedCount > 0;
    }
}

module.exports = Note;
