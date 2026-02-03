import React, { useState, useEffect, useCallback } from "react";
import {
  FaSort,
  FaSearch,
  FaEdit,
  FaEye,
  FaCalendarAlt,
  FaExclamationTriangle,

  FaUserMd,
  FaClock,
  FaFilter,
} from "react-icons/fa";
import { useAuthContext } from "../hooks/useAuthContext";

interface Appointment {
  appointmentId: string;
  patientId: string;
  patientName: string;
  patientEmail: string;
  patientAge: number;
  patientGender: string;
  patientBloodGroup: string;
  patientMedicalHistory: string[];
  date: string;
  time: string;
  reasonForVisit: string;
  status: string;
  rawDate: string;
  rawTime: string;
  createdAt: string;
}

interface GroupedAppointments {
  date: string;
  appointments: Appointment[];
}

interface DoctorInfo {
  name: string;
  email: string;
  specialization: string;
}

interface ApiResponse {
  success: boolean;
  msg: string;
  data: {
    appointments: Appointment[];
    groupedByDate: GroupedAppointments[];
    totalAppointments: number;
    doctorName: string;
    doctorEmail: string;
    specialization: string;
  };
}

const Appointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<
    Appointment[]
  >([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [sortField, setSortField] = useState<"name" | "date">("name");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [doctorInfo, setDoctorInfo] = useState<DoctorInfo | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const { state } = useAuthContext();

  // Memoize fetchAppointments to prevent unnecessary re-renders
  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const token = state.user?.data.token;

      // Check if token exists
      if (!token) {
        throw new Error("Authentication token not found. Please login again.");
      }

      const response = await fetch(
        "http://localhost:5050/api/appointment/doctor/upcoming",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error("Authentication failed. Please login again.");
        }
        throw new Error(`Failed to fetch appointments (${response.status})`);
      }

      const data: ApiResponse = await response.json();

      if (data.success && data.data) {
        setAppointments(data.data.appointments || []);
        setDoctorInfo({
          name: data.data.doctorName,
          email: data.data.doctorEmail,
          specialization: data.data.specialization,
        });
        setLastUpdated(new Date());
      } else {
        throw new Error(data.msg || "Failed to fetch appointments");
      }
    } catch (error: any) {
      console.error("Error fetching appointments:", error);
      setError(
        error.response?.data?.message || "An error occurred fetching appointments."
      );
    } finally {
      setLoading(false);
    }
  }, []); // api client handles auth, usually no deps needed unless ID changes

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]); // Fixed dependency

  useEffect(() => {
    const filtered = appointments.filter((appointment) => {
      // Changed to const
      const matchesSearch =
        appointment.patientName
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        appointment.reasonForVisit
          .toLowerCase()
          .includes(searchTerm.toLowerCase()) ||
        appointment.patientEmail
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesFilter =
        filterStatus === "all" ||
        appointment.status.toLowerCase() === filterStatus.toLowerCase();

      return matchesSearch && matchesFilter;
    });

    // Enhanced sorting
    filtered.sort((a, b) => {
      if (sortField === "name") {
        const nameA = a.patientName.toLowerCase();
        const nameB = b.patientName.toLowerCase();
        return sortAsc
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      } else {
        const dateA = new Date(a.rawDate + " " + a.rawTime);
        const dateB = new Date(b.rawDate + " " + b.rawTime);
        return sortAsc
          ? dateA.getTime() - dateB.getTime()
          : dateB.getTime() - dateA.getTime();
      }
    });

    setFilteredAppointments(filtered);
  }, [appointments, searchTerm, sortAsc, sortField, filterStatus]);

  const handleViewDetails = (appointment: Appointment) => {
    alert(
      `Patient Details:\n\nName: ${appointment.patientName}\nAge: ${appointment.patientAge}\nGender: ${appointment.patientGender}\nBlood Group: ${appointment.patientBloodGroup}\nEmail: ${appointment.patientEmail}\nReason: ${appointment.reasonForVisit}\nDate: ${appointment.date}\nTime: ${appointment.time}`
    );
  };

  const handleEditAppointment = (appointment: Appointment) => {
    alert(
      `Edit Appointment:\n\nPatient: ${appointment.patientName}\nAppointment ID: ${appointment.appointmentId}\nCurrent Status: ${appointment.status}`
    );
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      booked: {
        bg: "bg-emerald-50",
        text: "text-emerald-700",
        border: "border-emerald-200",
        dot: "bg-emerald-500",
      },
      completed: {
        bg: "bg-blue-50",
        text: "text-blue-700",
        border: "border-blue-200",
        dot: "bg-blue-500",
      },
      cancelled: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        dot: "bg-red-500",
      },
      pending: {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        dot: "bg-amber-500",
      },
    };
    return (
      configs[status.toLowerCase() as keyof typeof configs] || configs.booked
    );
  };

  const getGenderAvatar = (gender: string, name: string) => {
    const firstLetter = name.charAt(0).toUpperCase();
    const gradients = {
      male: "bg-gradient-to-br from-blue-500 to-blue-600",
      female: "bg-gradient-to-br from-pink-500 to-pink-600",
      other: "bg-gradient-to-br from-purple-500 to-purple-600",
    };

    const gradient =
      gradients[gender?.toLowerCase() as keyof typeof gradients] ||
      gradients.other;

    return (
      <div
        className={`w-12 h-12 rounded-full ${gradient} flex items-center justify-center text-white font-bold shadow-md`}
      >
        {firstLetter}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="flex flex-col items-center justify-center">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mt-6">
                Loading Appointments
              </h3>
              <p className="text-gray-500 mt-2">
                Please wait while we fetch your data...
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-12">
            <div className="flex flex-col items-center justify-center">
              <div className="bg-red-100 rounded-full p-4 mb-6">
                <FaExclamationTriangle className="text-red-500 text-3xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Unable to Load Appointments
              </h3>
              <p className="text-gray-600 text-center mb-6 max-w-md">{error}</p>
              <button
                onClick={fetchAppointments}
                className="flex items-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >

                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Doctor Info Header */}
        {doctorInfo && (
          <div className="bg-white rounded-2xl shadow-xl p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl text-white shadow-lg">
                  <FaUserMd className="text-2xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    {doctorInfo.name}
                  </h1>
                  <p className="text-lg text-gray-600">
                    {doctorInfo.specialization}
                  </p>
                  <p className="text-sm text-gray-500">{doctorInfo.email}</p>
                </div>
              </div>
              <div className="text-right">
                <button
                  onClick={fetchAppointments}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl"
                >

                  Refresh
                </button>
                <p className="text-xs text-gray-500 mt-2">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="text-white">
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  <FaCalendarAlt className="text-2xl" />
                  Appointment Management
                </h2>
                <p className="text-blue-100 mt-2 text-lg">
                  {appointments.length} total appointments • Advanced filtering
                  and management
                </p>
              </div>
            </div>
          </div>

          {/* Controls Section */}
          <div className="p-6 bg-gray-50 border-b">
            <div className="flex flex-col lg:flex-row lg:items-center gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <input
                  type="text"
                  placeholder="Search patients, reason, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
                <FaSearch className="absolute left-4 top-4 text-gray-400" />
              </div>

              <div className="flex items-center gap-3">
                {/* Status Filter */}
                <div className="relative">
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="appearance-none bg-white px-4 py-3 pr-10 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[140px]"
                  >
                    <option value="all">All Status</option>
                    <option value="booked">Booked</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="pending">Pending</option>
                  </select>
                  <FaFilter className="absolute right-3 top-4 text-gray-400 pointer-events-none" />
                </div>

                {/* Sort Controls */}
                <div className="flex items-center gap-2">
                  <select
                    value={sortField}
                    onChange={(e) =>
                      setSortField(e.target.value as "name" | "date")
                    }
                    className="appearance-none bg-white px-3 py-3 pr-8 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="name">Sort by Name</option>
                    <option value="date">Sort by Date</option>
                  </select>
                  <button
                    onClick={() => setSortAsc(!sortAsc)}
                    className="p-3 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                    title={`Sort ${sortAsc ? "Descending" : "Ascending"}`}
                  >
                    <FaSort
                      className={`transform transition-transform ${!sortAsc ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Table Section */}
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    Patient
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    Schedule
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    Reason
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAppointments.length > 0 ? (
                  filteredAppointments.map((appointment) => {
                    const statusConfig = getStatusConfig(appointment.status);
                    return (
                      <tr
                        key={appointment.appointmentId}
                        className="hover:bg-gray-50 transition-colors duration-150"
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            {getGenderAvatar(
                              appointment.patientGender,
                              appointment.patientName
                            )}
                            <div>
                              <div className="font-semibold text-gray-900 text-base">
                                {appointment.patientName}
                              </div>
                              <div className="text-gray-500 text-sm">
                                {appointment.patientAge} years •{" "}
                                {appointment.patientGender} •{" "}
                                {appointment.patientBloodGroup}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <FaCalendarAlt className="text-gray-400" />
                            <div>
                              <div className="font-medium text-gray-900">
                                {appointment.date}
                              </div>
                              <div className="text-gray-500 text-sm flex items-center gap-1">
                                <FaClock className="text-xs" />
                                {appointment.time}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-gray-900 font-medium">
                            {appointment.reasonForVisit}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full ${statusConfig.dot}`}
                            ></div>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}
                            >
                              {appointment.status.charAt(0).toUpperCase() +
                                appointment.status.slice(1)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            {appointment.patientEmail}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => handleViewDetails(appointment)}
                              className="flex items-center gap-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <FaEye className="text-xs" />
                              View
                            </button>
                            <button
                              onClick={() => handleEditAppointment(appointment)}
                              className="flex items-center gap-1 px-3 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                            >
                              <FaEdit className="text-xs" />
                              Edit
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={6} className="px-6 py-16">
                      <div className="text-center">
                        <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
                          <FaCalendarAlt className="text-gray-400 text-3xl" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          {searchTerm || filterStatus !== "all"
                            ? "No matching appointments"
                            : "No appointments scheduled"}
                        </h3>
                        <p className="text-gray-500">
                          {searchTerm || filterStatus !== "all"
                            ? "Try adjusting your search or filter criteria"
                            : "Your upcoming appointments will appear here"}
                        </p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          {filteredAppointments.length > 0 && (
            <div className="px-6 py-4 bg-gray-50 border-t">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600 font-medium">
                  Showing{" "}
                  <span className="text-blue-600">
                    {filteredAppointments.length}
                  </span>{" "}
                  of{" "}
                  <span className="text-blue-600">{appointments.length}</span>{" "}
                  appointments
                </p>
                <p className="text-xs text-gray-500">
                  Data refreshed at {lastUpdated.toLocaleTimeString()}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Appointments;
