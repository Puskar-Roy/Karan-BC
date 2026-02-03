import React, { useState, useEffect } from "react";
import { FaSort, FaFilter, FaSearch, FaEye } from "react-icons/fa";
import api from "../api/axios";
import { useAuthContext } from "../hooks/useAuthContext";

interface HistoryRecord {
  patientName: string;
  image: string;
  date: string;
  time: string; // From appointment if available
  diagnosis: string; // Extracted from notes
  prescriptionId: string;
  medications: string[];
}

const AppointmentHistory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { state } = useAuthContext();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await api.get("/prescriptions/doctor/prescriptions");

        if (response.data.success) {
          const fetchedRecords = response.data.data.map((p: any) => {
            // Extract diagnosis from notes: "Diagnosis: Flu..."
            let diagnosis = "N/A";
            if (p.notes) {
              const match = p.notes.match(/Diagnosis:\s*(.*?)(\n|$)/);
              if (match) diagnosis = match[1].trim();
            }

            return {
              patientName: p.patient?.user?.name || "Unknown",
              image: `https://ui-avatars.com/api/?name=${p.patient?.user?.name || "Unknown"}&background=random`,
              date: new Date(p.date).toLocaleDateString(),
              time: p.appointment?.time || "N/A",
              diagnosis,
              prescriptionId: p._id,
              medications: p.medications
            }
          });
          setRecords(fetchedRecords);
        }
      } catch (error) {
        console.error("Failed to fetch history", error);
      } finally {
        setLoading(false);
      }
    };

    if (state.user?.data.token) {
      fetchHistory();
    }
  }, [state.user?.data.token]);

  const filteredRecords = records
    .filter((r) =>
      r.patientName.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      const nameA = a.patientName.toLowerCase();
      const nameB = b.patientName.toLowerCase();
      return sortAsc ? nameA.localeCompare(nameB) : nameB.localeCompare(nameA);
    });

  return (
    <div className="p-6 bg-white rounded-xl shadow-md min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-4 w-full sm:w-auto">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              📋 Patient History
            </h2>
            <p className="text-sm text-gray-500">
              View treated patients and prescriptions.
            </p>
          </div>
          <div className="relative mt-2 sm:mt-0 sm:ml-4">
            <input
              type="text"
              placeholder="Search by name"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-md border shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white w-full sm:w-64"
            />
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSortAsc(!sortAsc)}
            className="flex items-center gap-1 px-3 py-2 bg-gray-100 text-gray-700 border rounded hover:bg-gray-200 shadow-sm"
          >
            <FaSort /> Sort ({sortAsc ? "A-Z" : "Z-A"})
          </button>
        </div>
      </div>

      <div className="overflow-auto rounded-md border border-gray-200">
        <table className="min-w-full text-left text-sm text-gray-700">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-2">Patient</th>
              <th className="px-4 py-2">Date Visited</th>
              <th className="px-4 py-2">Diagnosis</th>
              <th className="px-4 py-2">Prescribed Items</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="text-center py-6">Loading...</td></tr>
            ) : filteredRecords.length > 0 ? (
              filteredRecords.map((rec, idx) => (
                <tr key={idx} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2 flex items-center gap-3">
                    <img src={rec.image} alt={rec.patientName} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex flex-col">
                      <span className="font-semibold">{rec.patientName}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <div>{rec.date}</div>
                    <div className="text-xs text-gray-500">{rec.time}</div>
                  </td>
                  <td className="px-4 py-2 font-medium text-blue-700">{rec.diagnosis}</td>
                  <td className="px-4 py-2 max-w-xs truncate" title={rec.medications.join(', ')}>
                    {rec.medications.length} items
                  </td>
                  <td className="px-4 py-2">
                    <button
                      onClick={() => alert(`Full prescription details for ${rec.patientName}:\n\n${rec.medications.join('\n')}`)}
                      className="flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm"
                    >
                      <FaEye /> View
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan={5} className="text-center py-6 text-gray-400">No patient history found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppointmentHistory;
