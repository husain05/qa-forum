const express = require('express');
const router = express.Router();
const { auth, isAdmin } = require('../middleware/authMiddleware');
const { askQuestion, getAllQuestions, getQuestionFromSlug, deleteQuestion, pinQuestion, closeQuestion } = require('../controllers/questionController');

router.post('/ask', auth, askQuestion);
router.get('/getall', getAllQuestions);
router.get('/getbyslug/:slug', getQuestionFromSlug);
router.delete('/delete/:id', auth, deleteQuestion);
router.patch('/pin/:id', auth, isAdmin, pinQuestion);
router.patch('/close/:id', auth, isAdmin, closeQuestion);

module.exports = router;
