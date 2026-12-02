import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        company: {
            type: String,
            required: true,
            trim: true,
        },
        role: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: String,
            enum: ["Wishlist", "Applied", "Interview", "Offer", "Rejected"],
            default: "Wishlist",
        },
        location: {
            type: String,
            trim: true
        },
        appliedDate: {
            type: Date
        },
        jobLink:{
            type: String,
            trim: true
        },
        salary: {
            type: String,
            trim: true
        },
        notes: {
            type: String
        },
        followUpDate: {
            type: Date
        }
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;