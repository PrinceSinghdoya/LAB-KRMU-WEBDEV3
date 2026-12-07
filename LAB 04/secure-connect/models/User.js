
const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

class User {
    static collection() {
        return getDB().collection("users");
    }

    static async create(userData) {
        const user = {
            username: userData.username,
            email: userData.email.toLowerCase(),
            password: userData.password,
            role: userData.role || "user",
            createdAt: new Date()
        };

        const result = await this.collection().insertOne(user);

        return {
            _id: result.insertedId,
            ...user
        };
    }

    static async findByEmail(email) {
        return await this.collection().findOne({
            email: email.toLowerCase()
        });
    }

    static async findById(id) {
        if (!ObjectId.isValid(id)) return null;

        return await this.collection().findOne({
            _id: new ObjectId(id)
        });
    }

    static async findAll() {
        return await this.collection()
            .find({}, { projection: { password: 0 } })
            .toArray();
    }
}

module.exports = User;
