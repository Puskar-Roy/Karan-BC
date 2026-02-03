import React, { useState } from "react";

interface Payment {
  id: string;
  patient: string;
  date: string;
  amount: number;
  status: "Paid" | "Pending";
  method: string;
}

const paymentData: Payment[] = [
  {
    id: "PMT1001",
    patient: "John Doe",
    date: "May 30, 2025",
    amount: 1500,
    status: "Paid",
    method: "Credit Card",
  },
  {
    id: "PMT1002",
    patient: "Emily Clark",
    date: "June 03, 2025",
    amount: 2000,
    status: "Pending",
    method: "Online",
  },
  {
    id: "PMT1004",
    patient: "Pam Beesly",
    date: "June 05, 2025",
    amount: 2200,
    status: "Pending",
    method: "Debit Card",
  },
  {
    id: "PMT1005",
    patient: "Jim Halpert",
    date: "June 02, 2025",
    amount: 1600,
    status: "Paid",
    method: "Online",
  },
  {
    id: "PMT1006",
    patient: "Dwight Schrute",
    date: "May 29, 2025",
    amount: 2500,
    status: "Paid",
    method: "Credit Card",
  },
  {
    id: "PMT1007",
    patient: "Angela Martin",
    date: "June 04, 2025",
    amount: 1900,
    status: "Pending",
    method: "Cash",
  },
  {
    id: "PMT1008",
    patient: "Oscar Martinez",
    date: "May 31, 2025",
    amount: 2100,
    status: "Paid",
    method: "Debit Card",
  },
  {
    id: "PMT1009",
    patient: "Stanley Hudson",
    date: "June 06, 2025",
    amount: 1800,
    status: "Pending",
    method: "Online",
  },
  {
    id: "PMT1010",
    patient: "Kevin Malone",
    date: "June 07, 2025",
    amount: 1550,
    status: "Paid",
    method: "Credit Card",
  },
];

const Payments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredPayments = paymentData.filter(
    (payment) =>
      payment.patient.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-8 bg-white rounded-xl shadow-md max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">💳Payments</h2>
        <input
          type="text"
          placeholder="Search by patient or ID"
          className="px-3 py-2 border border-black rounded bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-auto rounded">
        <table className="min-w-full border border-gray-300 text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 font-semibold">
            <tr>
              <th className="px-4 py-3 border-b border-gray-300">Payment ID</th>
              <th className="px-4 py-3 border-b border-gray-300">Patient</th>
              <th className="px-4 py-3 border-b border-gray-300">Date</th>
              <th className="px-4 py-3 border-b border-gray-300">Amount</th>
              <th className="px-4 py-3 border-b border-gray-300">Status</th>
              <th className="px-4 py-3 border-b border-gray-300">Method</th>
              <th className="px-4 py-3 border-b border-gray-300 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPayments.map((payment) => (
              <tr key={payment.id} className="hover:bg-gray-50 border-b border-gray-200">
                <td className="px-4 py-3 font-mono text-gray-900">{payment.id}</td>
                <td className="px-4 py-3">{payment.patient}</td>
                <td className="px-4 py-3">{payment.date}</td>
                <td className="px-4 py-3 font-semibold">₹{payment.amount}</td>
                <td className="px-4 py-3">
                  <span
                    className={`px-2 py-1 text-xs rounded-full font-medium ${
                      payment.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {payment.status}
                  </span>
                </td>
                <td className="px-4 py-3">{payment.method}</td>
                <td className="px-4 py-3 text-right">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-xl">
                    View Receipt
                  </button>
                </td>
              </tr>
            ))}
            {filteredPayments.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  No payments found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payments;
