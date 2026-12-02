import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { generateToken } from "../config/utils.js";

export const register = async (req, res) => {
    const {name, email, password} = req.body;

    try{
        if(!name || !email ||!password) {
            return res.status(400).json({ message: "All fields are required"});
        }

        if(password.length<6) {
            return res
            .status(400)
            .json({ message: "Password must be atleast 6 characters"});
        }

        const existingUser = await User.findOne({ email: email.toLowerCase().trim() });
        if(existingUser) {
            return res.status(400).json({ message: "Email already exists"});
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const newUser = await User.create({ name, email, passwordHash});

        generateToken(newUser._id, res);

        res.status(201).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
        });
    }
    catch(error) {
        console.log("Error in register:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        if(!email || !password) {
            return res.status(400).json({ message: "All fields are required"});
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if(!user) {
            return res.status(400).json({ message: "Invalid credentials"});
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);
        if(!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid credentials"});
        }

        generateToken(user._id, res);

        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
        });
    }
    catch(error) {
        console.log("Error in login:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const logout = (req, res) => {
    res.cookie("jwt", "", { maxAge: 0});
    res.status(200).json({ message: "Logged out successfully"});
};

export const getMe = async (req, res) => {
    res.status(200).json(req.user);
};