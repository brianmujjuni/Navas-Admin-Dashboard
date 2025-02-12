import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "600px",
};

const center = {
  lat: 1.3733,
  lng: 32.2903,
};

const TheMap = () => {
  return (
    <div className="col-md-7">
      <LoadScript googleMapsApiKey="AIzaSyCi_02ZC4aH5LpyrTOEKs6Pc2SUPTvoamM">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={7}
          center={center}
          options={{
            fullscreenControl: false,
            gestureHandling: "greedy",
          }}
        >
          <Marker position={center} />
        </GoogleMap>
      </LoadScript>
    </div>
  );
};

export default TheMap;
