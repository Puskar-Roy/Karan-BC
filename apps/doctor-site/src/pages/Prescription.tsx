// import React, { useState, useRef, useEffect } from "react";
// import Editor from "react-simple-code-editor";
// import Prism from "prismjs";
// import "prismjs/components/prism-clike";
// import "prismjs/components/prism-javascript";
// import "prismjs/themes/prism.css";
// import { useLocation } from "react-router-dom";

// const Prescription: React.FC = () => {
//   const location = useLocation();
//   const searchParams = new URLSearchParams(location.search);
//   const decodedName = decodeURIComponent(searchParams.get("name") || "");
//   const decodedSex = decodeURIComponent(searchParams.get("sex") || "");
//   const decodedAge = decodeURIComponent(searchParams.get("age") || "");
//   const symptomsParam = searchParams.get("symptoms") || "[]";
//   const bp = decodeURIComponent(searchParams.get("bp") || "");
//   const weight = decodeURIComponent(searchParams.get("weight") || "");

//   let decodedSymptoms: string[] = [];
//   try {
//     decodedSymptoms = JSON.parse(decodeURIComponent(symptomsParam));
//   } catch (err) {
//     decodedSymptoms = [];
//   }

//   const [prescription, setPrescription] = useState<string>(
//     `// Enter prescription here\n\nPatient should take:\n- Paracetamol 500mg twice a day\n- Rest for 3 days\n- Drink plenty of fluids`
//   );

//   const editorRef = useRef<HTMLDivElement>(null);
//   const [editorHeight, setEditorHeight] = useState<number>(0);

//   useEffect(() => {
//     if (editorRef.current) {
//       setEditorHeight(editorRef.current.clientHeight);
//     }
//   }, [prescription]);

//   const handleGeneratePrescription = () => {
//     const element = document.createElement("a");
//     const file = new Blob([prescription], { type: "text/plain" });
//     element.href = URL.createObjectURL(file);
//     element.download = "prescription.txt";
//     document.body.appendChild(element);
//     element.click();
//     document.body.removeChild(element);
//   };

//   const today = new Date();
//   const formattedDate = `${today.getDate().toString().padStart(2, "0")}/${(
//     today.getMonth() + 1
//   )
//     .toString()
//     .padStart(2, "0")}/${today.getFullYear()}`;

//   return (
//     <div className="max-w-4xl mx-auto bg-white shadow-lg border border-gray-300 rounded-xl overflow-hidden">
//       {/* Header */}
//       <div className="bg-blue-800 text-white p-4">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-5xl font-bold">Dr. Arup Biswas</h1>
//             <p className="text-sm">
//               MBBS, MD (General Medicine), Gold Medalist (Kolkata Medical College), FCPS
//             </p>
//           </div>
//         </div>
//         <div className="mt-2">
//           <p className="text-sm">IPGMER SSKM Hospital</p>
//           <p className="text-sm">244, A.J.C. Bose Road, Kolkata 700020</p>
//           <p className="text-sm">EPABX No. 22041 100</p>
//         </div>
//       </div>

//       {/* Patient Information */}
//         <div className="p-4 bg-gray-100 border-b border-gray-300">
//           <div className="flex justify-between gap-4 flex-wrap">
//             {/* Left side */}
//             <div className="flex flex-col gap-1">
//               <p className="text-sm text-gray-800">
//                 <strong>Patient Name:</strong> {decodedName}
//               </p>
//               <p className="text-sm text-gray-800">
//                 <strong>Sex:</strong> {decodedSex}
//               </p>
//               <p className="text-sm text-gray-800">
//                 <strong>Age:</strong> {decodedAge}
//               </p>
//               <p className="text-sm text-gray-800">
//                 <strong>Date:</strong> {formattedDate}
//               </p>
//             </div>

//             {/* Right side */}
//             <div className="flex flex-col gap-1 text-left">
//               <p className="text-sm text-gray-800">
//                 <strong>BP:</strong> {bp || "N/A"}
//               </p>
//               <p className="text-sm text-gray-800">
//                 <strong>Weight:</strong> {weight || "N/A"}
//               </p>
//             </div>
//           </div>
//         </div>


