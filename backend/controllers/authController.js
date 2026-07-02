const User = require('../models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const { generateToken } = require('../utils/generateToken');

// signup flow
exports.signUp = async (request, response) => {
    try {
        const { email, username, password, role } = request.body;

        if (!email || !username || !password || !role) {
            return response.status(400).json({
                success: false,
                message: `All fields are required`
            });
        }

        if (!email.endsWith("@gmail.com")) {
            return response.status(400).json({
                success: false,
                message: "Email must end with @gmail.com"
            });
        }

        const userExists = await User.findOne({ email: email });
        if (userExists) {
            return response.status(400).json({
                success: false,
                message: `You have already registered with the email ${email}`
            });
        }

        let hashedPassword;
        try {
            const salt = await bcrypt.genSalt(10);
            hashedPassword = await bcrypt.hash(password, salt);
        }
        catch (error) {
            return response.status(400).json({
                success: false,
                message: "Something went wrong while hashing password",
                error: error.message
            });
        }

        const user = new User({ email: email, username: username, password: hashedPassword, role: role });
        const savedUser = await user.save();

        return response.status(200).json({
            success: true,
            message: "User Registered Successfully",
            savedUser
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            error: error.message,
            message: `Something went wrong while Registering`
        });
    }
};

// login flow
exports.logIn = async (request, response) => {
    try {
        const { email, password } = request.body;

        if (!email || !password) {
            return response.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const userExist = await User.findOne({ email: email });
        if (!userExist) {
            return response.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        const isMatch = await bcrypt.compare(password, userExist.password);
        if (!isMatch) {
            return response.status(400).json({
                success: false,
                message: "Password does not match"
            });
        }

        const payload = {
            id: userExist._id,
            email: userExist.email,
            role: userExist.role
        };

        const token = generateToken(payload);

        const options = {
            httpOnly: true,
            expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            sameSite: "lax",
            secure: false
        };

        userExist.password = undefined;

        return response.status(200).cookie('token', token, options).json({
            success: true,
            message: "User LoggedIn Successfully",
            userExist
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while login",
            error: error.message
        });
    }
};

// logout controller
exports.logOut = (request, response) => {
    response.cookie('token', "", {
        httpOnly: true,
        expires: new Date(0),
    });

    response.status(200).json({
        success: true,
        message: "Logout Successful",
    });
};

// get me route
exports.getMe = async (request, response) => {
    try {
        const findUser = await User.findById(request.user.id).select(
            "-password -__v -createdAt -updatedAt"
        );

        if (!findUser) {
            return response.status(400).json({
                success: false,
                message: "User does not exists with the given id"
            });
        }

        return response.status(200).json({
            success: true,
            message: "User found successfully",
            user: findUser
        });
    }
    catch (error) {
        return response.status(500).json({
            success: false,
            message: "Something went wrong while finding data through Id",
            error: error.message
        });
    }
};
