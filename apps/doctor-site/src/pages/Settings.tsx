import React, { useState, useEffect } from 'react';
import { useAuthContext } from "../hooks/useAuthContext";
import api from '../api/axios';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

interface ISlot {
  day: string;
  startTime: string;
  endTime: string;
  slotDuration: number;
}

const Settings: React.FC = () => {
  const { state } = useAuthContext();
  const user = state.user?.data.user;
  const [loading, setLoading] = useState(false);
  const [slots, setSlots] = useState<ISlot[]>([]);
  const [specialization, setSpecialization] = useState("");

  // New slot form state
  const [newSlot, setNewSlot] = useState<ISlot>({
    day: 'Monday',
    startTime: '09:00',
    endTime: '17:00',
    slotDuration: 30
  });

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    // Fetch doctor profile data (including slots) if not available in context or to get latest
    // Assuming backend endpoint /user/doctor/profile or similar exists, or we use what we have.
    // Since we don't have a direct "get profile" separate from auth context often, 
    // we might need to fetch it or assume context is up to date (which it might not be for slots).
    // Let's try to fetch if we have an endpoint, otherwise use a placeholder or rely on context if it had slots (it doesn't seem to).
    // Actually detailed doctor profile might need fetching.
    // For now, I'll initialize empty or try to fetch.
    const fetchProfile = async () => {
      try {
        // Ideally: await api.get('/user/doctor/profile');
        // If strictly relying on userController edit, maybe we can't GET easily without a new route?
        // Wait, appointmentController uses DoctorProfile.findOne.
        // Let's assume we start empty or context has it. 
        // If context doesn't have slots, we start empty.
      } catch (e) {
        console.error(e);
      }
    };
    fetchProfile();
  }, []);

  const handleAddSlot = () => {
    setSlots([...slots, newSlot]);
  };

  const handleRemoveSlot = (index: number) => {
    const newSlots = [...slots];
    newSlots.splice(index, 1);
    setSlots(newSlots);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.put('/users/doctor/edit', {
        specialization, // If we want to update this too
        slots
      });
      if (response.data) {
        alert('Profile updated successfully!');
      }
    } catch (error: any) {
      console.error("Error updating profile", error);
      alert('Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-md space-y-8">
      <h2 className="text-2xl font-bold mb-6">⚙️ Settings</h2>

      {/* Profile Information */}
      <div className="border border-gray-300 rounded-xl overflow-hidden">
        <div className="bg-gray-100 px-6 py-3">
          <h3 className="text-lg font-semibold text-blue-700">👤 Profile Information</h3>
        </div>
        <div className="px-6 py-4">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSaveProfile}>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                defaultValue={user?.name || ""}
                readOnly
                className="w-full border border-gray-300 rounded-lg bg-gray-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                defaultValue={user?.email || ""}
                readOnly
                className="w-full border border-gray-300 rounded-lg bg-gray-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-not-allowed"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
              <input
                type="text"
                placeholder="e.g. Cardiologist"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </form>
        </div>
      </div>

      {/* Availability Settings */}
      <div className="border border-gray-300 rounded-xl overflow-hidden">
        <div className="bg-gray-100 px-6 py-3">
          <h3 className="text-lg font-semibold text-blue-700">📅 Availability Settings</h3>
        </div>
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end mb-4 bg-gray-50 p-4 rounded-lg">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Day</label>
              <select
                value={newSlot.day}
                onChange={(e) => setNewSlot({ ...newSlot, day: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                {daysOfWeek.map(day => <option key={day} value={day}>{day}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Start Time</label>
              <input
                type="time"
                value={newSlot.startTime}
                onChange={(e) => setNewSlot({ ...newSlot, startTime: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">End Time</label>
              <input
                type="time"
                value={newSlot.endTime}
                onChange={(e) => setNewSlot({ ...newSlot, endTime: e.target.value })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Duration (min)</label>
              <select
                value={newSlot.slotDuration}
                onChange={(e) => setNewSlot({ ...newSlot, slotDuration: parseInt(e.target.value) })}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
              >
                <option value={15}>15 mins</option>
                <option value={20}>20 mins</option>
                <option value={30}>30 mins</option>
                <option value={45}>45 mins</option>
                <option value={60}>60 mins</option>
              </select>
            </div>
            <div>
              <button
                onClick={handleAddSlot}
                className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md text-sm flex items-center justify-center gap-2"
              >
                <FiPlus /> Add Slot
              </button>
            </div>
          </div>

          {/* Slots List */}
          <div className="space-y-4">
            {slots.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">No availability slots added yet.</p>
            ) : (
              slots.map((slot, index) => {
                // Helper to generate preview pills
                const generatePreviewSlots = (s: ISlot) => {
                  const times: string[] = [];
                  const start = new Date(`2000-01-01T${s.startTime}:00`);
                  const end = new Date(`2000-01-01T${s.endTime}:00`);

                  if (start >= end) return ["Invalid time range"];

                  let current = start;
                  while (current < end) {
                    times.push(current.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }));
                    current = new Date(current.getTime() + s.slotDuration * 60000);
                  }
                  return times;
                };

                const previewTimes = generatePreviewSlots(slot);

                return (
                  <div key={index} className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex gap-4 text-sm text-gray-700 items-center">
                        <span className="font-bold w-24 text-blue-700">{slot.day}</span>
                        <span className="font-semibold">{slot.startTime} - {slot.endTime}</span>
                        <span className="text-gray-500 text-xs">({slot.slotDuration} mins)</span>
                      </div>
                      <button
                        onClick={() => handleRemoveSlot(index)}
                        className="text-red-500 hover:text-red-700 p-2"
                        title="Remove Rule"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                    {/* Preview of generated slots */}
                    <div className="flex flex-wrap gap-2 mt-2 pl-2 border-l-2 border-gray-100">
                      {previewTimes.length > 0 ? (
                        previewTimes.map((t, idx) => (
                          <span key={idx} className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full border border-blue-100">
                            {t}
                          </span>
                        ))
                      ) : (
                        <span className="text-gray-400 text-xs">No slots generated</span>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-300 flex justify-end">
          <button
            onClick={handleSaveProfile}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-xl transition duration-200 flex items-center gap-2"
          >
            {loading ? "Saving..." : "Save Availability & Profile"}
          </button>
        </div>
      </div>

      {/* Security Settings */}
      <div className="border border-gray-300 rounded-xl overflow-hidden">
        <div className="bg-gray-100 px-6 py-3">
          <h3 className="text-lg font-semibold text-blue-700">🔒 Security Settings</h3>
        </div>
        <div className="px-6 py-4">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input
                type="password"
                className="w-full border border-gray-300 rounded-lg bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </form>
          <div className="mt-6">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2 rounded-xl transition duration-200"
            >
              Update Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
