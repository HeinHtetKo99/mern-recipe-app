const User = require('../models/User');
const createToken = require('../helpers/createToken');

const userController = {    
    me: async (req, res) => {
        try{
            return res.status(200).json({user: req.user});
        }catch(error){
            return res.status(500).json({message: 'Failed to get user'});
        }
    },
    register: async (req, res) => {
        try{
            const {name, email, password} = req.body;
            let user = await User.register(name, email, password);
            const token = createToken(user._id);
            res.cookie('jwt', token,{httpOnly: true, secure: true, maxAge: 3 * 24 * 60 * 60 * 1000});
            return res.status(201).json({user, token});
        }catch(error){
            return res.status(500).json({errors: {name: {msg: error.message}}});
        }
    },
    login: async (req, res) => {
        try{
            const {email, password} = req.body;
            let user = await User.login(email, password);
            const token = createToken(user._id);
            res.cookie('jwt', token,{httpOnly: true, secure: true, maxAge: 3 * 24 * 60 * 60 * 1000});
            return res.status(200).json({user, token});
        }catch(error){
            return res.status(400).json({errors: {password: {msg: error.message}}});
        }
    },
    logout: async (req, res) => {
        try{
            res.clearCookie('jwt');
            return res.status(200).json({message: 'Logged out successfully'});
        }catch(error){
            return res.status(500).json({message: 'Failed to logout'});
        }
    }
}

module.exports = userController;