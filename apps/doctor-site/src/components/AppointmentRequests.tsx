import React, { useState, useEffect } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import api from "../api/axios";

// Define the type for a single appointment request
type Request = {
  _id: string; // appointmentId
  name: string;
  date: string;
  problem: string;
  status: "Pending" | "Confirmed" | "Declined";
};

// Status styles
const statusStyles: Record<string, string> = {
  Confirmed: "bg-blue-100 text-blue-600",
  Declined: "bg-red-100 text-red-600",
  Pending: "bg-yellow-100 text-yellow-600",
};

const AppointmentRequests: React.FC = () => {
  const [requests, setRequests] = useState<Request[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalInfo, setModalInfo] = useState<(Request & { index: number }) | null>(null);

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true);
        const response = await api.get("/appointment/doctor/upcoming");
        if (response.data.success && response.data.data.appointments) {
          const pending = response.data.data.appointments
            .filter((app: any) => app.status === 'Pending') // Backend is 'Pending' case sensitive? Assume standard
            .map((app: any) => ({
              _id: app.appointmentId,
              name: app.patientName,
              date: app.date,
              problem: "General Checkup", // Placeholder as 'problem' might be 'symptoms' array in backend or not available here
              status: "Pending"
            }));
          setRequests(pending);
        }
      } catch (error) {
        console.error("Failed to fetch appointment requests", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const handleConfirm = (index: number) => {
    setModalInfo({ ...requests[index], index });
  };

  const confirmAppointment = () => {
    if (modalInfo !== null) {
      // Here usually we would call API to confirm
      // e.g. await api.post('/appointment/confirm', { id: modalInfo._id })

      setRequests((prev) =>
        prev.map((req, i) =>
          i === modalInfo.index ? { ...req, status: "Confirmed" } : req
        )
      );
      setModalInfo(null);
    }
  };

  const declineAppointment = (index: number) => {
    // Here usually we would call API to decline
    setRequests((prev) =>
      prev.map((req, i) => (i === index ? { ...req, status: "Declined" } : req))
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg relative">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">
        Daily Appointment Requests
      </h3>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead>
            <tr className="text-gray-500 border-b border-gray-200">
              <th className="pb-3">Patient Name</th>
              <th>Date In</th>
              <th>Problem</th>
              <th>Status</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="text-center py-4">Loading requests...</td>
              </tr>
            ) : requests.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-500">No pending requests.</td>
              </tr>
            ) : (
              requests.map((req, idx) => (
                <tr
                  key={req._id || idx}
                  className="bg-gray-5 rounded-lg hover:shadow-md transition duration-200"
                >
                  <td className="py-4 px-2 font-medium text-gray-800">{req.name}</td>
                  <td className="text-gray-600">{req.date}</td>
                  <td className="text-gray-600">{req.problem}</td>
                  <td>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[req.status] || ''}`}
                    >
                      {req.status}
                    </span>
                  </td>
                  <td>
                    {req.status === "Pending" ? (
                      <div className="flex justify-center gap-4">
                        <div
                          onClick={() => handleConfirm(idx)}
                          className="p-2 bg-green-100 text-green-700 rounded-full hover:bg-green-200 hover:scale-110 transition-all cursor-pointer"
                          title="Confirm"
                        >
                          <FiCheck size={20} />
                        </div>
                        <div
                          onClick={() => declineAppointment(idx)}
                          className="p-2 bg-red-100 text-red-700 rounded-full hover:bg-red-200 hover:scale-110 transition-all cursor-pointer"
                          title="Decline"
                        >
                          <FiX size={20} />
                        </div>
                      </div>
                    ) : (
                      <div className="text-gray-400 text-center">—</div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modalInfo && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
            <h2 className="text-lg font-semibold mb-4 text-gray-800">
              Confirm Appointment
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Are you sure you want to confirm the appointment for{" "}
              <strong>{modalInfo.name}</strong> regarding{" "}
              <strong>{modalInfo.problem}</strong> on{" "}
              <strong>{modalInfo.date}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setModalInfo(null)}
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 bg-gray-300 hover:bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={confirmAppointment}
                className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentRequests;
