"use client"

import React, { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import { useToast } from "../ui/use-toast"
import { Link, useNavigate } from "react-router-dom"
import api from "@/lib/axios";

export default function DoctorPatientRegister() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState<"doctor" | "patient">("doctor")

  const [doctorData, setDoctorData] = useState({
    name: "",
    email: "",
    phone: "",
    specialization: "",
    password: "",
    confirmPassword: "",
    role: "doctor"
  })

  const [patientData, setPatientData] = useState({
    name: "",
    gender: "",
    dob: "",
    bloodGroup: "",
    email: "",
    phone: "",
    weight: "",
    height: "",
    password: "",
    confirmPassword: "",
    role: "patient"
  })

  const handleDoctorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setDoctorData((prev) => ({ ...prev, [name]: value }))
  }

  const handlePatientChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setPatientData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (activeTab === "doctor") {
        if (doctorData.password !== doctorData.confirmPassword) {
          toast({
            title: "Password mismatch",
            description: "Doctor passwords do not match",
            variant: "destructive",
          })
          return
        }

        // Send doctor data to backend
        await api.post("/auth/register", doctorData)

        toast({
          title: "Doctor Registered",
          description: `Welcome Dr. ${doctorData.name}`,
        })
      } else {
        if (patientData.password !== patientData.confirmPassword) {
          toast({
            title: "Password mismatch",
            description: "Patient passwords do not match",
            variant: "destructive",
          })
          return
        }

        // Send patient data to backend
        await api.post("/auth/register", {
          ...patientData,
          age: 25 // TODO: Calculate from DOB
        })

        toast({
          title: "Patient Registered",
          description: `Welcome ${patientData.name}`,
        })
      }



      navigate("/login")
    } catch (error: any) {
      toast({
        title: "Registration Failed",
        description: error.response?.data?.message || "Something went wrong",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="h-screen w-screen bg-gray-100 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-10 space-y-6">
        <div className="flex justify-center gap-4 mb-4">
          <Button
            variant={activeTab === "doctor" ? "default" : "outline"}
            onClick={() => setActiveTab("doctor")}
          >
            Doctor Registration
          </Button>
          <Button
            variant={activeTab === "patient" ? "default" : "outline"}
            onClick={() => setActiveTab("patient")}
          >
            Patient Registration
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          {activeTab === "doctor" ? (
            <>
              <div className="space-y-2 col-span-1">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={doctorData.name}
                  onChange={handleDoctorChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={doctorData.email}
                  onChange={handleDoctorChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  pattern="[0-9]{10}"
                  value={doctorData.phone}
                  onChange={handleDoctorChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="specialization">Specialization</Label>
                <Input
                  id="specialization"
                  name="specialization"
                  value={doctorData.specialization}
                  onChange={handleDoctorChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={doctorData.password}
                  onChange={handleDoctorChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={doctorData.confirmPassword}
                  onChange={handleDoctorChange}
                  required
                />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2 col-span-1">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={patientData.name}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="gender">Gender</Label>
                <select
                  id="gender"
                  name="gender"
                  value={patientData.gender}
                  onChange={handlePatientChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input
                  id="dob"
                  name="dob"
                  type="date"
                  value={patientData.dob}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="bloodGroup">Blood Group</Label>
                <select
                  id="bloodGroup"
                  name="bloodGroup"
                  value={patientData.bloodGroup}
                  onChange={handlePatientChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                >
                  <option value="">Select Blood Group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={patientData.email}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  pattern="[0-9]{10}"
                  value={patientData.phone}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  name="weight"
                  type="number"
                  value={patientData.weight}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  name="height"
                  type="number"
                  value={patientData.height}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  value={patientData.password}
                  onChange={handlePatientChange}
                  required
                />
              </div>

              <div className="space-y-2 col-span-1">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={patientData.confirmPassword}
                  onChange={handlePatientChange}
                  required
                />
              </div>
            </>
          )}

          <div className="col-span-2">
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              {activeTab === "doctor" ? "Register as Doctor" : "Register as Patient"}
            </Button>
            <p className="text-center text-sm text-gray-600 mt-4">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Sign In
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}
