import React from "react";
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
    FaDownload,
    FaUserMd,
    FaHospital,
    FaPhone,
    FaEnvelope,
    FaMapMarkerAlt,
} from "react-icons/fa";

interface PrescriptionViewProps {
    data: {
        id: string;
        doctor: string;
        date: string;
        specialty: string;
        notes?: string;
        medications: string[];
    };
}

const PrescriptionView: React.FC<PrescriptionViewProps> = ({ data }) => {
    // Parsing logic
    const fullNotes = data.notes || "";
    const diagnosisMatch = fullNotes.match(/Diagnosis:\s*(.*?)(\n\n|$)/);
    const symptomsMatch = fullNotes.match(/Symptoms:\s*(.*?)(\n\n|$)/);

    const diagnosis = diagnosisMatch ? diagnosisMatch[1] : "N/A";
    const symptoms = symptomsMatch ? symptomsMatch[1].split(',').map(s => s.trim()) : [];

    const otherNotes = fullNotes
        .replace(/Diagnosis:\s*(.*?)(\n\n|$)/, "")
        .replace(/Symptoms:\s*(.*?)(\n\n|$)/, "")
        .trim();

    // Parsing Vitals if they exist in notes or we use placeholders to match UI
    // The doctor UI has specific cards for these. 
    // Attempt to parse 'BP: 120/80' etc from notes if possible, or just default.
    const bpMatch = fullNotes.match(/BP:\s*([\w/]+)/);
    const weightMatch = fullNotes.match(/Weight:\s*([\w]+)/);
    const vitals = {
        bp: bpMatch ? bpMatch[1] : "--/--",
        weight: weightMatch ? weightMatch[1] : "-- kg"
    };

    const doctorInfo = {
        name: data.doctor,
        qualification: "MBBS, MD",
        specialization: data.specialty,
        license: "REG---",
        hospital: "Happy Care Clinic",
        address: "Kolkata",
        phone: "+91 9876543210",
        email: "doc@example.com",
    };

    const formattedDate = new Date(data.date).toLocaleDateString(undefined, {
        day: '2-digit', month: '2-digit', year: 'numeric'
    });

    const handlePrint = () => {
        window.print();
    };

    const handleDownload = () => {
        const text = `
PRESCRIPTION ID: ${data.id}
Date: ${new Date(data.date).toLocaleDateString()}
Doctor: ${data.doctor} (${data.specialty})

DIAGNOSIS: ${diagnosis}
SYMPTOMS: ${symptoms.join(', ')}

MEDICATIONS:
${data.medications.join('\n')}

NOTES:
${otherNotes}
    `;
        const element = document.createElement("a");
        const file = new Blob([text], { type: "text/plain" });
        element.href = URL.createObjectURL(file);
        element.download = `Prescription_${data.id}.txt`;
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

                {/* Patient Information - Exact Layout Match */}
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
                                <p className="font-semibold text-gray-800">Your Name</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                            <FaVenus className="text-pink-600" />
                            {/* Note: In read-only we might not know gender easily without fetch, defaulting to generic look or placeholder */}
                            <div>
                                <p className="text-xs text-gray-500 font-medium">AGE / GENDER</p>
                                <p className="font-semibold text-gray-800">
                                    -- / --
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
                                <p className="font-semibold text-gray-800">{data.id}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Vitals - Exact Layout Match */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 print:shadow-none">
                    <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <FaHeartbeat className="text-red-600" />
                        Vital Signs
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
                            <p className="text-xs text-gray-600 font-medium">BLOOD PRESSURE</p>
                            <p className="font-bold text-gray-800">{vitals.bp}</p>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                            <p className="text-xs text-gray-600 font-medium">WEIGHT</p>
                            <p className="font-bold text-gray-800">{vitals.weight}</p>
                        </div>
                    </div>
                </div>

                {/* Symptoms & Diagnosis - Exact Layout Match */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Symptoms</h2>
                        <div className="space-y-2">
                            {symptoms.length > 0 ? (
                                symptoms.map((symptom, index) => (
                                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded group">
                                        <span className="text-gray-700">- {symptom}</span>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 italic">No symptoms recorded</p>
                            )}
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none relative">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Diagnosis</h2>
                        <div className="w-full h-32 p-3 border border-gray-300 rounded-lg bg-gray-50 overflow-y-auto">
                            {diagnosis}
                        </div>
                    </div>
                </div>

                {/* Prescription - Exact Layout */}
                <div className="bg-white rounded-xl shadow-lg p-6 mb-6 print:shadow-none">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <FaPrescriptionBottleAlt className="text-green-600" />
                            Prescription
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {data.medications.map((medicineString, index) => (
                            <div
                                key={index}
                                className="border border-gray-200 rounded-lg p-4 relative"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <h3 className="font-semibold text-gray-800">
                                        Medicine {index + 1}
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                                    <div className="relative">
                                        <label className="block text-xs font-medium text-gray-600 mb-1">
                                            MEDICINE NAME
                                        </label>
                                        <div className="w-full p-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
                                            {/* Try to parse or just show string if formatted */}
                                            {medicineString}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Notes and Follow-up - Exact Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Additional Notes</h2>
                        <div className="w-full h-32 p-3 border border-gray-300 rounded-lg bg-gray-50 overflow-y-auto whitespace-pre-wrap">
                            {otherNotes}
                        </div>
                    </div>
                    <div className="bg-white rounded-xl shadow-lg p-6 print:shadow-none">
                        <h2 className="text-xl font-bold text-gray-800 mb-4">Follow-up Instructions</h2>
                        <div className="w-full h-32 p-3 border border-gray-300 rounded-lg bg-gray-50 overflow-y-auto whitespace-pre-wrap">
                            {/* Assuming follow-up is part of notes or needs specific parsing, currently just placeholder if empty */}
                            See notes.
                        </div>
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
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrescriptionView;
