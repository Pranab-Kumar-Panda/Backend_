const User = require("../models/user");

const getUsers = async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json({
            count: users.length,
            data: users
        });
    } catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};

const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ 
            message: "User found",
            data: user
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const createUser = async (req, res) => {
    try {
        const newUsers = Array.isArray(req.body)
            ? req.body
            : [req.body];

        if (
            newUsers.length === 0 ||
            newUsers.some(user =>!user ||
                typeof user.name !== "string" ||
                !user.name.trim() ||
                !Number.isInteger(Number(user.age)) ||
                Number(user.age) <= 0)
            ){
            return res.status(400).json({
                message: "Valid name and age are required"
            });
        }

        const users = await User.insertMany(
            newUsers.map(user => ({
                name: user.name.trim(),
                age: Number(user.age)
            }))
        );

        res.status(201).json({
            message: "Users created successfully",
            data: users
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const updates = {};

        if (req.body.name !== undefined) {
            if (
                typeof req.body.name !== "string" ||
                !req.body.name.trim()
            ) {
                return res.status(400).json({
                    message: "Invalid name"
                });
            }

            updates.name = req.body.name.trim();
        }

        if (req.body.age !== undefined) {
            const age = Number(req.body.age);

            if (!Number.isInteger(age) || age <= 0) {
                return res.status(400).json({
                    message: "Invalid age"
                });
            }

            updates.age = age;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({ data: user });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const replaceUser = async (req, res) => {
    try {
        const { name, age } = req.body;

        if (
            typeof name !== "string" ||
            !name.trim() ||
            !Number.isInteger(Number(age)) ||
            Number(age) <= 0
        ) {
            return res.status(400).json({
                message: "Valid name and age are required"
            });
        }

        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        user.name = name.trim();
        user.age = Number(age);

        await user.save();

        res.status(200).json({ data: user });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "User deleted successfully",
            data: user
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

module.exports = {
    getUsers,
    getUser,
    createUser,
    updateUser,
    replaceUser,
    deleteUser
};