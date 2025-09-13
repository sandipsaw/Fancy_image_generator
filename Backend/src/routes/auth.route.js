const express = require('express')
const router = express.Router();
const {registerController} = require('../controller/auth.Controller')
const {loginController} = require('../controller/auth.Controller')

router.post('/register', registerController)
router.post('/login', loginController )


module.exports = router;