import express from "express";
import { getToken } from "../controllers/meetingController";
// import { protect } from "../middleware/authMiddleware"; // Add auth middleware if needed later

const router = express.Router();

router.post("/get-token", getToken);

export default router;
