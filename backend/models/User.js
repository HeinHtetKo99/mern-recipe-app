const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
},{timestamps: true});

userSchema.statics.register = async function(name, email, password){
    const userExists = await this.findOne({email});
    if(userExists){
        throw new Error('User already exists');
    }
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await this.create({name, email, password: hashedPassword});
    return user;
}

userSchema.statics.login = async function(email, password){
    const user = await this.findOne({email});
    if(!user){
        throw new Error('User not found');
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch){
        throw new Error('Password is incorrect');
    }
    return user;
}
module.exports = mongoose.model('User', userSchema);