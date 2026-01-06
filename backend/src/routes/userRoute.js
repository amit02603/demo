const express = require('express');
const { getUsers, createUser, findUserById, FindandUpdate, deleteUser } = require('../controllers/userController')


const router = express.Router();


router.get('/', getUsers)
router.post('/', createUser)
router.get('/:id', findUserById)
router.put('/:id', FindandUpdate)
router.delete('/:id', deleteUser)



module.exports = router;