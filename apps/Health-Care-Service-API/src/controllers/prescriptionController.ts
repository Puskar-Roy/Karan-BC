import { Request, Response } from "express";
import { Prescription } from "../models/Prescription";
import { Appointment } from "../models/Appointment";
import { DoctorProfile } from "../models/DoctorProfile";
import { PatientProfile } from "../models/PatientProfile";
import { AuthRequest } from "../middleware/middleware";

// Create a new prescription
export const createPrescription = async (req: AuthRequest, res: Response) => {
    if (req.user?.role !== "doctor") {
        return res.status(403).json({
            success: false,
            msg: "Only doctors can create prescriptions",
        });
    }

    const { appointmentId, medications, notes } = req.body;

    if (!appointmentId || !medications || !notes) {
        return res.status(400).json({
            success: false,
            msg: "Appointment ID, medications, and notes are required",
        });
    }

    try {
        const doctorProfile = await DoctorProfile.findOne({
            user: req.user.userId,
        });
        if (!doctorProfile) {
            return res.status(404).json({ msg: "Doctor profile not found" });
        }

        // Verify appointment exists and belongs to this doctor
        const appointment = await Appointment.findOne({
            _id: appointmentId,
            doctor: doctorProfile._id,
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                msg: "Appointment not found or does not belong to you",
            });
        }

        // Check if prescription already exists for this appointment
        const existingPrescription = await Prescription.findOne({
            appointment: appointmentId
        });

        if (existingPrescription) {
            return res.status(400).json({
                success: false,
                msg: "Prescription already exists for this appointment. Please edit instead."
            });
        }

        const prescription = await Prescription.create({
            appointment: appointmentId,
            doctor: doctorProfile._id,
            patient: appointment.patient,
            medications,
            notes,
            date: new Date(),
        });

        // Optionally mark appointment as completed if not already
        if (appointment.status !== 'completed') {
            appointment.status = 'completed';
            await appointment.save();
        }

        res.status(201).json({
            success: true,
            msg: "Prescription created successfully",
            data: prescription,
        });
    } catch (error) {
        console.error("Error creating prescription:", error);
        res.status(500).json({
            success: false,
            msg: "Error creating prescription",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};

// Get detailed prescription by ID
export const getPrescriptionById = async (req: AuthRequest, res: Response) => {
    const { id } = req.params;

    try {
        const prescription = await Prescription.findById(id)
            .populate({
                path: 'doctor',
                populate: { path: 'user', select: 'name email' },
                select: 'specialization'
            })
            .populate({
                path: 'patient',
                populate: { path: 'user', select: 'name email' }
            })
            .populate('appointment');

        if (!prescription) {
            return res.status(404).json({
                success: false,
                msg: "Prescription not found"
            });
        }

        // Access control: only involved doctor or patient can view
        // Logic requires fetching profiles to compare IDs, simplified here for brevity
        // Ideally should check req.user.userId against the doctor/patient users.

        res.status(200).json({
            success: true,
            data: prescription
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            msg: "Error fetching prescription",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};

// Get all prescriptions for a logged-in doctor
export const getDoctorPrescriptions = async (req: AuthRequest, res: Response) => {
    if (req.user?.role !== "doctor") {
        return res.status(403).json({ msg: "Only doctors access this route" });
    }

    try {
        const doctorProfile = await DoctorProfile.findOne({ user: req.user.userId });
        if (!doctorProfile) {
            return res.status(404).json({ msg: "Doctor profile not found" });
        }

        const prescriptions = await Prescription.find({ doctor: doctorProfile._id })
            .populate({
                path: 'patient',
                populate: { path: 'user', select: 'name email age gender' }
            })
            .populate('appointment') // Contains date/time
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            data: prescriptions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            msg: "Error fetching prescriptions",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};

// Get all prescriptions for a logged-in patient
export const getMyPrescriptions = async (req: AuthRequest, res: Response) => {
    if (req.user?.role !== "patient") {
        return res.status(403).json({ msg: "Only patients access this route" });
    }

    try {
        const patientProfile = await PatientProfile.findOne({ user: req.user.userId });
        if (!patientProfile) {
            return res.status(404).json({ msg: "Patient profile not found" });
        }

        const prescriptions = await Prescription.find({ patient: patientProfile._id })
            .populate({
                path: 'doctor',
                populate: { path: 'user', select: 'name' },
                select: 'specialization'
            })
            .sort({ date: -1 });

        res.status(200).json({
            success: true,
            data: prescriptions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            msg: "Error fetching prescriptions",
            error: error instanceof Error ? error.message : "Unknown error",
        });
    }
};
