import React, { useRef, useEffect } from 'react';

interface VideoCallWindowProps {
  onEndVideoCall: () => void;
}

export default function VideoCallWindow({ onEndVideoCall }: VideoCallWindowProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    async function startLocalVideo() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing local media:', error);
      }
    }

    startLocalVideo();
  }, []);

  return (
    <div className="relative bg-black bg-opacity-90 p-6 rounded-xl shadow-xl">
      <div className="absolute inset-0 flex justify-center items-center text-white">
        <div className="flex space-x-4">
          <video ref={localVideoRef} autoPlay className="w-36 h-36 border-2 border-white rounded-full" />
          <video ref={remoteVideoRef} autoPlay className="w-96 h-56" />
        </div>
      </div>

      <button
        onClick={onEndVideoCall}
        className="absolute bottom-4 right-4 bg-red-600 text-white py-2 px-4 rounded-full hover:bg-red-700"
      >
        End Call
      </button>
    </div>
  );
}
