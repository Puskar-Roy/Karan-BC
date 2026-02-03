import React, { useState } from "react";
import { LiveKitRoom, VideoConference } from "@livekit/components-react";
import "@livekit/components-styles";
import { useLocation } from "react-router-dom";
import api from "../../lib/axios";

const serverUrl = "wss://happycare-n00earcz.livekit.cloud";

const Meeting: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const roomNameParam = searchParams.get("room") || "appointment-room";
  const initialName = searchParams.get("name") || "";

  const [token, setToken] = useState<string | null>(null);
  const [userName, setUserName] = useState(initialName);

  const handleJoin = async () => {
    if (!userName.trim()) {
      alert("Please enter your name.");
      return;
    }

    try {
      const response = await api.post("/meeting/get-token", {
        participantName: userName,
        roomName: roomNameParam,
      });

      const data = response.data;

      if (!data.success) {
        throw new Error(data.message || "Failed to fetch token");
      }

      setToken(data.token);
    } catch (err: any) {
      console.error(err);
      alert("Error: " + (err.response?.data?.message || err.message || "Unable to join meeting."));
    }
  };

  if (token) {
    return (
      <LiveKitRoom
        token={token}
        serverUrl={serverUrl}
        connect={true}
        data-lk-theme="default"
        style={{ height: "100vh" }}
      >
        <VideoConference />
      </LiveKitRoom>
    );
  }

  return (
    <div className="min-h-screen flex justify-center items-center w-full">
      <div className="border p-4 rounded-md shadow-md flex flex-col gap-4">
        <h2 className="text-xl font-bold text-center">Join Video Call</h2>
        <div className="text-sm text-gray-500 mb-2 text-center">
          Room: {roomNameParam}
        </div>
        <input
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="border px-3 py-2 rounded w-64"
        />
        <button
          onClick={handleJoin}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition"
        >
          Join Meeting
        </button>
      </div>
    </div>
  );
};

export default Meeting;
