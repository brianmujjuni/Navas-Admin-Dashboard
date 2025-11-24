// src/components/monitoring/LiveMap.tsx
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";
import { useRef } from "react";

const mapContainerStyle = { width: "100%", height: "100%" };
const center = { lat: 1.3733, lng: 32.2903 };

const markerIcons = {
  Moving: "https://narvas.3dservices.co.ug/reports-cdn/MOVING_X.png",
  Parked: "https://narvas.3dservices.co.ug/reports-cdn/PARKED_X.png",
  Idling: "https://narvas.3dservices.co.ug/reports-cdn/IDILING_X.png",
  Default: "https://narvas.3dservices.co.ug/reports-cdn/UNKNOWN_X.png",
};

interface Props {
  position: { lat: number; lng: number } | null;
  motionState: string;
}

export const LiveMap = ({ position, motionState }: Props) => {
  const mapRef = useRef<google.maps.Map | null>(null);

  let iconUrl = markerIcons.Default;
  if (motionState.toLowerCase().includes("mov")) iconUrl = markerIcons.Moving;
  else if (motionState.toLowerCase().includes("park")) iconUrl = markerIcons.Parked;
  else if (motionState.toLowerCase().includes("idil")) iconUrl = markerIcons.Idling;

  return (
    <LoadScript googleMapsApiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={position || center}
        zoom={position ? 15 : 7}
        onLoad={(map) => { mapRef.current = map; }}
        options={{ fullscreenControl: false, gestureHandling: "greedy" }}
      >
        {position && (
          <Marker
            position={position}
            icon={{
              url: iconUrl,
              scaledSize: new google.maps.Size(40, 60),
              anchor: new google.maps.Point(20, 30),
            }}
          />
        )}
      </GoogleMap>
    </LoadScript>
  );
};