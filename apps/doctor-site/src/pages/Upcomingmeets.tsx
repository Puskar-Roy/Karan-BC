import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

interface Appointment {
  appointmentId: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  status: string;
  rawDate: string;
  rawTime: string;
}

interface ApiResponse {
  success: boolean;
  data: {
    appointments: Appointment[];
  };
}

const Upcomingmeets: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get("/appointment/doctor/upcoming");
      const data: ApiResponse = response.data;

      if (data.success && data.data) {
        // Filter for scheduled appointments only for the "Available Meets" view
        const scheduled = (data.data.appointments || []).filter(
          app => app.status.toLowerCase() === 'scheduled' || app.status.toLowerCase() === 'confirmed'
        );
        setAppointments(scheduled);
      }
    } catch (err: any) {
      console.error("Error fetching appointments:", err);
      setError("Failed to load upcoming meets.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const handleJoinCall = (appointment: Appointment) => {
    // Navigate to meeting page with room name based on appointment ID
    navigate(`/meets?room=appointment-${appointment.appointmentId}&name=Doctor`);
  };

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-center text-red-500">{error}</div>;

  return (
    <div className="min-h-screen flex justify-center w-full">
      <div className="w-full mx-auto p-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Upcoming Video Calls
        </h2>
        {appointments.length === 0 ? (
          <p className="text-gray-500 text-center">No scheduled appointments for video calls.</p>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.appointmentId}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition"
              >
                <div className="flex-1">
                  <p className="text-lg font-medium text-gray-800">
                    {appointment.patientName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {appointment.date} at {appointment.time}
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium px-3 py-1 rounded-full bg-green-100 text-green-800">
                    {appointment.status}
                  </span>
                  <button
                    onClick={() => handleJoinCall(appointment)}
                    className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition"
                  >
                    Join Video Call
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Upcomingmeets;
