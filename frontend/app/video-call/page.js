'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';

export default function VideoCallPage() {
  const searchParams = useSearchParams();
  const roomId = searchParams.get('roomId');
  const user = useAuthStore((state) => state.user);
  const { socket } = useSocket();

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const [localStream, setLocalStream] = useState(null);
  const [isCaller, setIsCaller] = useState(false);

  useEffect(() => {
    if (!socket || !roomId || !user?.id) return;

    const initCall = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setLocalStream(stream);
      if (localVideoRef.current) localVideoRef.current.srcObject = stream;

      const pc = new RTCPeerConnection();
      peerConnectionRef.current = pc;

      stream.getTracks().forEach(track => pc.addTrack(track, stream));

      pc.ontrack = event => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit('ice-candidate', { roomId, candidate: event.candidate });
        }
      };

      socket.emit('join-room', { roomId });

      socket.on('initiate-offer', async () => {
        setIsCaller(true);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('offer', { roomId, offer });
      });

      socket.on('offer', async ({ offer }) => {
        await pc.setRemoteDescription(new RTCSessionDescription(offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit('answer', { roomId, answer });
      });

      socket.on('answer', async ({ answer }) => {
        await pc.setRemoteDescription(new RTCSessionDescription(answer));
      });

      socket.on('ice-candidate', ({ candidate }) => {
        if (candidate) {
          pc.addIceCandidate(new RTCIceCandidate(candidate));
        }
      });
    };

    initCall();

    return () => {
      socket?.emit('leave-room', roomId);
      socket?.off('offer');
      socket?.off('answer');
      socket?.off('ice-candidate');
      socket?.off('initiate-offer');
      peerConnectionRef.current?.close();
    };
  }, [socket, roomId]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h2 className="text-2xl font-bold mb-4">Video Call Room</h2>
      <div className="flex flex-col md:flex-row gap-4">
        <video ref={localVideoRef} autoPlay muted playsInline className="w-80 h-60 bg-black rounded-lg" />
        <video ref={remoteVideoRef} autoPlay playsInline className="w-80 h-60 bg-black rounded-lg" />
      </div>
    </div>
  );
}
