const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    age: {
        type: Number,
        require: false
    }
},{
    timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;