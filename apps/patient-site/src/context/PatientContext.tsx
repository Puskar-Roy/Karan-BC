"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type DiseaseType = {
  name: string
  details: string
}

type AppointmentType = {
  date: string
  time: string
  type: string
  doctor: string
}

type PatientType = {
  id: number
  name: string
  gender: string
  age: string
  bloodGroup: string
  dob: string
  phone: string
  email: string
  diseaseHistory: DiseaseType[]
  upcomingAppointments: AppointmentType[]
}

type PatientContextType = {
  patients: PatientType[]
  currentPatient: PatientType | null
  setCurrentPatient: (patient: PatientType | null) => void
}

const PatientContext = createContext<PatientContextType | undefined>(undefined)

export function PatientProvider({ children }: { children: ReactNode }) {
  // Sample patient data
  const [patients] = useState<PatientType[]>([
    {
      id: 1,
      name: "Mr. Karan Purkait",
      gender: "Male",
      age: "22+",
      bloodGroup: "A+",
      dob: "17.06.2003",
      phone: "8876323266",
      email: "gufyugy@gmail.com",
      diseaseHistory: [
        { name: "Blood Sugar", details: "high blood sugar level - 80" },
        { name: "Thyroid", details: "" },
      ],
      upcomingAppointments: [
        {
          date: "July 30, 2022",
          time: "08:30 am - 10:30 am",
          type: "Nurse Visit 20",
          doctor: "Dr. Carol E Reiput-nunde",
        },
      ],
    },
    {
      id: 2,
      name: "Jenny Wilson",
      gender: "Female",
      age: "35",
      bloodGroup: "B+",
      dob: "12.03.1988",
      phone: "9876543210",
      email: "jenny.wilson@example.com",
      diseaseHistory: [
        { name: "Hypertension", details: "Controlled with medication" },
        { name: "Asthma", details: "Mild, occasional flare-ups" },
      ],
      upcomingAppointments: [
        {
          date: "August 15, 2022",
          time: "09:00 am - 10:00 am",
          type: "Follow-up",
          doctor: "Dr. Jacob Jones",
        },
      ],
    },
    {
      id: 3,
      name: "Albert Flores",
      gender: "Male",
      age: "42",
      bloodGroup: "O+",
      dob: "05.11.1981",
      phone: "8765432109",
      email: "albert.flores@example.com",
      diseaseHistory: [
        { name: "Diabetes Type 2", details: "Diagnosed 5 years ago" },
        { name: "High Cholesterol", details: "LDL: 160 mg/dL" },
      ],
      upcomingAppointments: [
        {
          date: "August 5, 2022",
          time: "11:00 am - 12:00 pm",
          type: "Consultation",
          doctor: "Dr. Leslie Alexander",
        },
      ],
    },
    {
      id: 4,
      name: "Floyd Miles",
      gender: "Male",
      age: "28",
      bloodGroup: "AB-",
      dob: "22.07.1995",
      phone: "7654321098",
      email: "floyd.miles@example.com",
      diseaseHistory: [{ name: "Migraine", details: "Frequent episodes" }],
      upcomingAppointments: [
        {
          date: "August 10, 2022",
          time: "02:00 pm - 03:00 pm",
          type: "Neurological Assessment",
          doctor: "Dr. Dianne Russell",
        },
      ],
    },
    {
      id: 5,
      name: "Marvin McKinney",
      gender: "Male",
      age: "55",
      bloodGroup: "A-",
      dob: "18.04.1968",
      phone: "6543210987",
      email: "marvin.mckinney@example.com",
      diseaseHistory: [
        { name: "Coronary Artery Disease", details: "Stent placed in 2020" },
        { name: "Arthritis", details: "Affecting knees and hands" },
      ],
      upcomingAppointments: [
        {
          date: "August 20, 2022",
          time: "10:30 am - 11:30 am",
          type: "Cardiac Checkup",
          doctor: "Dr. Jacob Jones",
        },
      ],
    },
  ])

  const [currentPatient, setCurrentPatient] = useState<PatientType | null>(patients[0])

  return (
    <PatientContext.Provider value={{ patients, currentPatient, setCurrentPatient }}>
      {children}
    </PatientContext.Provider>
  )
}

export function usePatientContext() {
  const context = useContext(PatientContext)
  if (context === undefined) {
    throw new Error("usePatientContext must be used within a PatientProvider")
  }
  return context
}
