const mongoose = require("mongoose");

mongoose.connect();

const UserSchema = mongoose.Schema({
    UserName: String,
    password: String,
    privateKey: String,
    publicKey: String,
});

const userModel = mongoose.Model("User", UserSchema);

module.exports ={ userModel};