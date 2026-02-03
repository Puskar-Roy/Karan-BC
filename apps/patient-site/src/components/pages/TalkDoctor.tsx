"use client";

import React, { useState, useEffect } from 'react';
import ChatWindow from '../TalkFeatures/ChatWindow';
import VideoCallWindow from '../TalkFeatures/VideoCallWindow';
import api from '@/lib/axios';
import { useToast } from "@/components/ui/use-toast";

console.log('TalkDoctor component rendered');

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  description: string;
  image: string;
  userid: string;
}

export default function TalkDoctor() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        // First fetch specializations
        const specRes = await api.get('/specializations');
        if (specRes.data.success && specRes.data.data.length > 0) {
          const allDoctors: Doctor[] = [];
          // Fetch doctors for each specialization
          // Note: In a real app we might want a 'get all doctors' endpoint or pagination
          // For now, we'll just fetch for the first few specializations to populate the list

          for (const spec of specRes.data.data) {
            try {
              const docRes = await api.get(`/specializations/${encodeURIComponent(spec)}/doctors`);
              if (docRes.data.success) {
                const doctorsFromSpec = docRes.data.data.map((doc: any) => ({
                  id: doc.id,
                  userid: doc.userId,
                  name: `Dr. ${doc.name}`,
                  specialty: spec,
                  description: `Specialist in ${spec}`,
                  image: `https://ui-avatars.com/api/?name=${doc.name}&background=random` // Placeholder image
                }));
                allDoctors.push(...doctorsFromSpec);
              }
            } catch (err) {
              console.error(`Failed to fetch doctors for ${spec}`, err);
            }
          }

          // Remove duplicates if any (though currently specialized routes shouldn't overlap much)
          const uniqueDoctors = Array.from(new Map(allDoctors.map(item => [item.userid, item])).values());
          setDoctors(uniqueDoctors);
        }
      } catch (error) {
        console.error("Error fetching available doctors:", error);
        toast({
          title: "Error",
          description: "Failed to load doctors list.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const handleStartVideoCall = () => {
    setIsVideoCallActive(true);
  };

  const handleEndVideoCall = () => {
    setIsVideoCallActive(false);
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
  };

  return (
    <div className="p-6 h-full">
      <h1 className='text-2xl font-bold mb-6'>Talk With Doctor</h1>
      <div className="w-full h-full">
        {!selectedDoctor ? (
          <div className="w-full text-center">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <>
                <h2 className="text-3xl mb-8 font-light text-gray-700">Select a Doctor to Consult</h2>
                {doctors.length === 0 ? (
                  <p className="text-gray-500">No doctors available at the moment.</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {doctors.map((doctor) => (
                      <div
                        key={doctor.userid}
                        onClick={() => handleDoctorSelect(doctor)}
                        className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:scale-105 transition-all duration-300 border border-gray-100 flex flex-col items-center group"
                      >
                        <div className="relative mb-4">
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                            className="w-24 h-24 rounded-full object-cover border-4 border-blue-50 group-hover:border-blue-100 transition-colors"
                          />
                          <div className="absolute bottom-0 right-0 w-6 h-6 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-1">{doctor.name}</h3>
                        <div className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-3">
                          {doctor.specialty}
                        </div>
                        <p className="text-sm text-gray-500 text-center line-clamp-2">{doctor.description}</p>
                        <button className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                          Start Consultation
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

          </div>
        ) : (
          <div className="w-full h-full flex flex-col">
            <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSelectedDoctor(null)}
                  className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-2 rounded-full transition-colors"
                >
                  ← Back
                </button>
                <div className="flex items-center gap-3">
                  <img src={selectedDoctor.image} alt={selectedDoctor.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{selectedDoctor.name}</h2>
                    <p className="text-sm text-blue-600 font-medium">{selectedDoctor.specialty}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm text-green-600 font-medium">Online Now</span>
              </div>
            </div>

            {/* Chat and Video Call */}
            <div className="flex-1 bg-white rounded-xl shadow-xl overflow-hidden relative border border-gray-200">
              <ChatWindow onStartVideoCall={handleStartVideoCall} />

              {isVideoCallActive && <VideoCallWindow onEndVideoCall={handleEndVideoCall} />}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

