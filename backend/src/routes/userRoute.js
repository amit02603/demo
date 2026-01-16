const express = require('express');
const { getUsers, createUser, findUserById, FindandUpdate, deleteUser } = require('../controllers/userController')
const { createUserValidator } = require('../validators/userValidator');
const validate = require("../middleware/validate")
const router = express.Router();


router.get('/', getUsers)
router.post('/', createUserValidator, validate, createUser)
router.get('/:id', findUserById)
router.put('/:id', FindandUpdate)
router.delete('/:id', deleteUser)



module.exports = router;