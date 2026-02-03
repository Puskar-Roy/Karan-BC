"use client"

import { ChevronRight, X, Camera } from "lucide-react"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { useState } from "react"
import { usePatientContext } from "../../context/PatientContext"
import {useAuthContext} from '../hooks/useAuthContext'
interface PatientInfoProps {
  onClose?: () => void
}

export default function PatientInfo({ onClose }: PatientInfoProps) {
  const { currentPatient } = usePatientContext()
  const [profilePic, setProfilePic] = useState<string | null>(currentPatient?.profilePic || null)
  const {state} = useAuthContext();
  const handleProfilePicChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      const reader = new FileReader()

      reader.onloadend = () => {
        setProfilePic(reader.result as string)
      }

      reader.readAsDataURL(file)
    }
  }

  if (!currentPatient) {
    return (
      <div className="h-full w-80 border-l bg-white p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">No Patient Selected</h2>
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={onClose}>
            <X className="h-5 w-5" />
            <span className="sr-only">Close patient info</span>
          </Button>
        </div>
        <p className="text-gray-500">Please select a patient to view their information.</p>
      </div>
    )
  }

  return (
    <div className="h-full w-80 border-l bg-white p-6 overflow-y-auto">
      {/* Profile Picture */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative">
          <img
            src={
              profilePic ||
              "https://w7.pngwing.com/pngs/178/595/png-transparent-user-profile-computer-icons-login-user-avatars-thumbnail.png"
            } // Default image if no profile picture
            alt="Profile Picture"
            className="w-24 h-24 rounded-full border border-gray-300 object-cover"
          />
          <label
            htmlFor="profilePicUpload"
            className="absolute bottom-0 right-0 bg-blue-500 p-1 rounded-full cursor-pointer"
          >
            <Camera className="text-white w-5 h-5" />
          </label>
          <input
            type="file"
            id="profilePicUpload"
            className="hidden"
            accept="image/*"
            onChange={handleProfilePicChange}
          />
        </div>
        <h2 className="mt-4 text-xl font-bold">{state.user?.data.user.name}</h2>
        <p className="text-sm text-gray-500">
          Patient ID: {state.user?.data.user._id}
        </p>
      </div>

      {/* Patient Details */}
      <div className="grid grid-cols-3 gap-4 text-center mb-6">
        <div>
          <p className="text-sm text-gray-500 mb-1">Gender</p>
          <p className="font-medium">{state.user?.data.user.profile.gender}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 mb-1">Age</p>
          <p className="font-medium">{state.user?.data.user.profile.age}</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 mb-1">Blood Group</p>
          <p className="font-medium">{state.user?.data.user.profile.bloodGroup}</p>
        </div>
      </div>

      {/* Patient Information Card */}
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Patient Information</h3>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-500">Date of Birth</p>
              <p className="font-medium">{currentPatient.dob}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Phone Number</p>
              <p className="font-medium">{currentPatient.phone}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">E mail ID</p>
              <p className="font-medium">{state.user?.data.user.email}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Disease History Card */}
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Disease History</h3>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-3">
            {currentPatient.diseaseHistory.map((disease, index) => (
              <div key={index}>
                <p className="text-sm text-gray-500">{disease.name}</p>
                <p className="font-medium">{disease.details}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Upcoming Appointment Card */}
      {currentPatient.upcomingAppointments.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Upcoming Appointment</h3>
              <Button variant="ghost" size="icon" className="h-6 w-6">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            {currentPatient.upcomingAppointments.map((appointment, index) => (
              <div key={index} className="mb-4 last:mb-0">
                <p className="font-medium text-blue-600 mb-2">
                  {appointment.date}
                </p>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  <p className="text-sm text-gray-500">{appointment.time}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 ml-auto"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
                <div className="pl-4">
                  <p className="font-medium">{appointment.type}</p>
                  <p className="text-sm text-gray-500">{appointment.doctor}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
