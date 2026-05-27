const fs = require('fs');
const Recipe = require("../models/Recipe");
const mongoose = require('mongoose');
const removeFile = require('../helpers/removeFile');
const User = require('../models/User');
const sendEmail = require('../helpers/sendEmail');


const recipesController = {
    index: async (req, res) => {
        try {
            let limit = 6
            let page = parseInt(req.query.page) || 1;
            let skip = (page - 1) * limit;
            const recipes = await Recipe.find()
            .skip(skip)
            .limit(limit)
            .sort({createdAt: -1});
            let totalRecipes = await Recipe.countDocuments();
            let totalPages = Math.ceil(totalRecipes / limit);
            let links = {
                nextPage : totalPages == page ? false : true,
                prevPage : page == 1 ? false : true,
                currentPage : page,
                loopableLinks : []
              }
            for(let i = 1; i <= totalPages; i++){
                links.loopableLinks.push({
                    number : i,
                });
            }
            res.send({recipes, links});
        } catch (error) {
            res.status(500).send({message: 'Failed to get recipes'});
        }
    },

    show: async(req, res) => {
        try {
            const id = req.params.id;
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).send({message: 'Invalid recipe ID'});
            }
            const recipe = await Recipe.findById(id);
            if(!recipe){
                return res.status(404).send({message: 'Recipe not found'});
            }
            res.send(recipe);
        } catch (error) {
            res.status(500).send({message: 'Failed to get recipe'});
        }
    },

    store: async (req, res) => {
        try {
            const {title, description, ingredients} = req.body;
            let newRecipe = await Recipe.create({title, description, ingredients});
            let users = await User.find().select('email');
            let emails = users.map(user => user.email);
            emails = emails.filter(email => email !== req.user.email);
            EmailQueue.add({
                viewFileName: 'email',
                data: newRecipe.toObject(),
                from: req.user.email, 
                to: emails, 
                subject: 'New recipe added'
            });
            res.send(newRecipe);
        } catch (error) {
            console.error('create recipe failed:', error);
            res.status(500).send({message: 'Failed to create recipe'});
        }
    },

    update: async (req, res) => {
        try {
            const id = req.params.id;
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).send({message: 'Invalid recipe ID'});
            }
            const {title, description, ingredients} = req.body;
            const updatedRecipe = await Recipe.findByIdAndUpdate(id, {title, description, ingredients}, {new: true});

            await removeFile(__dirname + '/../public/' + updatedRecipe.photo);
            if(!updatedRecipe){
                return res.status(404).send({message: 'Recipe not found'});
            }
            res.send(updatedRecipe);
        } catch (error) {
            res.status(500).send({message: 'Failed to update recipe'});
        }
    },
    delete: async (req, res) => {
        try {
            const id = req.params.id;
            if(!mongoose.Types.ObjectId.isValid(id)){
                return res.status(400).send({message: 'Invalid recipe ID'});
            }
            const deletedRecipe = await Recipe.findByIdAndDelete(id);
            await removeFile(__dirname + '/../public/' + deletedRecipe.photo);
            if(!deletedRecipe){
                return res.status(404).send({message: 'Recipe not found'});
            }
            res.send(deletedRecipe);
        } catch (error) {
            res.status(500).send({message: 'Failed to delete recipe'});
        }
    },
    upload: async (req, res) => {
        try {
            const id = req.params.id;
            if(!mongoose.Types.ObjectId.isValid(id)){
                if (req.file?.path) {
                    fs.unlink(req.file.path, () => {});
                }
                return res.status(400).send({message: 'Invalid recipe ID'});
            }
            const recipe = await Recipe.findByIdAndUpdate(id, {photo: '/'+req.file.filename}, {new: true});

            if(!recipe){
                if (req.file?.path) {
                    fs.unlink(req.file.path, () => {});
                }
                return res.status(404).send({message: 'Recipe not found'});
            }
            res.send({recipe});
        }
        catch (error) {
            console.log(error);
            if (req.file?.path) {
                fs.unlink(req.file.path, () => {});
            }
            res.status(500).send({message: 'Failed to upload recipe'});
        }
    }
}

module.exports = recipesController;