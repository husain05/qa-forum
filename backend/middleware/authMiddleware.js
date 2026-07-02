const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.auth = (request, response, next) => {
    try {
        const token = request.cookies?.token;

        if (!token) {
            return response.status(400).json({
                success: false,
                message: "Please login first"
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);
        request.user = decode;

        next();
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            error: error.message,
            message: "Token is invalid"
        });
    }
};

exports.isAdmin = (request, response, next) => {
    if (request.user.role !== 'Admin') {
        return response.status(403).json({
            success: false,
            message: "This is the Protected Route for Admin Only"
        });
    }
    next();
};
