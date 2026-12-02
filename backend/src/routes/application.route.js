import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { 
    createApplication,
    getApplications, 
    updateApplication,
    deleteApplication,
    getStats,
 } from '../controllers/application.controller.js';

 const router = express.Router();

router.use(protectRoute);

router.get("/stats", getStats);
router.route("/").get(getApplications).post(createApplication);
router.route("/:id").put(updateApplication).delete(deleteApplication);

export default router;