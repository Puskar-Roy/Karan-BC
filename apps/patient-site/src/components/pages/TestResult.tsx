"use client"

import { useState } from "react"
import { Search, Calendar, Download, FileText, ChevronDown, AlertTriangle, CheckCircle } from "lucide-react"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Input } from "../ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible"

export default function TestResult() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("")
  const [selectedTest, setSelectedTest] = useState<TestResult | null>(null)

  interface TestParameter {
    name: string
    value: string
    unit: string
    referenceRange: string
    status: "normal" | "abnormal" | "critical"
  }

  interface TestResult {
    id: string
    name: string
    category: "blood" | "imaging" | "urine" | "other"
    date: string
    orderedBy: string
    status: "completed" | "pending" | "cancelled"
    parameters?: TestParameter[]
    summary?: string
    notes?: string
    attachmentUrl?: string
  }

  const testResults: TestResult[] = [
    {
      id: "TR-001",
      name: "Complete Blood Count (CBC)",
      category: "blood",
      date: "2023-11-15",
      orderedBy: "Dr. John Smith",
      status: "completed",
      parameters: [
        {
          name: "White Blood Cell Count (WBC)",
          value: "7.5",
          unit: "x10^9/L",
          referenceRange: "4.5-11.0",
          status: "normal",
        },
        {
          name: "Red Blood Cell Count (RBC)",
          value: "5.2",
          unit: "x10^12/L",
          referenceRange: "4.5-5.9",
          status: "normal",
        },
        {
          name: "Hemoglobin (Hgb)",
          value: "14.2",
          unit: "g/dL",
          referenceRange: "13.5-17.5",
          status: "normal",
        },
        {
          name: "Hematocrit (Hct)",
          value: "42",
          unit: "%",
          referenceRange: "41-50",
          status: "normal",
        },
        {
          name: "Platelet Count",
          value: "350",
          unit: "x10^9/L",
          referenceRange: "150-450",
          status: "normal",
        },
      ],
      summary: "All parameters within normal range. No significant abnormalities detected.",
      notes: "Patient fasted for 12 hours before the test as instructed.",
    },
    {
      id: "TR-002",
      name: "Lipid Panel",
      category: "blood",
      date: "2023-10-22",
      orderedBy: "Dr. John Smith",
      status: "completed",
      parameters: [
        {
          name: "Total Cholesterol",
          value: "210",
          unit: "mg/dL",
          referenceRange: "<200",
          status: "abnormal",
        },
        {
          name: "LDL Cholesterol",
          value: "130",
          unit: "mg/dL",
          referenceRange: "<100",
          status: "abnormal",
        },
        {
          name: "HDL Cholesterol",
          value: "45",
          unit: "mg/dL",
          referenceRange: ">40",
          status: "normal",
        },
        {
          name: "Triglycerides",
          value: "150",
          unit: "mg/dL",
          referenceRange: "<150",
          status: "normal",
        },
      ],
      summary: "Elevated total cholesterol and LDL levels. Consider lifestyle modifications and possible medication.",
      notes: "Patient should follow up with primary care physician to discuss results.",
    },
    {
      id: "TR-003",
      name: "Chest X-Ray",
      category: "imaging",
      date: "2023-09-05",
      orderedBy: "Dr. Emily Johnson",
      status: "completed",
      summary:
        "No acute cardiopulmonary disease. Heart size and pulmonary vascularity appear normal. No pleural effusion or pneumothorax.",
      notes: "Patient reported mild chest pain which has since resolved.",
      attachmentUrl: "#",
    },
    {
      id: "TR-004",
      name: "Urinalysis",
      category: "urine",
      date: "2023-08-18",
      orderedBy: "Dr. Michael Davis",
      status: "completed",
      parameters: [
        {
          name: "Color",
          value: "Yellow",
          unit: "",
          referenceRange: "Yellow",
          status: "normal",
        },
        {
          name: "Clarity",
          value: "Clear",
          unit: "",
          referenceRange: "Clear",
          status: "normal",
        },
        {
          name: "pH",
          value: "6.0",
          unit: "",
          referenceRange: "4.5-8.0",
          status: "normal",
        },
        {
          name: "Protein",
          value: "Negative",
          unit: "",
          referenceRange: "Negative",
          status: "normal",
        },
        {
          name: "Glucose",
          value: "Negative",
          unit: "",
          referenceRange: "Negative",
          status: "normal",
        },
        {
          name: "Ketones",
          value: "Negative",
          unit: "",
          referenceRange: "Negative",
          status: "normal",
        },
        {
          name: "Blood",
          value: "Trace",
          unit: "",
          referenceRange: "Negative",
          status: "abnormal",
        },
      ],
      summary: "Trace blood detected in urine. Otherwise normal results.",
      notes: "Recommend follow-up testing if symptoms persist.",
    },
    {
      id: "TR-005",
      name: "MRI - Knee",
      category: "imaging",
      date: "2023-07-30",
      orderedBy: "Dr. Robert Brown",
      status: "completed",
      summary:
        "Mild degenerative changes in the medial compartment. Small joint effusion. No evidence of meniscal tear or ligament injury.",
      notes: "Patient reported knee pain after running. Recommend physical therapy and NSAIDs as needed.",
      attachmentUrl: "#",
    },
    {
      id: "TR-006",
      name: "Thyroid Function Test",
      category: "blood",
      date: "2023-11-20",
      orderedBy: "Dr. Sarah Wilson",
      status: "pending",
      notes: "Results expected within 2-3 business days.",
    },
  ]

  const filteredTestResults = testResults.filter((test) => {
    // Filter by search query
    const matchesSearch =
      test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      test.orderedBy.toLowerCase().includes(searchQuery.toLowerCase())

    // Filter by category
    const matchesCategory = categoryFilter === "all" || test.category === categoryFilter

    // Filter by date
    const matchesDate = !dateFilter || test.date === dateFilter

    return matchesSearch && matchesCategory && matchesDate
  })

  const formatDate = (dateString: string) => {
    const options: Intl.DateTimeFormatOptions = { year: "numeric", month: "long", day: "numeric" }
    return new Date(dateString).toLocaleDateString(undefined, options)
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 hover:bg-green-100"
      case "pending":
        return "bg-amber-100 text-amber-800 hover:bg-amber-100"
      case "cancelled":
        return "bg-red-100 text-red-800 hover:bg-red-100"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100"
    }
  }

  const getParameterStatusColor = (status: string) => {
    switch (status) {
      case "normal":
        return "text-green-600"
      case "abnormal":
        return "text-amber-600"
      case "critical":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getParameterStatusIcon = (status: string) => {
    switch (status) {
      case "normal":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "abnormal":
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-amber-600" />
      default:
        return null
    }
  }

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "blood":
        return "Blood Test"
      case "imaging":
        return "Imaging"
      case "urine":
        return "Urine Test"
      case "other":
        return "Other"
      default:
        return category
    }
  }

  const handleDownloadResult = (id: string) => {
    // In a real app, this would generate and download a PDF
    alert(`Downloading test result ${id}`)
  }

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-2xl font-bold mb-6">Test Results</h1>

       <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search test results"
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="w-full sm:w-40">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="blood">Blood Tests</SelectItem>
                    <SelectItem value="imaging">Imaging</SelectItem>
                    <SelectItem value="urine">Urine Tests</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-full sm:w-40 relative">
                <Input
                  type="date"
                  className="pl-10"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                />
                <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {filteredTestResults.length === 0 ? (
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-gray-500">No test results found matching your filters.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredTestResults.map((test) => (
            <Card key={test.id} className="overflow-hidden">
              <div className="p-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{test.name}</h3>
                      <Badge variant="outline">{getCategoryLabel(test.category)}</Badge>
                      <Badge className={getStatusBadgeColor(test.status)}>
                        {test.status.charAt(0).toUpperCase() + test.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">
                      {test.id} • Ordered by {test.orderedBy} on {formatDate(test.date)}
                    </p>
                  </div>

                  <div className="flex gap-2 mt-2 md:mt-0">
                    {test.status === "completed" && (
                      <Button variant="outline" size="sm" className="h-8" onClick={() => handleDownloadResult(test.id)}>
                        <Download className="mr-1 h-3.5 w-3.5" />
                        Download
                      </Button>
                    )}

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          variant="default"
                          size="sm"
                          className="h-8"
                          onClick={() => setSelectedTest(test)}
                          disabled={test.status !== "completed"}
                        >
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl">
                        <DialogHeader>
                          <DialogTitle>Test Result Details</DialogTitle>
                        </DialogHeader>
                        {selectedTest && selectedTest.status === "completed" && (
                          <div className="space-y-4">
                            <div>
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-lg">{selectedTest.name}</h3>
                                <Badge className={getStatusBadgeColor(selectedTest.status)}>
                                  {selectedTest.status.charAt(0).toUpperCase() + selectedTest.status.slice(1)}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-500">
                                {selectedTest.id} • Ordered by {selectedTest.orderedBy} on{" "}
                                {formatDate(selectedTest.date)}
                              </p>
                            </div>

                            {selectedTest.parameters && (
                              <div>
                                <h4 className="font-medium mb-2">Test Parameters</h4>
                                <div className="overflow-x-auto">
                                  <table className="w-full border-collapse">
                                    <thead>
                                      <tr className="bg-gray-50">
                                        <th className="border px-4 py-2 text-left">Parameter</th>
                                        <th className="border px-4 py-2 text-left">Result</th>
                                        <th className="border px-4 py-2 text-left">Unit</th>
                                        <th className="border px-4 py-2 text-left">Reference Range</th>
                                        <th className="border px-4 py-2 text-left">Status</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {selectedTest.parameters.map((param, index) => (
                                        <tr key={index} className="border-b">
                                          <td className="border px-4 py-2">{param.name}</td>
                                          <td className="border px-4 py-2 font-medium">{param.value}</td>
                                          <td className="border px-4 py-2">{param.unit}</td>
                                          <td className="border px-4 py-2">{param.referenceRange}</td>
                                          <td
                                            className={`border px-4 py-2 ${getParameterStatusColor(param.status)} flex items-center`}
                                          >
                                            {getParameterStatusIcon(param.status)}
                                            <span className="ml-1">
                                              {param.status.charAt(0).toUpperCase() + param.status.slice(1)}
                                            </span>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              </div>
                            )}

                            {selectedTest.summary && (
                              <div>
                                <h4 className="font-medium mb-1">Summary</h4>
                                <p className="text-sm">{selectedTest.summary}</p>
                              </div>
                            )}

                            {selectedTest.notes && (
                              <div>
                                <h4 className="font-medium mb-1">Notes</h4>
                                <p className="text-sm">{selectedTest.notes}</p>
                              </div>
                            )}

                            {selectedTest.attachmentUrl && (
                              <div>
                                <h4 className="font-medium mb-1">Attachments</h4>
                                <Button variant="outline" size="sm" className="h-8" asChild>
                                  <a href={selectedTest.attachmentUrl} target="_blank" rel="noopener noreferrer">
                                    <FileText className="mr-1 h-3.5 w-3.5" />
                                    View Image
                                  </a>
                                </Button>
                              </div>
                            )}

                            <div className="flex justify-end">
                              <Button variant="outline" size="sm" onClick={() => handleDownloadResult(selectedTest.id)}>
                                <Download className="mr-1 h-3.5 w-3.5" />
                                Download Report
                              </Button>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {test.status === "completed" && (
                  <Collapsible className="border rounded-md p-2">
                    <CollapsibleTrigger className="flex items-center justify-between w-full p-2 text-left">
                      <span className="font-medium">Summary</span>
                      <ChevronDown className="h-4 w-4" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="p-2 pt-0">
                      {test.summary ? (
                        <p className="text-sm">{test.summary}</p>
                      ) : (
                        <p className="text-sm text-gray-500">No summary available.</p>
                      )}

                      {test.parameters && test.parameters.some((p) => p.status !== "normal") && (
                        <div className="mt-2">
                          <p className="text-sm font-medium">Abnormal Results:</p>
                          <ul className="text-sm list-disc list-inside">
                            {test.parameters
                              .filter((p) => p.status !== "normal")
                              .map((p, i) => (
                                <li key={i} className={getParameterStatusColor(p.status)}>
                                  {p.name}: {p.value} {p.unit} (Reference: {p.referenceRange})
                                </li>
                              ))}
                          </ul>
                        </div>
                      )}
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {test.status === "pending" && (
                  <div className="border rounded-md p-4 bg-amber-50">
                    <p className="text-sm text-amber-800">
                      <AlertTriangle className="h-4 w-4 inline-block mr-1" />
                      This test is still being processed. Results will be available soon.
                    </p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      )} 
    </div>
  )
} 
