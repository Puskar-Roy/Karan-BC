import mongoose from "mongoose";
import config from "../config/config";
import { User } from "../models/userSchema";
import { DoctorProfile } from "../models/DoctorProfile";
import { PatientProfile } from "../models/PatientProfile";
import bcrypt from "bcryptjs";

const doctors = [
    {
        name: "Dr. Gregory House",
        email: "house@example.com",
        role: "doctor",
        specialization: "Diagnostician",
        slotDay: "Monday",
    },
    {
        name: "Dr. Meredith Grey",
        email: "grey@example.com",
        role: "doctor",
        specialization: "General Surgery",
        slotDay: "Tuesday",
    },
    {
        name: "Dr. Shaun Murphy",
        email: "murphy@example.com",
        role: "doctor",
        specialization: "Surgical Resident",
        slotDay: "Wednesday",
    },
    {
        name: "Dr. Strange",
        email: "strange@example.com",
        role: "doctor",
        specialization: "Neurosurgeon",
        slotDay: "Thursday",
    },
    {
        name: "Dr. Who",
        email: "who@example.com",
        role: "doctor",
        specialization: "Time Lord",
        slotDay: "Friday",
    },
];

const patients = [
    {
        name: "John Doe",
        email: "john@example.com",
        role: "patient",
        age: 30,
        gender: "male",
        symptoms: ["Headache", "Fever"],
    },
    {
        name: "Jane Smith",
        email: "jane@example.com",
        role: "patient",
        age: 25,
        gender: "female",
        symptoms: ["Cough", "Cold"],
    },
    {
        name: "Alice Johnson",
        email: "alice@example.com",
        role: "patient",
        age: 40,
        gender: "female",
        symptoms: ["Back Pain"],
    },
    {
        name: "Bob Brown",
        email: "bob@example.com",
        role: "patient",
        age: 50,
        gender: "male",
        symptoms: ["Chest Pain"],
    },
    {
        name: "Charlie Davis",
        email: "charlie@example.com",
        role: "patient",
        age: 20,
        gender: "male",
        symptoms: ["Stomach Ache"],
    },
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(config.MONGOURI);
        console.log("[📥] Connected to MongoDB for seeding!");

        // Delete existing data
        await User.deleteMany({});
        await DoctorProfile.deleteMany({});
        await PatientProfile.deleteMany({});
        console.log("[🗑️] Deleted existing data!");

        const passwordHash = await bcrypt.hash("password123", 12);

        // Create Doctors
        for (const doc of doctors) {
            const newUser = await User.create({
                name: doc.name,
                email: doc.email,
                password: passwordHash,
                role: "doctor",
            });

            await DoctorProfile.create({
                user: newUser._id,
                specialization: doc.specialization,
                slots: [
                    {
                        day: doc.slotDay,
                        startTime: "09:00",
                        endTime: "17:00",
                        slotDuration: 30,
                    },
                ],
            });
            console.log(`[👨‍⚕️] Created Doctor: ${doc.name} (${doc.email})`);
        }

        // Create Patients
        for (const pat of patients) {
            const newUser = await User.create({
                name: pat.name,
                email: pat.email,
                password: passwordHash,
                role: "patient",
            });

            await PatientProfile.create({
                user: newUser._id,
                age: pat.age,
                gender: pat.gender as "male" | "female" | "other",
                medicalHistory: pat.symptoms,
            });
            console.log(`[🤒] Created Patient: ${pat.name} (${pat.email})`);
        }

        console.log("[✅] Database seeded successfully!");
        process.exit(0);
    } catch (error) {
        console.error("[❌] Error seeding database:", error);
        process.exit(1);
    }
};

seedDatabase();





