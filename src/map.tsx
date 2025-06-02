import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
<<<<<<< HEAD
  height: window.innerHeight > 600 ? "600px" : `${window.innerHeight * 0.8}px`,
=======
  height: "600px",
>>>>>>> repo-b/mvpGeofence
};

const center = {
  lat: 1.3733,
  lng: 32.2903,
};

const TheMap = () => {
  return (
<<<<<<< HEAD
    <div className="col-md-8 col-sm-12">
      <LoadScript googleMapsApiKey="AIzaSyCi_02ZC4aH5LpyrTOEKs6Pc2SUPTvoamM">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={7}
=======
    <div className="">
      <LoadScript googleMapsApiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU">
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          zoom={12}
>>>>>>> repo-b/mvpGeofence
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
