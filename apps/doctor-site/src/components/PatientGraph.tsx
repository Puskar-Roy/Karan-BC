import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DataPoint {
  month: string;
  Patients: number;
}

// Initial empty state to remove dummy data. 
// In a real app, this would be populated by an aggregated earnings/patients endpoint.
const monthlyData: DataPoint[] = [
  { month: "Jan", Patients: 0 },
  { month: "Feb", Patients: 0 },
  { month: "Mar", Patients: 0 },
  { month: "Apr", Patients: 0 },
  { month: "May", Patients: 0 },
  { month: "Jun", Patients: 0 },
  { month: "Jul", Patients: 0 },
  { month: "Aug", Patients: 0 },
  { month: "Sep", Patients: 0 },
  { month: "Oct", Patients: 0 },
  { month: "Nov", Patients: 0 },
  { month: "Dec", Patients: 0 },
];

const PatientGraph: React.FC = () => {
  return (
    <div className="bg-white p-6 shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Patients Overview</h3>
        <div className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-md font-medium">
          Monthly
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="Patients"
            stroke="#399cbd"
            strokeWidth={3}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-center text-gray-400 text-sm mt-2">No historical data available.</p>
    </div>
  );
};

export default PatientGraph;
