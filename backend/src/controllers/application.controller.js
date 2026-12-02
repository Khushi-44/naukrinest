import mongoose, { startSession } from "mongoose";
import Application from "../models/application.model.js";
import { parse } from "dotenv";

const allowedFields = [
    "company",
    "role",
    "status",
    "location",
    "appliedDate",
    "jobLink",
    "salary",
    "notes",
    "followUpDate",
];

const STATUSES = ["Wishlist", "Applied", "Interview", "Offer", "Rejected"];

const escapeRegex = (text)=>
    text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const sortOptions = {
    newest: { updatedAt: -1 },
    oldest: { createdAt: 1 },
    company: { company: 1 },
    appliedDate: { appliedDate: -1 },
};

const pickFields = (body) => {
    const data ={};
    allowedFields.forEach((field) => {
        if(body[field] !== undefined) data[field] = body[field];
    });
    return data;
};

export const createApplication = async (req, res) => {
    try{
        const data = pickFields(req.body);

        if(!data.company || !data.role) {
            return res.status(400).json({ message: "Company and Role are required" });
        }

        const application = await Application.create({ ...data, userId: req.user._id });

        res.status(201).json(application);
    }
    catch(error) {
        if(error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error in createApplication:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getApplications = async (req, res) => {
    try{
        const { status, search, sort } = req.query;

        const page = Math.max(parseInt(req.query.page) || 1, 1);
        const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);

        const filter = { userId: req.user._id };

        if(status) {
            if(!STATUSES.includes(status)) {
                return res.status(400).json({ message: "Invalid status" });
            }
            filter.status = status;
        }
        if(search && search.trim()) {
            const regex = new RegExp(escapeRegex(search.trim()), "i");
            filter.$or = [
                { company: regex },
                { role: regex },
                { location: regex }
            ];
        }
        const [applications, total] = await Promise.all([
            Application.find(filter)
                .sort(sortOptions[sort] || sortOptions.newest)
                .skip((page - 1) * limit)
                .limit(limit),
            Application.countDocuments(filter)
        ]);

        res.status(200).json({
            applications,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        });
    }

    catch(error) {
        console.error("Error in getApplications:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const updateApplication = async (req, res) => {
    try{
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid application id" });
        }

        const application = await Application.findOneAndUpdate(
            {_id: id, userId: req.user._id },
            pickFields(req.body),
            { new: true, runValidators: true }
        );

        if(!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        res.status(200).json(application);
    }
    catch(error) {
        if(error.name === "ValidationError") {
            return res.status(400).json({ message: error.message });
        }
        console.error("Error in updateApplication:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const deleteApplication = async (req, res) => {
    try{
        const { id } = req.params;

        if(!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid application id" });
        }

        const application = await Application.findOneAndDelete({ 
            _id: id,
            userId: req.user._id 
        });

        if(!application) {
            return res.status(404).json({ message: "Application not found" });
        }

        res.status(200).json({id});
    }
    catch(error) {
        console.error("Error in deleteApplication:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};

export const getStats = async (req, res) => {
    try {
        const userId = req.user._id;

        const eightWeeksAgo = new Date();
        eightWeeksAgo.setDate(eightWeeksAgo.getDate() - 56);

        const [statusCounts, weekly, overdueFollowUps] = await Promise.all([
            Application.aggregate([
                { $match: { userId } },
                { $group: { _id: "$status", count: { $sum: 1 } } },
            ]),
            Application.aggregate([
                { $match: { userId, appliedDate: { $gte: eightWeeksAgo } } },
                {
                    $group: {
                        _id: {
                            $dateTrunc: {
                                date: "$appliedDate",
                                unit: "week",
                                startOfWeek: "monday",
                            },
                        },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
            Application.countDocuments({
                userId,
                followUpDate: { $lt: new Date() },
                status: { $in: ["Applied", "Interview"] },
            }),
        ]);

        const byStatus = {};
        STATUSES.forEach((s) => (byStatus[s] = 0));
        statusCounts.forEach((s) => (byStatus[s._id] = s.count));

        const total = Object.values(byStatus).reduce((a, b) => a + b, 0);

        res.status(200).json({
            byStatus,
            total,
            weekly: weekly.map((w) => ({
                week: w._id.toISOString().slice(0, 10),
                count: w.count,
            })),
            overdueFollowUps,
        });
    }
    catch (error) {
        console.error("Error in getStats:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};