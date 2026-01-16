const User = require('../models/User')

exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users)
}

exports.createUser = async (req, res) => {
    try {
        const { name, email } = req.body;
        const users = await User.create({ name, email })
        res.status(201).json(users)
    }
    catch (err) {
        res.status(500).json({ message: err.message })
    }
}

exports.findUserById = async (req, res) => {

    try {
        const id = req.params.id;
        const findUserByIds = await User.findById(id);
        res.status(200).json(findUserByIds);

    }
    catch (err) {
        res.status(404).json(err.message)
    }
}

exports.FindandUpdate = async (req, res) => {

    try {
        const findAndUpdate = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.status(200).json(findAndUpdate)
    }
    catch (err) {
        res.status(401).json(err.message)
    }

}

exports.deleteUser = async (req, res) => {

    const id = req.params.id;
    try {
        const delUser = await User.findByIdAndDelete(id)
        res.send("User has been deleted").json(delUser);
    }
    catch (err) {
        res.status(404).json(err.message)
    }

}