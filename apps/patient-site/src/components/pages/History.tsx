"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Calendar,
  Search,
  Download,
  Eye,
  X,
  Clock,
  User,
  MapPin,
  Video,
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { useAuthContext } from "../hooks/useAuthContext";

interface Appointment {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  type: "in-person" | "video";
  status: "booked" | "completed" | "cancelled" | "no-show";
  reason: string;
  notes: string;
  prescription?: string;
  followUp?: string;
}

interface ApiAppointmentResponse {
  _id: string;
  doctorName?: string;
  specialization?: string;
  rawDate: string;
  rawTime: string;
  type: string;
  status?: string;
  reasonForVisit?: string;
  notes?: string;
  prescription?: string;
  followUp?: string;
}

interface ApiResponse {
  success: boolean;
  data: ApiAppointmentResponse[];
  message?: string;
}

export default function History() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedAppointment, setSelectedAppointment] =
    useState<Appointment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { state } = useAuthContext();

  const fetchAppointments = useCallback(async () => {
    if (!state.user?.data.token) {
      setError("Authentication token not found");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(
        "http://localhost:5050/api/appointment/patient/all",
        {
          headers: {
            Authorization: `Bearer ${state.user.data.token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data: ApiResponse = await res.json();

      if (data.success) {
        const mappedData: Appointment[] = data.data.map(
          (item: ApiAppointmentResponse) => ({
            id: item._id,
            doctor: item.doctorName || "Unknown",
            specialty: item.specialization || "Unknown",
            date: item.rawDate,
            time: item.rawTime,
            type: item.type.toLowerCase().includes("video")
              ? "video"
              : "in-person",
            status: (item.status as Appointment["status"]) || "booked",
            reason: item.reasonForVisit || "",
            notes: item.notes || "",
            prescription: item.prescription,
            followUp: item.followUp,
          })
        );
        setAppointments(mappedData);
      } else {
        throw new Error(data.message || "Failed to fetch appointments");
      }
    } catch (error) {
      console.error("Error fetching appointments:", error);
      setError(
        error instanceof Error ? error.message : "An unknown error occurred"
      );
    } finally {
      setLoading(false);
    }
  }, [state.user?.data.token]);

  useEffect(() => {
    fetchAppointments();
  }, [fetchAppointments]);

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      appointment.id.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || appointment.status === statusFilter;
    const matchesType = typeFilter === "all" || appointment.type === typeFilter;
    const matchesDate = !dateFilter || appointment.date === dateFilter;

    return matchesSearch && matchesStatus && matchesType && matchesDate;
  });

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 hover:bg-green-100 border-green-200";
      case "cancelled":
        return "bg-red-100 text-red-800 hover:bg-red-100 border-red-200";
      case "no-show":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100 border-amber-200";
      default:
        return "bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200";
    }
  };

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const handleViewDetails = (appointment: Appointment) =>
    setSelectedAppointment(appointment);

  const handleDownloadSummary = (id: string) => {
    alert(`Downloading summary for appointment ${id}`);
  };

  const handleClearFilters = () => {
    setStatusFilter("all");
    setTypeFilter("all");
    setDateFilter("");
    setSearchQuery("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <h3 className="text-lg font-semibold text-gray-800">
                Loading Appointments
              </h3>
              <p className="text-gray-600 mt-1">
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
      <div className="min-h-screen bg-gray-50 p-4 md:p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-20">
            <div className="bg-red-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <X className="text-red-600 text-xl" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Error Loading Appointments
            </h3>
            <p className="text-gray-600 mb-6">{error}</p>
            <Button
              onClick={fetchAppointments}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Try Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            📅 Appointment History
          </h1>
          <p className="text-gray-600">
            View and manage your medical appointments
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-6 shadow-sm">
          <CardHeader className="pb-4">
            <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <Search className="h-4 w-4" />
              Search & Filter
            </h3>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <Input
                  placeholder="Search by doctor, specialty, or ID"
                  className="pl-10 border-gray-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="border-gray-300">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="no-show">No Show</SelectItem>
                    <SelectItem value="booked">Booked</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="border-gray-300">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="in-person">In-person</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                  </SelectContent>
                </Select>

                <div className="w-full sm:w-40 relative">
                  <Input
                    type="date"
                    className="pl-10 border-gray-300"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                  />
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                </div>

                {(statusFilter !== "all" ||
                  typeFilter !== "all" ||
                  dateFilter ||
                  searchQuery) && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleClearFilters}
                    className="hover:bg-red-50 hover:text-red-600"
                    title="Clear all filters"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        {filteredAppointments.length > 0 && (
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Showing{" "}
              <span className="font-semibold text-blue-600">
                {filteredAppointments.length}
              </span>{" "}
              of <span className="font-semibold">{appointments.length}</span>{" "}
              appointments
            </p>
          </div>
        )}

        {/* Appointments List */}
        {filteredAppointments.length === 0 ? (
          <Card className="shadow-sm">
            <CardContent className="p-12 text-center">
              <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Calendar className="text-gray-400 text-2xl" />
              </div>
              {appointments.length === 0 ? (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    No Appointments Yet
                  </h3>
                  <p className="text-gray-600">
                    You haven't scheduled any appointments yet.
                  </p>
                </div>
              ) : (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    No Matching Results
                  </h3>
                  <p className="text-gray-600">
                    Try adjusting your search criteria.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredAppointments.map((appointment) => (
              <Card
                key={appointment.id}
                className="shadow-sm hover:shadow-md transition-shadow duration-200 border-l-4 border-blue-500"
              >
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4">
                    <div className="flex items-center gap-3 mb-3 lg:mb-0">
                      <div className="bg-blue-100 p-2 rounded-lg">
                        <User className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">
                          {appointment.doctor}
                        </h3>
                        <Badge variant="outline" className="mt-1">
                          {appointment.specialty}
                        </Badge>
                      </div>
                    </div>
                    <Badge
                      className={`${getStatusBadgeColor(appointment.status)} font-semibold border`}
                    >
                      {appointment.status.charAt(0).toUpperCase() +
                        appointment.status.slice(1)}
                    </Badge>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Calendar className="h-4 w-4 text-blue-600" />
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">
                          Date
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {formatDate(appointment.date)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Clock className="h-4 w-4 text-green-600" />
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">
                          Time
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {appointment.time}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      {appointment.type === "video" ? (
                        <Video className="h-4 w-4 text-purple-600" />
                      ) : (
                        <MapPin className="h-4 w-4 text-orange-600" />
                      )}
                      <div>
                        <p className="text-xs font-medium text-gray-500 uppercase">
                          Type
                        </p>
                        <p className="text-sm font-semibold text-gray-900 capitalize">
                          {appointment.type.replace("-", " ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Reason */}
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                    <p className="text-xs font-medium text-blue-800 uppercase mb-1">
                      Reason for Visit
                    </p>
                    <p className="text-gray-900 font-medium">
                      {appointment.reason}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="default"
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => handleViewDetails(appointment)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-lg">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <div className="bg-blue-100 p-2 rounded-lg">
                              <User className="h-4 w-4 text-blue-600" />
                            </div>
                            Appointment Details
                          </DialogTitle>
                        </DialogHeader>
                        {selectedAppointment && (
                          <div className="space-y-4">
                            {/* Doctor Info */}
                            <div className="bg-gray-50 p-4 rounded-lg">
                              <h3 className="text-lg font-bold text-gray-900">
                                {selectedAppointment.doctor}
                              </h3>
                              <p className="text-blue-600 font-semibold">
                                {selectedAppointment.specialty}
                              </p>
                            </div>

                            {/* Appointment Info Grid */}
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                                  Date
                                </p>
                                <p className="font-semibold">
                                  {formatDate(selectedAppointment.date)}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                                  Time
                                </p>
                                <p className="font-semibold">
                                  {selectedAppointment.time}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                                  Type
                                </p>
                                <p className="font-semibold capitalize">
                                  {selectedAppointment.type}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-gray-500 uppercase mb-1">
                                  Status
                                </p>
                                <Badge
                                  className={`${getStatusBadgeColor(selectedAppointment.status)} border`}
                                >
                                  {selectedAppointment.status}
                                </Badge>
                              </div>
                            </div>

                            {/* Reason */}
                            <div className="bg-blue-50 p-4 rounded-lg">
                              <p className="text-xs font-medium text-blue-800 uppercase mb-1">
                                Reason for Visit
                              </p>
                              <p className="text-gray-900">
                                {selectedAppointment.reason}
                              </p>
                            </div>

                            {/* Additional Info */}
                            {selectedAppointment.notes && (
                              <div className="bg-green-50 p-4 rounded-lg">
                                <p className="text-xs font-medium text-green-800 uppercase mb-1">
                                  Notes
                                </p>
                                <p className="text-gray-900">
                                  {selectedAppointment.notes}
                                </p>
                              </div>
                            )}

                            {selectedAppointment.prescription && (
                              <div className="bg-purple-50 p-4 rounded-lg">
                                <p className="text-xs font-medium text-purple-800 uppercase mb-1">
                                  Prescription
                                </p>
                                <p className="text-gray-900">
                                  {selectedAppointment.prescription}
                                </p>
                              </div>
                            )}

                            {selectedAppointment.followUp && (
                              <div className="bg-orange-50 p-4 rounded-lg">
                                <p className="text-xs font-medium text-orange-800 uppercase mb-1">
                                  Follow-up
                                </p>
                                <p className="text-gray-900">
                                  {selectedAppointment.followUp}
                                </p>
                              </div>
                            )}

                            {/* Download Button */}
                            <div className="flex justify-end pt-4">
                              <Button
                                size="sm"
                                className="bg-green-600 hover:bg-green-700"
                                onClick={() =>
                                  handleDownloadSummary(selectedAppointment.id)
                                }
                              >
                                <Download className="mr-2 h-4 w-4" />
                                Download Summary
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>

                    <Button
                      variant="outline"
                      size="sm"
                      className="border-green-200 text-green-700 hover:bg-green-50"
                      onClick={() => handleDownloadSummary(appointment.id)}
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
