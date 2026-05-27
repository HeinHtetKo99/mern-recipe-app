const jwt = require('jsonwebtoken');

module.exports = function createToken(_id) {
    return jwt.sign({_id}, process.env.JWT_SECRET, { expiresIn: '3d' });
}