//       {/* Main Content */}
//       <div className="p-4">
//         <div className="flex flex-col md:flex-row gap-4">
//           {/* Prescription Section */}
//           <div className="flex-1">
//             <label className="block mb-2 text-gray-700 font-semibold text-lg">
//               Prescription:
//             </label>
//             <div
//               className="border border-gray-300 rounded-md bg-gray-50 p-2"
//               ref={editorRef}
//             >
//               <Editor
//                 value={prescription}
//                 onValueChange={setPrescription}
//                 highlight={(code) =>
//                   Prism.highlight(code, Prism.languages.javascript, "javascript")
//                 }
//                 padding={10}
//                 style={{
//                   fontFamily: '"Fira Code", "Fira Mono", monospace',
//                   fontSize: 14,
//                   minHeight: "500px",
//                   backgroundColor: "#f9f9f9",
//                 }}
//               />
//             </div>
//           </div>

//           {/* Symptoms Section */}
//           <div
//             className="flex-1"
//             style={{ height: editorHeight ? `${editorHeight}px` : "auto" }}
//           >
//             <label className="block mb-2 text-gray-700 font-semibold text-lg">
//               Symptoms:
//             </label>
//             <div className="bg-gray-50 border border-gray-300 rounded-md p-4 h-full">
//               {decodedSymptoms.length > 0 ? (
//                 <ul className="list-disc list-inside text-gray-800 space-y-1">
//                   {decodedSymptoms.map((symptom, index) => (
//                     <li key={index}>{symptom}</li>
//                   ))}
//                 </ul>
//               ) : (
//                 <p className="text-gray-500">No symptoms available.</p>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Action Buttons */}
//       <div className="p-4 bg-gray-100 border-t border-gray-300 flex justify-end gap-4">
//         <button
//           onClick={handleGeneratePrescription}
//           className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded font-semibold"
//         >
//           Upload Prescription
//         </button>
//       </div>

//       {/* Footer */}
//       <div className="bg-blue-800 text-white text-xs px-4 py-4 flex justify-center items-center">
//         <p className="font-bold">
//           Dr. Arup Biswas Clinic, 244 A.J.C. Bose Road, Kolkata 700020, Phone: 222-555-7777,
//           Email: dr.arupbiswas@example.com
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Prescription;


import React, { useState, useEffect } from "react";
import {
  FaUser,
  FaCalendarAlt,
  FaVenus,
  FaMars,
  FaWeight,
  FaHeartbeat,
  FaStethoscope,
  FaPrescriptionBottleAlt,
  FaPrint,
  FaSave,
  FaPlus,
  FaTrash,
  FaDownload,
  FaUserMd,
  FaHospital,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaBrain,
} from "react-icons/fa";
import axios from 'axios';
import { useLocation } from "react-router-dom";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../hooks/useAuthContext";

interface Medicine {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface Vitals {
  bp: string;
  weight: string;
  temperature?: string;
  pulse?: string;
}

interface Patient {
  name: string;
  gender: string;
  age: string;
  appointmentId: string;
}

const COMMON_DISEASES = [
  "Common Cold", "Influenza", "Hypertension", "Diabetes Type 2", "Migraine",
  "Asthma", "Gastroenteritis", "Dermatitis", "Bronchitis", "Covid-19"
];

const COMMON_MEDICINES = [
  "Paracetamol", "Ibuprofen", "Amoxicillin", "Metformin", "Amlodipine",
  "Omeprazole", "Atorvastatin", "Azithromycin", "Cetirizine", "Pantoprazole"
];

const Prescription: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const { state } = useAuthContext();

  // Initial params or empty
  const initialName = decodeURIComponent(searchParams.get("name") || "");
  const initialGender = decodeURIComponent(searchParams.get("sex") || "");
  const initialAge = decodeURIComponent(searchParams.get("age") || "");
  const initialApptId = searchParams.get("appointmentId") || "";

  const [patientData, setPatientData] = useState<Patient>({
    name: initialName,
    gender: initialGender,
    age: initialAge,
    appointmentId: initialApptId
  });

  const [upcomingAppointments, setUpcomingAppointments] = useState<any[]>([]);

