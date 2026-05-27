const jwt = require('jsonwebtoken');
const User = require('../models/User');

const AuthMiddleware = (req, res, next) => {
    const token = req.cookies.jwt;
    if (!token) {
        return res.status(401).json({ message: 'Token is invalid' });
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ message: 'Unauthorized' });
        }
        User.findById(decoded._id).then(user => {
            req.user = user;
            console.log(req.user);
            next();
        }).catch(err => {
            return res.status(401).json({ message: 'Unauthorized' });
        });
    });
};

module.exports = AuthMiddleware;