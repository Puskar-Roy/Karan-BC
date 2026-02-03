import express from "express";
import {
    createPrescription,
    getMyPrescriptions,
    getPrescriptionById,
    getDoctorPrescriptions,
} from "../controllers/prescriptionController";
import { authMiddleware } from "../middleware/middleware";

const router = express.Router();

// Doctor creates a prescription
router.post("/create", authMiddleware, createPrescription);

// Get all prescriptions for doctor
router.get("/doctor/prescriptions", authMiddleware, getDoctorPrescriptions);

// Patient gets their own prescriptions
router.get("/my-prescriptions", authMiddleware, getMyPrescriptions);

// Get specific prescription details
router.get("/:id", authMiddleware, getPrescriptionById);

export default router;
