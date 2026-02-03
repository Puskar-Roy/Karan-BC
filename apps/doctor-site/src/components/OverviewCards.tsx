import React, { useEffect, useState } from "react";
import { FiLock, FiSun, FiUserPlus } from "react-icons/fi";
import api from "../api/axios";

interface CardData {
  icon: React.ReactNode;
  title: string;
  count: string;
  subtext?: string;
}

const OverviewCards: React.FC = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    todayPatients: 0,
    newAppointments: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get("/appointment/doctor/upcoming");
        if (response.data.success && response.data.data.appointments) {
          const appointments = response.data.data.appointments;

          // Simple logic to calculate stats from appointments
          // Unique patients calculation (simplified)
          const uniquePatients = new Set(appointments.map((a: any) => a.patientId)).size;

          // Today's appointments
          const today = new Date().toDateString();
          const todayCount = appointments.filter((a: any) => new Date(a.date).toDateString() === today).length;

          // New (Pending) Appointments
          const newCount = appointments.filter((a: any) => a.status.toLowerCase() === 'pending').length;

          setStats({
            totalPatients: uniquePatients, // Using unique patients count as a proxy for "Total Patients"
            todayPatients: todayCount,
            newAppointments: newCount
          });
        }
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  const cards: CardData[] = [
    {
      icon: <FiLock className="text-2xl text-blue-600" />,
      title: "Total Patients",
      count: `${stats.totalPatients}`,
    },
    {
      icon: <FiSun className="text-2xl text-yellow-500" />,
      title: "Today Patients",
      count: `${stats.todayPatients}`,
    },
    {
      icon: <FiUserPlus className="text-2xl text-green-500" />,
      title: "New Appointment",
      count: `${stats.newAppointments}`,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {cards.map((card, idx) => (
        <div
          key={idx}
          className="bg-white rounded p-4 shadow flex flex-col gap-2"
        >
          <div>{card.icon}</div>
          <div className="text-sm text-gray-500">{card.title}</div>
          <div className="text-2xl font-bold">{card.count}</div>
          {card.subtext && (
            <div className="text-green-500 text-sm">{card.subtext}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export default OverviewCards;
