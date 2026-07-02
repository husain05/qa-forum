const express = require('express');
const router = express.Router();
const { auth, isAdmin } = require('../middleware/authMiddleware');
const { postAnswer, getAllAnswerBySlugQuestion, upvote, deleteAnswer } = require('../controllers/answerController');

router.post('/postanswer/:id', auth, postAnswer);
router.get('/getallanswer/:slug', getAllAnswerBySlugQuestion);
router.patch('/upvote/:id', auth, upvote);
router.delete('/deleteanswer/:id', auth, deleteAnswer);

module.exports = router;
