const Answer = require("../models/Answer");
const Question = require("../models/Question");

// Post Answer Api controller
exports.postAnswer = async (request, response) => {
    try {
        const { id } = request.params;
        const { body } = request.body;

        if (!body) {
            return response.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const questionExists = await Question.findById(id);
        if (!questionExists) {
            return response.status(403).json({
                success: false,
                message: `Question does not found with the given id ${id}`
            });
        }

        if (questionExists.isClosed === true) {
            return response.status(400).json({
                success: false,
                message: "You Cannot answer the closed question"
            });
        }

        const savedAnswer = await Answer.create({
            question_id: questionExists._id,
            body,
            author: request.user.id
        });

        await savedAnswer.populate('author', 'username email');

        return response.status(200).json({
            success: true,
            message: "Answer Created Successfully",
            savedAnswer
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while posting answer",
            error: error.message
        });
    }
};

// get question details with all answer
exports.getAllAnswerBySlugQuestion = async (request, response) => {
    try {
        const { slug } = request.params;
        const questionExists = await Question.findOne({ slug }).populate('author', 'username email');

        if (!questionExists) {
            return response.status(400).json({
                success: false,
                message: "Question does not found with a particular slug",
            });
        }

        const allAnswer = await Answer.find({
            question_id: questionExists._id
        }).populate('author', 'username email').sort({ votes: -1, createdAt: -1 }).select('-__v');

        return response.status(200).json({
            success: true,
            message: `All answers fetched successfully with a particular slug ${slug}`,
            totalAnswers: allAnswer.length,
            questionExists,
            answers: allAnswer,
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while fetching all answers with a particular slug",
            error: error.message
        });
    }
};

// Upvote Answer
exports.upvote = async (request, response) => {
    try {
        const { id } = request.params;
        const answerExists = await Answer.findById(id).populate('author', 'username email').select('-__v');

        if (!answerExists) {
            return response.status(400).json({
                success: false,
                message: `Answer does not present with a specific id ${id}`
            });
        }

        const userUpvoted = answerExists.votes.includes(request.user.id);
        if (userUpvoted) {
            return response.status(400).json({
                success: false,
                message: "User already Upvoted"
            });
        }

        answerExists.votes.push(request.user.id);
        await answerExists.save();

        return response.status(200).json({
            success: true,
            message: "User upvoted Successfully",
            votes: answerExists,
            totalVotes: answerExists.votes.length
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while upvoting the answer",
            error: error.message,
        });
    }
};

// delete answer :- user can only delete their own answer and admin can delete any answer
exports.deleteAnswer = async (request, response) => {
    try {
        const { id } = request.params;
        const answerExists = await Answer.findById(id);

        if (!answerExists) {
            return response.status(400).json({
                success: false,
                message: `Answer does not present with a specific id ${id}`,
            });
        }

        const isOwner = answerExists.author.toString() === request.user.id;
        const isAdmin = request.user.role === 'Admin';

        if (!isOwner && !isAdmin) {
            return response.status(400).json({
                success: false,
                message: "You are not authorize to delete the answer as you are not the owner as well as admin"
            });
        }

        await Answer.findByIdAndDelete(id);
        return response.status(200).json({
            success: true,
            message: "Answer deleted Successfully"
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while deleting an answer",
            error: error.message
        });
    }
};
