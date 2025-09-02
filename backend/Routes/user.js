const express = require('express');
const router = express.Router();
const UserController = require('../Controllers/user');


router.post("/signup", UserController.signUp);
router.get('/test', (req, res) => {
    res.json({ message: 'Auth router is working!' });
});
router.post('/login', UserController.signIn);
router.post('/logout', UserController.logout);

module.exports = router;
