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
    <div className="">
      <LoadScript googleMapsApiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={12}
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
