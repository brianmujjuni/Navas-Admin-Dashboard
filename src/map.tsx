import "@tomtom-international/web-sdk-maps/dist/maps.css";
import tt from "@tomtom-international/web-sdk-maps";
import { useEffect, useRef, useState } from "react";

function TheMap() {
  const mapElement = useRef<HTMLDivElement | null>(null);
  const [mapLongitude, setMapLongitude] = useState<number>(32.2903);
  const [mapLatitude, setMapLatitude] = useState<number>(1.3733);
  const [mapZoom, setMapZoom] = useState<number>(6);
  const [map, setMap] = useState<tt.Map | null>(null);

  useEffect(() => {
    if (mapElement.current) {
      const ttMap = tt.map({
        key: "ISZP8XQsiEllwh7VGGg9Zp4tgFAEdfIG",
        container: mapElement.current,
        center: [mapLongitude, mapLatitude],
        zoom: mapZoom,
      });
      setMap(ttMap);
      return () => ttMap.remove();
    }
  }, [mapElement, mapLongitude, mapLatitude, mapZoom]);

  const increaseZoom = () => {
    if (map && mapZoom < 20) {
      const newZoom = mapZoom + 1;
      setMapZoom(newZoom);
      map.setZoom(newZoom);
    }
  };

  const decreaseZoom = () => {
    if (map && mapZoom > 1) {
      const newZoom = mapZoom - 1;
      setMapZoom(newZoom);
      map.setZoom(newZoom);
    }
  }

  return (
    <>
      <div className="col-md-8">
        <div
          ref={mapElement}
          style={{
            width: "100%",
            height: "100vh",
            position: "relative",
          }}
        ></div>

        <div className="map-controls">
          <button onClick={increaseZoom} className="zoom-button">
            +
          </button>
          <button onClick={decreaseZoom} className="zoom-button">
            -
          </button>
        </div>
      </div>
    </>
  );
}

export default TheMap;
