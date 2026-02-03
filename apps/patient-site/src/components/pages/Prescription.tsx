
import { useEffect, useState } from "react"
import { Search } from "lucide-react"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Input } from "../ui/input"
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs"
import { Dialog, DialogContent, DialogTrigger } from "../ui/dialog"
import api from "@/lib/axios";
import PrescriptionView from "./PrescriptionView";

export default function Prescription() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all") // Default to all
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null)
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);

  // Interfaces matching API response (flatted structure based on UI needs)
  interface Prescription {
    id: string
    _id: string
    date: string
    doctor: string
    specialty: string
    status: "active" | "expired" | "completed"
    medications: string[] // Backend returns string array strings, need parsing or UI adjustment
    notes?: string
    expiryDate?: string // Not in backend schema yet
  }

  // Fetch from API
  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const res = await api.get("/prescriptions/my-prescriptions");
      if (res.data.success) {
        const mappedPrescriptions = res.data.data.map((p: any) => ({
          id: p._id.substring(0, 8).toUpperCase(), // Display ID
          _id: p._id,
          date: p.date,
          doctor: `Dr. ${p.doctor?.user?.name || "Unknown"}`,
          specialty: p.doctor?.specialization || "General",
          status: "active", // Default status as backend might not have it or needs logic
          medications: p.medications,
          notes: p.notes,
          expiryDate: null // Backend doesn't support yet
        }));
        setPrescriptions(mappedPrescriptions);
      }
    } catch (error) {
      console.error("Error fetching prescriptions", error);
    } finally {
      setLoading(false);
    }
  }

  const filteredPrescriptions = prescriptions.filter((prescription) => {
    // Filter by search query
    const matchesSearch =
      prescription.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prescription.id.toLowerCase().includes(searchQuery.toLowerCase())
    // prescription.medications.some((med) => med.toLowerCase().includes(searchQuery.toLowerCase()))

    // Filter by tab
    const matchesTab =
      (activeTab === "active" && prescription.status === "active") ||
      (activeTab === "expired" && prescription.status === "expired") ||
      (activeTab === "completed" && prescription.status === "completed") ||
      activeTab === "all"

    return matchesSearch && matchesTab
  })

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "expired":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      case "completed":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">My Prescriptions</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <Input
            placeholder="Search prescriptions by doctor or ID"
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="expired">Expired</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
      </Tabs>

      {loading ? <p>Loading...</p> : filteredPrescriptions.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-gray-500">No prescriptions found.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredPrescriptions.map((prescription) => (
            <Card key={prescription._id} className="overflow-hidden">
              <div className="p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{prescription.id}</h3>
                      <Badge className={getStatusBadgeColor(prescription.status)}>
                        {prescription.status.charAt(0).toUpperCase() + prescription.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">
                      Prescribed by {prescription.doctor} ({prescription.specialty}) on {formatDate(prescription.date)}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-2 md:mt-0">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="default"
                          size="sm"
                          className="h-8"
                          onClick={() => setSelectedPrescription(prescription)}
                        >
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-50 border-0 p-0">
                        {selectedPrescription && <PrescriptionView data={selectedPrescription} />}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
