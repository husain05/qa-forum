const User = require('../models/User');
const Question = require('../models/Question');
const Answer = require('../models/Answer');

exports.adminDashboard = async (request, response) => {
    try {
        const totalUsers = await User.countDocuments();
        const totalQuestions = await Question.countDocuments();
        const totalAnswers = await Answer.countDocuments();

        return response.status(200).json({
            success: true,
            message: "Total counts of Users, Questions and Answers Fetched Successfully",
            users: totalUsers,
            questions: totalQuestions,
            answers: totalAnswers
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while fetching total counts",
            error: error.message
        });
    }
};
