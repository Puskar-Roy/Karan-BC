import React, { useState } from "react";
import { LiveKitRoom, VideoConference } from "@livekit/components-react";
import "@livekit/components-styles";
import api from "../api/axios";

import { useAuthContext } from "../hooks/useAuthContext";

const serverUrl = "wss://happycare-n00earcz.livekit.cloud";

const Meeting: React.FC = () => {
  const [token, setToken] = useState<string | null>(null);
  const { state } = useAuthContext();
  const [userName, setUserName] = useState(state.user?.data.user.name || "");

  const handleJoin = async () => {
    if (!userName.trim()) {
      alert("Please enter your name.");
      return;
    }

    try {
      const response = await api.post("/meeting/get-token", {
        participantName: userName,
        roomName: "appointment-room",
      });

      const data = response.data;

      if (!data.success) {
        throw new Error(data.message || "Failed to fetch token");
      }

      console.log(data.token);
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
        <input
          type="text"
          placeholder="Enter your name"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <button
          onClick={handleJoin}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Join Meeting
        </button>
      </div>
    </div>
  );
};

export default Meeting;
