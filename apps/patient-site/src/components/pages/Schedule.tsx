"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  User,
  Stethoscope,
  MapPin,
  Video,
  FileText,
  CheckCircle,
} from "lucide-react";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Textarea } from "../ui/textarea";
import { useToast } from "../ui/use-toast";
import { useAuthContext } from "../../components/hooks/useAuthContext";

interface Department {
  id: string;
  name: string;
}

interface Doctor {
  id: string;
  userid?: string;
  name: string;
  slots: Slot[];
}

interface Slot {
  day: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
}

// Define API response interfaces
interface ApiDoctorResponse {
  id: string;
  userId: string;
  name: string;
  slots?: Slot[];
}

interface DoctorApiResponse {
  success: boolean;
  data: ApiDoctorResponse[];
  message?: string;
}

interface SlotApiResponse {
  success: boolean;
  data: {
    availableSlots: string[];
  };
  message?: string;
}

interface AppointmentBookResponse {
  success: boolean;
  message?: string;
  data?: unknown;
}

import api from "@/lib/axios";

// ... (keep interfaces)

export default function Schedule() {
  const { toast } = useToast();
  const { state } = useAuthContext();

  const [step, setStep] = useState(1);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [availableDoctors, setAvailableDoctors] = useState<Doctor[]>([]);
  const [doctorSlots, setDoctorSlots] = useState<Slot[]>([]);
  const [availableTimeSlots, setAvailableTimeSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const [appointmentData, setAppointmentData] = useState({
    userid: state.user?.data.user._id,
    date: "",
    time: "",
    type: "in-person",
    department: "",
    doctor: "",
    reason: "",
    notes: "",
  });

  // Fetch departments
  useEffect(() => {
    const fetchSpecializations = async () => {
      try {
        const res = await api.get("/specializations");
        if (res.data.success) {
          const fetchedDepartments: Department[] = res.data.data.map(
            (name: string) => ({
              id: name.toLowerCase().replace(/\s+/g, "-"),
              name,
            })
          );
          setDepartments(fetchedDepartments);
        }
      } catch (error) {
        console.error("Error fetching specializations:", error);
      }
    };

    fetchSpecializations();
  }, []);

  const handleInputChange = async (field: string, value: string) => {
    setAppointmentData((prev) => ({ ...prev, [field]: value }));

    // Handle department change
    if (field === "department") {
      setAppointmentData((prev) => ({
        ...prev,
        doctor: "",
        time: "",
        date: "",
      }));
      setAvailableDoctors([]);
      setAvailableTimeSlots([]);

      const selectedDept = departments.find((d) => d.id === value);
      if (selectedDept) {
        try {
          setLoading(true);
          const res = await api.get(
            `/specializations/${encodeURIComponent(selectedDept.name)}/doctors`
          );
          if (res.data.success) {
            const fetchedDoctors: Doctor[] = res.data.data.map(
              (doc: ApiDoctorResponse) => ({
                id: doc.id,
                userid: doc.userId,
                name: doc.name,
                slots: doc.slots || [],
              })
            );
            setAvailableDoctors(fetchedDoctors);
          }
        } catch (err) {
          console.error("Error fetching doctors:", err);
        } finally {
          setLoading(false);
        }
      }
    }

    // Handle doctor change
    if (field === "doctor") {
      const selectedDoctor = availableDoctors.find((d) => d.userid === value);
      if (selectedDoctor) {
        setDoctorSlots(selectedDoctor.slots);
        setAvailableTimeSlots([]);
        setAppointmentData((prev) => ({ ...prev, date: "", time: "" }));
      }
    }

    // Handle date change
    if (field === "date") {
      setAppointmentData((prev) => ({ ...prev, time: "" }));
      setAvailableTimeSlots([]);

      try {
        setLoading(true);
        // const token = state.user?.data.token; // Handled by interceptor
        const res = await api.get(
          `/specializations/doctor/${appointmentData.doctor}/available-slots?date=${value}`
        );

        if (res.data.success && Array.isArray(res.data.data.availableSlots)) {
          if (res.data.data.availableSlots.length === 0) {
            toast({
              title: "Doctor not available",
              description: "This doctor is not available on the selected date.",
              variant: "destructive",
            });
            setAvailableTimeSlots([]);
          } else {
            setAvailableTimeSlots(res.data.data.availableSlots);
          }
        } else {
          throw new Error("Invalid slot response");
        }
      } catch (err) {
        console.error("Error fetching available slots:", err);
        toast({
          title: "Error",
          description: "Failed to fetch available slots.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (
        !appointmentData.department ||
        !appointmentData.doctor ||
        !appointmentData.reason
      ) {
        toast({
          title: "Missing information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    } else if (step === 2) {
      if (
        !appointmentData.date ||
        !appointmentData.time ||
        !appointmentData.type
      ) {
        toast({
          title: "Missing information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
    }

    setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    const token = state.user?.data.token;
    const userId = state.user?.data.user._id;

    if (!token || !userId) {
      toast({
        title: "Authentication error",
        description: "User token or ID missing.",
        variant: "destructive",
      });
      return;
    }

    const readableType =
      appointmentData.type === "in-person" ? "In-person" : "Video Consultation";

    const submittedData = {
      ...appointmentData,
      userid: userId,
      type: readableType,
    };

    try {
      setLoading(true);
      const response = await api.post(
        "/appointment/book",
        submittedData
      );

      if (response.data.success) {
        toast({
          title: "Appointment scheduled",
          description: "Your appointment has been scheduled successfully.",
        });

        // Reset form
        setAppointmentData({
          userid: "",
          date: "",
          time: "",
          type: "in-person",
          department: "",
          doctor: "",
          reason: "",
          notes: "",
        });
        setAvailableDoctors([]);
        setAvailableTimeSlots([]);
        setDoctorSlots([]);
        setStep(1);
      } else {
        throw new Error(response.data.message || "Booking failed");
      }
    } catch (error: any) {
      console.error("Error booking appointment:", error);
      const errorMessage =
        error.response?.data?.message || "Failed to book appointment.";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Calendar className="h-8 w-8 text-blue-600" />
            </div>
            Schedule Appointment
          </h1>
          <p className="text-gray-600">
            Book your medical consultation in 3 simple steps
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${step >= stepNumber
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                    }`}
                >
                  {step > stepNumber ? (
                    <CheckCircle className="h-5 w-5" />
                  ) : (
                    stepNumber
                  )}
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`w-16 h-1 mx-2 ${step > stepNumber ? "bg-blue-600" : "bg-gray-200"
                      }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600 max-w-md mx-auto">
            <span>Select Doctor</span>
            <span>Choose Time</span>
            <span>Confirm</span>
          </div>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-t-lg">
              <CardTitle className="flex items-center gap-3">
                <Stethoscope className="h-6 w-6 text-blue-600" />
                Step 1: Select Department & Doctor
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="bg-blue-100 p-1 rounded">
                    <Stethoscope className="h-4 w-4 text-blue-600" />
                  </div>
                  Department *
                </Label>
                <Select
                  onValueChange={(value) =>
                    handleInputChange("department", value)
                  }
                  value={appointmentData.department}
                >
                  <SelectTrigger className="h-12 border-gray-300">
                    <SelectValue placeholder="Choose your department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="bg-green-100 p-1 rounded">
                    <User className="h-4 w-4 text-green-600" />
                  </div>
                  Doctor *
                </Label>
                <Select
                  onValueChange={(value) => handleInputChange("doctor", value)}
                  value={appointmentData.doctor}
                  disabled={!appointmentData.department || loading}
                >
                  <SelectTrigger className="h-12 border-gray-300">
                    <SelectValue
                      placeholder={
                        loading ? "Loading doctors..." : "Select your doctor"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDoctors.map((doc) => (
                      <SelectItem key={doc.userid} value={doc.userid!}>
                        Dr. {doc.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="bg-purple-100 p-1 rounded">
                    <FileText className="h-4 w-4 text-purple-600" />
                  </div>
                  Reason for Visit *
                </Label>
                <Textarea
                  placeholder="Please describe your symptoms or reason for the visit..."
                  value={appointmentData.reason}
                  onChange={(e) => handleInputChange("reason", e.target.value)}
                  className="min-h-[100px] border-gray-300"
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  onClick={handleNext}
                  disabled={
                    !appointmentData.department ||
                    !appointmentData.doctor ||
                    !appointmentData.reason
                  }
                  className="bg-blue-600 hover:bg-blue-700 px-8"
                >
                  Next Step →
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 rounded-t-lg">
              <CardTitle className="flex items-center gap-3">
                <Clock className="h-6 w-6 text-green-600" />
                Step 2: Select Date & Time
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="bg-blue-100 p-1 rounded">
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  Appointment Date *
                </Label>
                <div className="relative">
                  <Input
                    type="date"
                    value={appointmentData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="h-12 pl-12 border-gray-300"
                  />
                  <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                  <div className="bg-green-100 p-1 rounded">
                    <Clock className="h-4 w-4 text-green-600" />
                  </div>
                  Available Time Slots *
                </Label>
                <Select
                  onValueChange={(value) => handleInputChange("time", value)}
                  value={appointmentData.time}
                  disabled={!appointmentData.date || loading}
                >
                  <SelectTrigger className="h-12 border-gray-300">
                    <SelectValue
                      placeholder={
                        loading
                          ? "Loading slots..."
                          : "Choose your preferred time"
                      }
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTimeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        🕐 {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {availableTimeSlots.length === 0 &&
                  appointmentData.date &&
                  !loading && (
                    <p className="text-sm text-amber-600 bg-amber-50 p-3 rounded-lg">
                      No slots available for selected date. Please choose a
                      different date.
                    </p>
                  )}
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-semibold text-gray-700">
                  Visit Type *
                </Label>
                <RadioGroup
                  onValueChange={(value) => handleInputChange("type", value)}
                  value={appointmentData.type}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  <div className="flex items-center space-x-3 border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <RadioGroupItem value="in-person" id="in-person" />
                    <Label
                      htmlFor="in-person"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <MapPin className="h-5 w-5 text-orange-600" />
                      In-person Visit
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <RadioGroupItem value="video" id="video" />
                    <Label
                      htmlFor="video"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <Video className="h-5 w-5 text-purple-600" />
                      Video Consultation
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={handleBack} className="px-8">
                  ← Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={
                    !appointmentData.date ||
                    !appointmentData.time ||
                    !appointmentData.type
                  }
                  className="bg-green-600 hover:bg-green-700 px-8"
                >
                  Review Details →
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <Card className="shadow-lg border-0">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-t-lg">
              <CardTitle className="flex items-center gap-3">
                <CheckCircle className="h-6 w-6 text-purple-600" />
                Step 3: Confirm Appointment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                      <Stethoscope className="h-4 w-4" />
                      Department
                    </h4>
                    <p className="text-gray-900">
                      {
                        departments.find(
                          (d) => d.id === appointmentData.department
                        )?.name
                      }
                    </p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                    <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Doctor
                    </h4>
                    <p className="text-gray-900">
                      Dr.{" "}
                      {
                        availableDoctors.find(
                          (d) => d.userid === appointmentData.doctor
                        )?.name
                      }
                    </p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg border-l-4 border-purple-400">
                    <h4 className="font-semibold text-purple-800 mb-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Date & Time
                    </h4>
                    <p className="text-gray-900">{appointmentData.date}</p>
                    <p className="text-sm text-gray-600">
                      🕐 {appointmentData.time}
                    </p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400">
                    <h4 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                      {appointmentData.type === "in-person" ? (
                        <MapPin className="h-4 w-4" />
                      ) : (
                        <Video className="h-4 w-4" />
                      )}
                      Visit Type
                    </h4>
                    <p className="text-gray-900">
                      {appointmentData.type === "in-person"
                        ? "In-person Visit"
                        : "Video Consultation"}
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <FileText className="h-4 w-4" />
                    Reason for Visit
                  </h4>
                  <p className="text-gray-900">{appointmentData.reason}</p>
                </div>

                {appointmentData.notes && (
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-yellow-800 mb-2">
                      Additional Notes
                    </h4>
                    <p className="text-gray-900">{appointmentData.notes}</p>
                  </div>
                )}

                <div className="flex justify-between pt-6 border-t">
                  <Button
                    variant="outline"
                    onClick={handleBack}
                    className="px-8"
                  >
                    ← Back to Edit
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-purple-600 hover:bg-purple-700 px-8"
                  >
                    {loading ? "Booking..." : "✓ Confirm Appointment"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
