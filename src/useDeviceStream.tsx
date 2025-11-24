// src/components/monitoring/useDeviceStream.ts
import { useEffect, useRef } from "react";
import { DeviceData } from "./components/monitoring/types";

type Callback = (data: DeviceData, unitName: string) => void;

export const useDeviceStream = (onData: Callback, onError: () => void) => {
  const eventSourceRef = useRef<EventSource | null>(null);

  const startStream = (imei: string, unitName: string) => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
    }

    const url = `https://narvasocket.3dservices.co.ug/data-stream/${imei}/x-location`;
    eventSourceRef.current = new EventSource(url);

    eventSourceRef.current.onmessage = (event) => {
      try {
        const res = JSON.parse(event.data);
        if (res.status === "success") {
          onData(res.data, unitName);
        } else if (res.status === "heartbeat") {
          // Silent heartbeat
        } else if (res.status === "no_data") {
          onError();
        }
      } catch (err) {
        console.error("SSE parse error:", err);
        onError();
      }
    };

    eventSourceRef.current.onerror = () => {
      onError();
      eventSourceRef.current?.close();
      eventSourceRef.current = null;
    };
  };

  const stopStream = () => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }
  };

  useEffect(() => {
    return stopStream; // cleanup
  }, []);

  return { startStream, stopStream };
};