import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { useAuthContext } from "../hooks/useAuthContext";

interface Appointment {
  time: string;
  title: string;
  doctor: string;
  color: string;
}

const AppointmentSidebar: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const { state } = useAuthContext();
  const doctorName = state.user?.data.user.name || "Doctor";

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        // For a real sidebar we'd probably want upcoming appointments for TODAY
        // But for now, just filtering top 3 upcoming from the same endpoint
        const response = await api.get("/appointment/doctor/upcoming");
        if (response.data.success && response.data.data.appointments) {
          const upcoming = response.data.data.appointments
            .filter((app: any) => app.status === 'Scheduled' || app.status === 'Confirmed')
            .slice(0, 3)
            .map((app: any) => ({
              time: app.time,
              title: `Visit with ${app.patientName}`,
              doctor: doctorName,
              color: "blue" // could randomize or base on status
            }));
          setAppointments(upcoming);
        }

      } catch (error) {
        console.error("Error fetching sidebar appointments", error);
      }
    };
    fetchAppointments();
  }, [doctorName]);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const currentDate = today.getDate();

  const monthName = today.toLocaleString("default", { month: "long" });

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  const startOffset = firstDay === 0 ? 6 : firstDay - 1;

  return (
    <div className="bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
      {/* Calendar */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
          📅 <span>{monthName}, {year}</span>
        </h3>

        <div className="grid grid-cols-7 text-sm text-gray-500 font-medium mb-2 gap-y-1">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
            <div key={day} className="text-center">{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 text-sm text-gray-700 gap-y-2 gap-x-1">
          {Array.from({ length: startOffset }).map((_, idx) => (
            <div key={`empty-${idx}`} />
          ))}
          {Array.from({ length: totalDays }).map((_, i) => {
            const day = i + 1;
            const isToday = day === currentDate;

            return (
              <div
                key={day}
                className={`h-9 w-9 mx-auto flex items-center justify-center rounded-full cursor-pointer 
                transition-all duration-200
                ${isToday
                    ? "bg-blue-600 text-white font-semibold shadow"
                    : "hover:bg-blue-100 hover:text-blue-600"}`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* Upcoming Appointments */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-5 flex items-center gap-2">
          🩺 <span className="underline-offset-4">Upcoming Appointments</span>
        </h3>

        <div className="space-y-4">
          {appointments.length === 0 ? (
            <p className="text-gray-500 text-sm text-center">No upcoming appointments today.</p>
          ) : (
            appointments.map((app, idx) => (
              <div
                key={idx}
                className={`relative pl-4 border-l-4 rounded-xl p-4 bg-white shadow-sm hover:shadow-md transition-shadow duration-300 
                    border-${app.color}-500`}
              >
                <div className="text-[13px] font-medium text-gray-500 mb-1">
                  <span className={`inline-block px-2 py-0.5 rounded-full bg-${app.color}-100 text-${app.color}-600`}>
                    {app.time}
                  </span>
                </div>
                <div className="text-base font-semibold text-gray-800">{app.title}</div>
                <div className="text-xs text-gray-500 mt-1">
                  <span className="font-medium text-gray-700">Doctor:</span> {app.doctor}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentSidebar;
