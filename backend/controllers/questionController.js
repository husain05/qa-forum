const Question = require('../models/Question');
const Answer = require('../models/Answer');
const { generateSlug } = require('../utils/generteSlug');
const { v4: uuidv4 } = require("uuid");

// Logged in user can submit a question with title body and tags
exports.askQuestion = async (request, response) => {
    try {
        const { title, body, tags } = request.body;

        if (!title || !body || !tags) {
            return response.status(400).json({
                success: false,
                message: "All fields are required to be filled"
            });
        }

        let slug = generateSlug(title);
        const isSlugPresent = await Question.findOne({ slug });
        if (isSlugPresent) {
            slug = `${slug}-${uuidv4()}`;
        }

        const savedData = await Question.create({ title, body, tags, slug, author: request.user.id });

        return response.status(200).json({
            success: true,
            message: "Question Created Successfully",
            Question: savedData
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while creating Question",
            error: error.message
        });
    }
};

// get all questions
exports.getAllQuestions = async (request, response) => {
    try {
        const allQuestions = await Question.find().populate('author', 'username email role').sort({ isPinned: -1, createdAt: -1 });
        const totalQuestions = allQuestions.length;

        return response.status(200).json({
            success: true,
            message: "All Questions fetched successfully",
            count: totalQuestions,
            allQuestions
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while fetching all questions",
            error: error.message
        });
    }
};

// get question from slug
exports.getQuestionFromSlug = async (request, response) => {
    try {
        const { slug } = request.params;
        const getQuestionBySlug = await Question.findOne({ slug }).populate('author', 'username email');

        if (!getQuestionBySlug) {
            return response.status(400).json({
                success: false,
                message: "Question not present"
            });
        }

        return response.status(200).json({
            success: true,
            message: "Question fetched by slug successfully",
            question: getQuestionBySlug
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while fetching Question from slug",
            error: error.message
        });
    }
};

// Delete Question:- Admin can delete any question. Users can delete only their own questions.
exports.deleteQuestion = async (request, response) => {
    try {
        const { id } = request.params;
        const questionExists = await Question.findById(id);

        if (!questionExists) {
            return response.status(400).json({
                success: false,
                message: `Question does not exists with the particular id ${id}`
            });
        }

        const isOwner = questionExists.author.toString() === request.user.id;
        const isAdmin = request.user.role === "Admin";

        if (!isOwner && !isAdmin) {
            return response.status(403).json({
                success: false,
                message: "You are not an owner or admin so you are not authorized to delete the question."
            });
        }

        await Answer.deleteMany({ question_id: questionExists._id });
        await Question.findByIdAndDelete(id);

        return response.status(200).json({
            success: true,
            message: "Question Deleted Successfully"
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while deleting question",
            error: error.message
        });
    }
};

// Pin Question :- Only Admin can pin question
exports.pinQuestion = async (request, response) => {
    try {
        const { id } = request.params;
        const questionExists = await Question.findById(id);

        if (!questionExists) {
            return response.status(400).json({
                success: false,
                message: `Question does not exists by this id ${id}`
            });
        }

        questionExists.isPinned = !questionExists.isPinned;
        await questionExists.save();

        return response.status(200).json({
            success: true,
            message: "Question Pinned Successfully",
            questionExists
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while Pinning the Question.",
            error: error.message
        });
    }
};

// close Question Api
exports.closeQuestion = async (request, response) => {
    try {
        const { id } = request.params;
        const questionExists = await Question.findById(id);

        if (!questionExists) {
            return response.status(403).json({
                success: false,
                message: `Question does not found with the given id ${id}`
            });
        }

        questionExists.isClosed = !questionExists.isClosed;
        await questionExists.save();

        return response.status(200).json({
            success: true,
            message: "Question Closed Successfully",
            questionExists
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while closing the question",
            error: error.message
        });
    }
};
