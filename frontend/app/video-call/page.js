'use client';

import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useSocket } from '@/context/SocketContext';
import { useAuthStore } from '@/stores/authStore';

export default function VideoCallPage() {
  const searchParams = useSearchParams();
  const recipientId = searchParams.get('to');
  const user = useAuthStore((state) => state.user);
  const { socket } = useSocket();

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnectionRef = useRef(null);
  const [isCaller, setIsCaller] = useState(false);

  useEffect(() => {
    const startCall = async () => {
      if (!recipientId || !socket || !user?.id) return;

      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      peerConnectionRef.current = new RTCPeerConnection();

      stream.getTracks().forEach(track => {
        peerConnectionRef.current.addTrack(track, stream);
      });

      peerConnectionRef.current.ontrack = (event) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
      };

      peerConnectionRef.current.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit('ice-candidate', {
            to: recipientId,
            candidate: event.candidate,
          });
        }
      };

      socket.on('ice-candidate', ({ candidate }) => {
        peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(candidate));
      });

      socket.on('offer', async ({ from, offer }) => {
        if (!isCaller) {
          await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(offer));
          const answer = await peerConnectionRef.current.createAnswer();
          await peerConnectionRef.current.setLocalDescription(answer);
          socket.emit('answer', {
            to: from,
            answer,
          });
        }
      });

      socket.on('answer', async ({ answer }) => {
        await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(answer));
      });

      // Initiate call if caller
      if (user.id !== recipientId) {
        setIsCaller(true);
        const offer = await peerConnectionRef.current.createOffer();
        await peerConnectionRef.current.setLocalDescription(offer);
        socket.emit('offer', {
          to: recipientId,
          offer,
        });
      }
    };

    startCall();

    return () => {
      socket?.off('ice-candidate');
      socket?.off('offer');
      socket?.off('answer');
      peerConnectionRef.current?.close();
    };
  }, [socket, recipientId]);

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
      <h2 className="text-2xl font-bold mb-4">Video Call</h2>
      <div className="flex flex-col md:flex-row gap-4">
        <video
          ref={localVideoRef}
          autoPlay
          muted
          playsInline
          className="w-80 h-60 bg-black rounded-lg"
        />
        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          className="w-80 h-60 bg-black rounded-lg"
        />
      </div>
    </div>
  );
}
