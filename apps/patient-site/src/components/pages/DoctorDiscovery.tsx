
import React, { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Button } from "../ui/button";

interface Doctor {
    id: string;
    name: string;
    specialization: string;
}

const DoctorDiscovery = () => {
    const [specializations, setSpecializations] = useState<string[]>([]);
    const [selectedSpec, setSelectedSpec] = useState<string>("");
    const [doctors, setDoctors] = useState<Doctor[]>([]);

    useEffect(() => {
        fetchSpecializations();
    }, []);

    const fetchSpecializations = async () => {
        try {
            const res = await api.get("/specializations");
            setSpecializations(res.data.data);
        } catch (error) {
            console.error("Error fetching specializations", error);
        }
    };

    const fetchDoctors = async (spec: string) => {
        setSelectedSpec(spec);
        try {
            const res = await api.get(`/specializations/${spec}/doctors`);
            setDoctors(res.data.data);
        } catch (error) {
            console.error("Error fetching doctors", error);
            setDoctors([]);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Find a Doctor</h2>
            <div className="flex gap-2 flex-wrap mb-6">
                {specializations.map((spec) => (
                    <Button
                        key={spec}
                        variant={selectedSpec === spec ? "default" : "outline"}
                        onClick={() => fetchDoctors(spec)}
                    >
                        {spec}
                    </Button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {doctors.map((doc) => (
                    <div key={doc.id} className="border p-4 rounded-lg shadow">
                        <h3 className="text-xl font-semibold">{doc.name}</h3>
                        <p className="text-gray-600">{doc.specialization}</p>
                        <Button className="mt-2 w-full">Book Appointment</Button>
                    </div>
                ))}
                {doctors.length === 0 && selectedSpec && (
                    <p>No doctors found for this specialization.</p>
                )}
            </div>
        </div>
    );
};

export default DoctorDiscovery;