  // Vitals state - editable if needed
  const [vitals, setVitals] = useState<Vitals>({
    bp: decodeURIComponent(searchParams.get("bp") || ""),
    weight: decodeURIComponent(searchParams.get("weight") || ""),
    temperature: searchParams.get("temp") || undefined,
    pulse: searchParams.get("pulse") || undefined
  });

  const today = new Date();
  const formattedDate = `${today.getDate().toString().padStart(2, "0")}/${(
    today.getMonth() + 1
  ).toString().padStart(2, "0")}/${today.getFullYear()}`;

  // Doctor Info
  const doctorInfo = {
    name: state.user?.data.user.name || "Dr. Unknown",
    qualification: "MBBS, MD",
    specialization: state.user?.data.user.profile.specialization || "General Medicine",
    license: "REG123",
    hospital: "Happy Care Clinic",
    address: "Kolkata",
    phone: "+91 9876543210",
    email: state.user?.data.user.email || "doc@example.com",
  };

  const [medicines, setMedicines] = useState<Medicine[]>([
    { id: '1', name: '', dosage: '', frequency: '', duration: '', instructions: '' }
  ]);
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [followUp, setFollowUp] = useState('');

  // Symptoms management
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [newSymptom, setNewSymptom] = useState("");

  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeField, setActiveField] = useState<{ type: 'diagnosis' | 'medicine', id?: string } | null>(null);

  useEffect(() => {
    // Parse initial symptoms from URL
    const symptomsParam = searchParams.get("symptoms") || "[]";
    try {
      setSymptoms(JSON.parse(decodeURIComponent(symptomsParam)));
    } catch {
      setSymptoms([]);
    }

    // Fetch appointments if no patient selected
    if (!initialApptId) {
      fetchTodayAppointments();
    }
  }, []);

  const fetchTodayAppointments = async () => {
    try {
      const res = await api.get("/appointment/doctor/upcoming");
      if (res.data.success && res.data.data.appointments) {
        setUpcomingAppointments(res.data.data.appointments);
      }
    } catch (err) {
      console.error("Failed to fetch appointments", err);
    }
  };

  const handlePatientSelect = (apptId: string) => {
    const appt = upcomingAppointments.find(a => a.appointmentId === apptId);
    if (appt) {
      setPatientData({
        name: appt.patientName,
        gender: "N/A", // Often not in list view, might need detail fetch or just N/A
        age: "N/A",
        appointmentId: appt.appointmentId
      });
      // Could also clear/reset other fields
    }
  };

  const addSymptom = () => {
    if (newSymptom.trim()) {
      setSymptoms([...symptoms, newSymptom.trim()]);
      setNewSymptom("");
    }
  };

  const addMedicine = () => {
    setMedicines([...medicines, { id: Date.now().toString(), name: '', dosage: '', frequency: '', duration: '', instructions: '' }]);
  };

  const removeMedicine = (id: string) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  const updateMedicine = (id: string, field: keyof Medicine, value: string) => {
    setMedicines(medicines.map(m => m.id === id ? { ...m, [field]: value } : m));

    // Autocomplete logic for medicine name
    if (field === 'name') {
      if (value.length > 0) {
        const matches = COMMON_MEDICINES.filter(m => m.toLowerCase().includes(value.toLowerCase()));
        setSuggestions(matches);
        setActiveField({ type: 'medicine', id });
      } else {
        setSuggestions([]);
        setActiveField(null);
      }
    }
  };

  const handleDiagnosisChange = (val: string) => {
    setDiagnosis(val);
    if (val.length > 0) {
      const matches = COMMON_DISEASES.filter(d => d.toLowerCase().includes(val.toLowerCase()));
      setSuggestions(matches);
      setActiveField({ type: 'diagnosis' });
    } else {
      setSuggestions([]);
      setActiveField(null);
    }
  };

  const selectSuggestion = (val: string) => {
    if (activeField?.type === 'diagnosis') {
      setDiagnosis(val);
    } else if (activeField?.type === 'medicine' && activeField.id) {
      updateMedicine(activeField.id, 'name', val);
    }
    setSuggestions([]);
    setActiveField(null);
  };


  const handlePredict = async () => {
    if (symptoms.length === 0) {
      alert("Please add at least one symptom for prediction.");
      return;
    }

    setLoading(true); // Re-using loading state or create a new one 'predicting'
    try {
      const response = await axios.post('http://localhost:3900/predict', {
        symptoms: symptoms
      });

      if (response.data) {
        // Auto-fill Diagnosis
        if (response.data.disease) {
          setDiagnosis(response.data.disease);
        }

        // Auto-fill Medicines
        if (response.data.medicines && Array.isArray(response.data.medicines)) {
          const newMedicines = response.data.medicines.map((medName: string) => ({
            id: Math.random().toString(36).substr(2, 9),
            name: medName,
            dosage: '',
            frequency: '',
            duration: '',
            instructions: ''
          }));

          // Append to existing medicines (filtering out empty initial one if unused)
          setMedicines(prev => {
            const filtered = prev.filter(m => m.name.trim() !== '');
            return [...filtered, ...newMedicines];
          });
        }

        alert("AI Suggestions applied successfully!");
      }
    } catch (error) {
      console.error("Prediction failed:", error);
      alert("Failed to get AI suggestions. Ensure the prediction service is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleSavePrescription = async () => {
    setLoading(true);
    try {
      if (!patientData.appointmentId) {
        alert("Please select a patient appointment first.");
        setLoading(false);
        return;
      }

      const formattedMedications = medicines.map(med =>
        `${med.name} ${med.dosage} - ${med.frequency} for ${med.duration} (${med.instructions})`
      );

      const payload = {
        appointmentId: patientData.appointmentId,
        medications: formattedMedications,
        notes: `Diagnosis: ${diagnosis}\n\nSymptoms: ${symptoms.join(", ")}\n\nNotes: ${notes}${followUp ? `\n\nFollow-up: ${followUp}` : ""}`
      };

      const response = await api.post("/prescriptions/create", payload);

      if (response.data.success) {
        alert("Prescription saved successfully!");
        navigate("/dashboard");
      } else {
        throw new Error(response.data.msg || "Failed to save");
      }
    } catch (error: any) {
      console.error("Error saving prescription:", error);
      alert(error.response?.data?.msg || "Failed to save prescription.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    const prescriptionText = `
PRESCRIPTION

Doctor: ${doctorInfo.name}
${doctorInfo.qualification} - ${doctorInfo.specialization}
License: ${doctorInfo.license}

Patient: ${patientData.name}
Age: ${patientData.age} | Gender: ${patientData.gender}
Date: ${formattedDate}

VITALS:
BP: ${vitals.bp}
Weight: ${vitals.weight}
${vitals.temperature ? `Temperature: ${vitals.temperature}` : ""}
${vitals.pulse ? `Pulse: ${vitals.pulse}` : ""}

SYMPTOMS:
${symptoms.map((s) => `- ${s}`).join("\n")}

DIAGNOSIS:
${diagnosis}

PRESCRIPTION:
${medicines
        .map(
          (med, index) =>
            `${index + 1}. ${med.name} ${med.dosage} - ${med.frequency} for ${med.duration}
     Instructions: ${med.instructions}`
        )
        .join("\n\n")}

NOTES:
${notes}

FOLLOW-UP:
${followUp}
    `;

    const element = document.createElement("a");
    const file = new Blob([prescriptionText], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = `prescription_${patientData.name.replace(/\s+/g, '_')}_${new Date().getTime()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header - Doctor Information */}
        <div className="bg-white rounded-xl shadow-lg mb-6 overflow-hidden print:shadow-none">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-white bg-opacity-20 p-3 rounded-full">
                  <FaUserMd className="text-2xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">{doctorInfo.name}</h1>
                  <p className="text-blue-100">{doctorInfo.qualification}</p>
                  <p className="text-blue-100">{doctorInfo.specialization}</p>
                  <p className="text-sm text-blue-200">
                    License: {doctorInfo.license}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 text-blue-100 mb-1">
                  <FaHospital className="text-sm" />
                  <span className="text-sm">{doctorInfo.hospital}</span>
                </div>
                <div className="flex items-center gap-2 text-blue-100 mb-1">
                  <FaMapMarkerAlt className="text-sm" />
                  <span className="text-sm">{doctorInfo.address}</span>
                </div>
                <div className="flex items-center gap-2 text-blue-100 mb-1">
                  <FaPhone className="text-sm" />
                  <span className="text-sm">{doctorInfo.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-blue-100">
                  <FaEnvelope className="text-sm" />
                  <span className="text-sm">{doctorInfo.email}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Selection (if not pre-filled) */}
        {!initialApptId && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6 print:hidden">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <FaUser className="text-blue-600" /> Select Patient
            </h2>
            <select
              className="w-full p-2 border border-gray-300 rounded"
              onChange={(e) => handlePatientSelect(e.target.value)}
              value={patientData.appointmentId}
            >
              <option value="">-- Select a patient from today's appointments --</option>
              {upcomingAppointments.map((appt: any) => (
                <option key={appt.appointmentId} value={appt.appointmentId}>
                  {appt.patientName} - {appt.time} ({appt.status})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Patient Information */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 print:shadow-none">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaUser className="text-blue-600" />
            Patient Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
              <FaUser className="text-blue-600" />
              <div>
                <p className="text-xs text-gray-500 font-medium">PATIENT NAME</p>
                <p className="font-semibold text-gray-800">{patientData.name || "N/A"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
              {patientData.gender.toLowerCase() === "female" ? (
                <FaVenus className="text-pink-600" />
              ) : (
                <FaMars className="text-blue-600" />
              )}
              <div>
                <p className="text-xs text-gray-500 font-medium">AGE / GENDER</p>
                <p className="font-semibold text-gray-800">
                  {patientData.age} / {patientData.gender}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
              <FaCalendarAlt className="text-purple-600" />
              <div>
                <p className="text-xs text-gray-500 font-medium">DATE</p>
                <p className="font-semibold text-gray-800">{formattedDate}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
              <FaStethoscope className="text-orange-600" />
              <div>
                <p className="text-xs text-gray-500 font-medium">APPOINTMENT ID</p>
                <p className="font-semibold text-gray-800">{patientData.appointmentId || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vitals */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 print:shadow-none">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <FaHeartbeat className="text-red-600" />
            Vital Signs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Editable for new prescriptions if needed, or read-only if from params */}
            {/* For simplicity keeping read-only display or simple inputs could be better if dynamic */}
            <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
              <p className="text-xs text-gray-600 font-medium">BLOOD PRESSURE</p>
              <input
                className="bg-transparent font-bold text-gray-800 w-full focus:outline-none"
                value={vitals.bp}
                onChange={e => setVitals({ ...vitals, bp: e.target.value })}
                placeholder="e.g. 120/80"
              />
            </div>
            {/* Same for others... keeping brevity */}
            <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
              <p className="text-xs text-gray-600 font-medium">WEIGHT</p>
              <input
                className="bg-transparent font-bold text-gray-800 w-full focus:outline-none"
                value={vitals.weight}
                onChange={e => setVitals({ ...vitals, weight: e.target.value })}
                placeholder="e.g. 70kg"
              />
            </div>
          </div>
        </div>

        {/* Symptoms & Diagnosis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex justify-between items-center">
              Symptoms
              <button
                onClick={handlePredict}
                disabled={loading}
                className="flex items-center gap-2 text-xs bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700 disabled:opacity-50"
                title="Analyze symptoms with AI to suggest diagnosis and medicines"
              >
                <FaBrain /> AI Suggest
              </button>
            </h2>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newSymptom}
                onChange={(e) => setNewSymptom(e.target.value)}
                className="border p-2 rounded flex-1"
                placeholder="Add symptom..."
                onKeyDown={(e) => e.key === 'Enter' && addSymptom()}
              />
              <button onClick={addSymptom} className="bg-blue-600 text-white px-3 rounded"><FaPlus /></button>
            </div>
            <div className="space-y-2">
              {symptoms.length > 0 ? (
                symptoms.map((symptom, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded group">
                    <span className="text-gray-700">- {symptom}</span>
                    <button onClick={() => setSymptoms(symptoms.filter((_, i) => i !== index))} className="text-red-500 opacity-0 group-hover:opacity-100"><FaTrash size={12} /></button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 italic">No symptoms recorded</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none relative">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Diagnosis (Auto-suggest)</h2>
            <textarea
              value={diagnosis}
              onChange={(e) => handleDiagnosisChange(e.target.value)}
              className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Start typing diagnosis (e.g. Flu)..."
            />
            {activeField?.type === 'diagnosis' && suggestions.length > 0 && (
              <div className="absolute z-10 bg-white border border-gray-300 w-full left-0 mt-1 rounded shadow-lg max-h-40 overflow-y-auto">
                {suggestions.map(s => (
                  <div key={s} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => selectSuggestion(s)}>{s}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Prescription */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6 print:shadow-none">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <FaPrescriptionBottleAlt className="text-green-600" />
              Prescription
            </h2>
            <button
              onClick={addMedicine}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors print:hidden"
            >
              <FaPlus className="text-sm" />
              Add Medicine
            </button>
          </div>

          <div className="space-y-4">
            {medicines.map((medicine, index) => (
              <div
                key={medicine.id}
                className="border border-gray-200 rounded-lg p-4 relative"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">
                    Medicine {index + 1}
                  </h3>
                  {medicines.length > 1 && (
                    <button
                      onClick={() => removeMedicine(medicine.id)}
                      className="text-red-600 hover:text-red-800 transition-colors print:hidden"
                    >
                      <FaTrash />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                  <div className="relative">
                    <label className="block text-xs font-medium text-gray-600 mb-1">
                      MEDICINE NAME
                    </label>
                    <input
                      type="text"
                      value={medicine.name}
                      onChange={(e) =>
                        updateMedicine(medicine.id, "name", e.target.value)
                      }
                      className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Medicine name"
                    />
                    {activeField?.type === 'medicine' && activeField.id === medicine.id && suggestions.length > 0 && (
                      <div className="absolute z-10 bg-white border border-gray-300 w-full left-0 mt-1 rounded shadow-lg max-h-40 overflow-y-auto">
                        {suggestions.map(s => (
                          <div key={s} className="p-2 hover:bg-gray-100 cursor-pointer" onClick={() => selectSuggestion(s)}>{s}</div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Other medicine fields (dosage, freq, etc) - compacted for brevity but fully functional */}
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">DOSAGE</label>
                    <input type="text" value={medicine.dosage} onChange={(e) => updateMedicine(medicine.id, "dosage", e.target.value)} className="w-full p-2 border border-gray-300 rounded" placeholder="e.g. 500mg" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">FREQUENCY</label>
                    <select value={medicine.frequency} onChange={(e) => updateMedicine(medicine.id, "frequency", e.target.value)} className="w-full p-2 border border-gray-300 rounded">
                      <option value="">Select</option>
                      <option value="Once daily">Once daily</option>
                      <option value="Twice daily">Twice daily</option>
                      <option value="Three times daily">Three times daily</option>
                      <option value="As needed">As needed</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">DURATION</label>
                    <input type="text" value={medicine.duration} onChange={(e) => updateMedicine(medicine.id, "duration", e.target.value)} className="w-full p-2 border border-gray-300 rounded" placeholder="e.g. 7 days" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">INSTRUCTIONS</label>
                    <select value={medicine.instructions} onChange={(e) => updateMedicine(medicine.id, "instructions", e.target.value)} className="w-full p-2 border border-gray-300 rounded">
                      <option value="">Select</option>
                      <option value="After meals">After meals</option>
                      <option value="Before meals">Before meals</option>
                      <option value="With meals">With meals</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notes and Follow-up */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Additional Notes</h2>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none" placeholder="Notes..." />
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Follow-up Instructions</h2>
            <textarea value={followUp} onChange={(e) => setFollowUp(e.target.value)} className="w-full h-32 p-3 border border-gray-300 rounded-lg resize-none" placeholder="Follow-up..." />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-xl shadow-lg p-6 print:hidden">
          <div className="flex flex-wrap gap-4 justify-end">
            <button onClick={handleDownload} className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
              <FaDownload /> Download
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <FaPrint /> Print
            </button>
            <button onClick={handleSavePrescription} disabled={loading} className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50">
              <FaSave /> {loading ? "Saving..." : "Save Prescription"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Prescription;

