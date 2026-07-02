const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/authMiddleware');
const { signUp, logIn, logOut, getMe } = require('../controllers/authController');

router.post('/signup', signUp);
router.post('/login', logIn);
router.post('/logout', logOut);
router.get('/me', auth, getMe);

module.exports = router;
