"use client"

import { Edit, Trash2, MapPin, Video } from "lucide-react"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { usePatientContext } from "../../context/PatientContext"
import { useState, useEffect } from "react"
import { useToast } from "../ui/use-toast"
import api from '@/lib/axios';


interface Appointment {
  _id: string;
  doctorName: string; // Map from backend response
  date: string;
  time: string;
  status: string;
  type: string;
  specialization?: string;
  doctorId: string;
}

export default function Dashboard() {
  const { patients, setCurrentPatient } = usePatientContext()
  const [chartPeriod, setChartPeriod] = useState("monthly")
  const { toast } = useToast()
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    appointments: 0,
    prescriptions: 0, // We might need a separate API for this or just mock/count
    newAppointments: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Fetch upcoming appointments
        const aptRes = await api.get('/appointment/patient/upcoming');

        let fetchedAppointments: Appointment[] = [];
        if (aptRes.data.success) {
          // Map backend response to interface
          // Backend returns: _id, doctor { name, ... }, date, time, status, type
          fetchedAppointments = aptRes.data.data.map((apt: any) => ({
            _id: apt._id,
            doctorName: apt.doctor ? `Dr. ${apt.doctor.name}` : 'Unknown Doctor',
            date: new Date(apt.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            time: apt.time,
            status: apt.status.charAt(0).toUpperCase() + apt.status.slice(1),
            type: apt.type,
            specialization: apt.doctor?.specialization || 'General',
            doctorId: apt.doctor?._id
          }));

          setAppointments(fetchedAppointments);
        }

        // Fetch prescriptions count if possible, otherwise placeholder
        // Currently no direct "count" endpoint in the list, so we will use a placeholder or calculate if we had data
        // For 'newAppointments', we can count 'booked' or 'pending' status
        const newCount = fetchedAppointments.filter(a => ['Booked', 'Pending', 'Scheduled'].includes(a.status)).length;

        setStats({
          appointments: fetchedAppointments.length, // Appointments this month (simplified to total upcoming for now)
          prescriptions: 0, // Placeholder until we have prescription API hooked up here
          newAppointments: newCount
        });

      } catch (error) {
        console.error("Error fetching dashboard data:", error);
        toast({
          title: "Error",
          description: "Failed to load dashboard data.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const handlePatientClick = (patientName: string) => {
    const patient = patients.find((p) => p.name === patientName)
    if (patient) {
      setCurrentPatient(patient)
      toast({
        title: "Patient Selected",
        description: `${patientName}'s information loaded`,
      })
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Confirmed":
      case "Booked":
      case "Scheduled":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      case "Incoming":
      case "Pending":
        return "bg-orange-100 text-orange-800 hover:bg-orange-100"
      case "Cancelled":
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
      case "Completed":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold">Dashboard</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-2 rounded-full">
                <div className="bg-blue-500 p-2 rounded-full text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Total Appointment this Month</p>
              <h2 className="text-3xl font-bold">{stats.appointments}</h2>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-2 rounded-full">
                <div className="bg-orange-500 p-2 rounded-full text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 7V5c0-1.1.9-2 2-2h2" />
                    <path d="M17 3h2c1.1 0 2 .9 2 2v2" />
                    <path d="M21 17v2c0 1.1-.9 2-2 2h-2" />
                    <path d="M7 21H5c-1.1 0-2-.9-2-2v-2" />
                    <rect x="7" y="7" width="10" height="10" rx="1" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">Total Prescriptions</p>
              <h2 className="text-3xl font-bold">{stats.prescriptions}</h2>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-2 rounded-full">
                <div className="bg-green-500 p-2 rounded-full text-white">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">+2%</Badge>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-gray-500">New Appointment</p>
              <h2 className="text-3xl font-bold">{stats.newAppointments}</h2>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
          <h2 className="text-xl font-semibold">Health stats</h2>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by</span>
            <Select value={chartPeriod} onValueChange={setChartPeriod}>
              <SelectTrigger className="w-32 h-8">
                <SelectValue placeholder="Monthly" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <Card>
          <CardContent className="p-6">
            <HealthStatsChart period={chartPeriod} />
          </CardContent>
        </Card>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
          <Button variant="ghost" size="sm">
            <span className="text-gray-400">See all</span>
          </Button>
        </div>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-4 font-medium text-gray-500">Doctor</th>
                    <th className="text-left p-4 font-medium text-gray-500">Date/Time</th>
                    <th className="text-left p-4 font-medium text-gray-500">Specialist</th>
                    <th className="text-left p-4 font-medium text-gray-500">Type</th>
                    <th className="text-left p-4 font-medium text-gray-500">Status</th>
                    <th className="text-left p-4 font-medium text-gray-500"></th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500">
                        {loading ? "Loading appointments..." : "No upcoming appointments."}
                      </td>
                    </tr>
                  ) : (
                    appointments.map((appointment) => (
                      <tr key={appointment._id} className="border-b">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
                              {appointment.doctorName.charAt(4)}
                            </div>
                            <span>{appointment.doctorName}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-500">
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-800">{appointment.date}</span>
                            <span className="text-xs">{appointment.time}</span>
                          </div>
                        </td>
                        <td className="p-4 text-gray-500">{appointment.specialization}</td>
                        <td className="p-4 text-gray-500">
                          {appointment.type === 'in-person' ? (
                            <div className="flex items-center gap-1 text-sm">
                              <MapPin size={14} className="text-orange-500" /> In-person
                            </div>
                          ) : (
                            <div className="flex items-center gap-1 text-sm">
                              <Video size={14} className="text-purple-500" /> Video
                            </div>
                          )}
                        </td>
                        <td className="p-4">
                          <Badge className={getStatusBadgeColor(appointment.status)}>{appointment.status}</Badge>
                        </td>
                        <td className="p-4 flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50" title="Cancel Appointment">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function HealthStatsChart({ period }: { period: string }) {
  return (
    <div className="w-full h-[200px] relative">
      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-gray-500">
        <span>200</span>
        <span>150</span>
        <span>100</span>
        <span>50</span>
        <span>0</span>
      </div>
      <div className="absolute left-8 right-0 top-0 bottom-0">
        <svg viewBox="0 0 1000 200" className="w-full h-full">
          <path
            d="M0,100 C50,70 100,50 150,80 C200,110 250,130 300,110 C350,90 400,80 450,90 C500,100 550,120 600,100 C650,80 700,60 750,80 C800,100 850,130 900,110 C950,90 1000,70 1050,90"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
          />
        </svg>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
          <span>Oct</span>
          <span>Nov</span>
          <span>Dec</span>
        </div>
      </div>
    </div>
  )
}
