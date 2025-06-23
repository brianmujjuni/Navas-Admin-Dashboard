import { useState, useCallback, useRef, useEffect } from "react";
import {
  GoogleMap,
  useJsApiLoader,
  DrawingManager,
  Polygon,
} from "@react-google-maps/api";
import { Button } from "react-bootstrap";
import { Trash2, Edit, Square, Save, X } from "lucide-react";

const libraries = ["drawing"];

interface GoogleMapPolygonDrawerProps {
  apiKey: string;
  defaultCenter: google.maps.LatLngLiteral;
  defaultZoom: number;
  onPolygonsChange: (polygons: PolygonData[]) => void;
  handleIsDrawing: (isDrawing: boolean) => void;
  initialPolygonData?: Array<[number, number]>;
}

interface PolygonData {
  id: string;
  paths: google.maps.LatLngLiteral[];
  options: google.maps.PolygonOptions;
}

export function GoogleMapPolygonDrawer({
  apiKey,
  defaultCenter,
  defaultZoom,
  onPolygonsChange,

  handleIsDrawing,
  initialPolygonData
}: GoogleMapPolygonDrawerProps) {
  const [polygons, setPolygons] = useState<PolygonData[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedPolygon, setSelectedPolygon] = useState<string | null>(null);

  const drawingManagerRef = useRef<google.maps.drawing.DrawingManager | null>(
    null
  );
  const mapRef = useRef<google.maps.Map | null>(null);
  const polygonRefs = useRef<{ [key: string]: google.maps.Polygon }>({});

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    libraries: libraries as any,
  });

  // Save map instance
  const onMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  // Save drawing manager instance
  const onDrawingManagerLoad = useCallback(
    (drawingManager: google.maps.drawing.DrawingManager) => {
      drawingManagerRef.current = drawingManager;
    },
    []
  );

    // Convert third-party API data to polygon format
  useEffect(() => {
    if (initialPolygonData && initialPolygonData.length > 0) {
      const convertedPaths = initialPolygonData.map(([lng, lat]) => ({ lat, lng }));
      
      const initialPolygon: PolygonData = {
        id: `polygon-${Date.now()}`,
        paths: convertedPaths,
        options: {
          fillColor: "#3B82F6",
          fillOpacity: 0.5,
          strokeColor: "#2563EB",
          strokeOpacity: 1,
          strokeWeight: 2,
          clickable: true,
          draggable: false,
          editable: false,
          zIndex: 1,
        },
      };

      setPolygons([initialPolygon]);
    }
  }, [initialPolygonData]);



  // Handle polygon complete event
  const onPolygonComplete = useCallback((polygon: google.maps.Polygon) => {
    const paths: google.maps.LatLngLiteral[] = [];

    // Extract polygon path points
    const polygonPath = polygon.getPath();
    for (let i = 0; i < polygonPath.getLength(); i++) {
      const point = polygonPath.getAt(i);
      paths.push({ lat: point.lat(), lng: point.lng() });
    }
    // Create new polygon data
    const newPolygon: PolygonData = {
      id: `polygon-${Date.now()}`,
      paths,
      options: {
        fillColor: "#3B82F6",
        fillOpacity: 0.5,
        strokeColor: "#2563EB",
        strokeOpacity: 1,
        strokeWeight: 2,
        clickable: true,
        draggable: false,
        editable: false,
        zIndex: 1,
      },
    };

    // Add new polygon to state and notify parent
    setPolygons((prev) => {
      const updatedPolygons = [...prev, newPolygon];
      onPolygonsChange(updatedPolygons);
      
      return updatedPolygons;
    });

    // Remove the drawn polygon from the map
    polygon.setMap(null);

    // Disable drawing mode
    if (drawingManagerRef.current) {
      drawingManagerRef.current.setDrawingMode(null);
      setIsDrawing(false);
    }
  }, []);

  // Start drawing mode
  const startDrawing = useCallback(() => {
    if (drawingManagerRef.current) {
      drawingManagerRef.current.setDrawingMode(
        google.maps.drawing.OverlayType.POLYGON
      );
      
      setIsDrawing(true);
      handleIsDrawing(true);
      setIsEditing(false);
      setSelectedPolygon(null);
    }
  }, []);

  // Cancel drawing mode
  const cancelDrawing = useCallback(() => {
    if (drawingManagerRef.current) {
      drawingManagerRef.current.setDrawingMode(null);
      setIsDrawing(false);
      handleIsDrawing(false);
    }
  }, []);

  // Start editing a polygon
  const startEditing = useCallback((polygonId: string) => {
    initialPolygonData = []
    setIsEditing(true);
    setSelectedPolygon(polygonId);
    setIsDrawing(false);

    if (drawingManagerRef.current) {
      drawingManagerRef.current.setDrawingMode(null);
    }

    // Make all polygons non-editable
    setPolygons((prev) =>
      prev.map((p) => ({
        ...p,
        options: {
          ...p.options,
          editable: p.id === polygonId,
          draggable: p.id === polygonId,
        },
      }))
    );
  }, []);

  // Save edited polygon
  const saveEditing = useCallback(() => {
    if (selectedPolygon && polygonRefs.current[selectedPolygon]) {
      const polygon = polygonRefs.current[selectedPolygon];
      const paths: google.maps.LatLngLiteral[] = [];

      // Extract updated polygon path points
      const polygonPath = polygon.getPath();
      for (let i = 0; i < polygonPath.getLength(); i++) {
        const point = polygonPath.getAt(i);
        paths.push({ lat: point.lat(), lng: point.lng() });
      }
      console.log("Updated paths:", paths);
      // onPolygonsChange(paths);

      
      // Update polygon data
      setPolygons((prev) =>
        prev.map((p) => {
          if (p.id === selectedPolygon) {
            return {
              ...p,
              paths,
              options: {
                ...p.options,
                editable: false,
                draggable: false,
              },
            };
          }
          return p;
        })
      );
    }

    setIsEditing(false);
    setSelectedPolygon(null);
  }, [selectedPolygon]);

  // Cancel editing
  const cancelEditing = useCallback(() => {
    setPolygons((prev) =>
      prev.map((p) => ({
        ...p,
        options: {
          ...p.options,
          editable: false,
          draggable: false,
        },
      }))
    );

    setIsEditing(false);
    setSelectedPolygon(null);
  }, []);

  // Delete a polygon
  const deletePolygon = useCallback(
    (polygonId: string) => {
      setPolygons((prev) => prev.filter((p) => p.id !== polygonId));

      if (selectedPolygon === polygonId) {
        setIsEditing(false);
        setSelectedPolygon(null);
      }
    },
    [selectedPolygon]
  );

  // Save polygon reference
  const onPolygonLoad = useCallback(
    (polygon: google.maps.Polygon, polygonId: string) => {
      polygonRefs.current[polygonId] = polygon;
    },
    []
  );

  // Handle polygon click
  const onPolygonClick = useCallback(
    (polygonId: string) => {
      if (!isEditing && !isDrawing) {
        startEditing(polygonId);
      }
    },
    [isEditing, isDrawing, startEditing]
  );

  if (loadError) {
    return (
      <div className="w-100 h-100 d-flex align-items-center justify-content-center">
        Error loading Google Maps API
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-100 h-100 d-flex align-items-center justify-content-center">
        Loading Google Maps...
      </div>
    );
  }

  return (
    <div className="w-100 h-100 position-relative">
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={defaultCenter}
        zoom={defaultZoom}
        onLoad={onMapLoad}
        
        options={{
          mapTypeControl: true,
          streetViewControl: false,
          fullscreenControl: false,
          gestureHandling: "greedy",
        }}
      >
        <DrawingManager
          onLoad={onDrawingManagerLoad}
          onPolygonComplete={onPolygonComplete}
          options={{
            drawingControl: false,
            polygonOptions: {
              fillColor: "#3B82F6",
              fillOpacity: 0.5,
              strokeColor: "#2563EB",
              strokeOpacity: 1,
              strokeWeight: 2,
              clickable: true,
              editable: true,
              zIndex: 1,
            },
          }}
        />

        {/* Render saved polygons */}
        {polygons.map((polygon) => (
          <Polygon
            key={polygon.id}
            paths={polygon.paths}
            options={polygon.options}
            onLoad={(polygonInstance) =>
              onPolygonLoad(polygonInstance, polygon.id)
            }
            onClick={() => onPolygonClick(polygon.id)}
          />
        ))}
      </GoogleMap>

      {/* Controls */}
      <div className="position-absolute top-0 start-0 m-6 z-10 d-flex flex-column gap-2">
        {!isDrawing && !isEditing && (
          <Button
            onClick={startDrawing}
            className="d-flex align-items-center gap-2"
            variant="primary"
          >
            <Square size={16} />
            Mark Geofence
          </Button>
        )}

        {isDrawing && (
          <Button
            onClick={cancelDrawing}
            className="d-flex align-items-center gap-2"
            variant="danger"
          >
            <X size={16} />
            Cancel Drawing
          </Button>
        )}

        {isEditing && (
          <div className="d-flex flex-column gap-2">
            <Button
              onClick={saveEditing}
              className="d-flex align-items-center gap-2"
              variant="primary"
            >
              <Save size={16} />
              Save Changes
            </Button>
            <Button
              onClick={cancelEditing}
              className="d-flex align-items-center gap-2"
              variant="outline-secondary"
            >
              <X size={16} />
              Cancel Editing
            </Button>
          </div>
        )}
      </div>

      {/* Polygon List */}
      {polygons.length > 0 && !isDrawing && (
        <div
          className="position-absolute top-0 end-0 m-3 z-10 bg-white p-3 rounded shadow-sm"
          style={{ maxWidth: "200px" }}
        >
          <h3 className="font-weight-medium mb-2">
            Geofences ({polygons.length})
          </h3>
          <ul className="list-unstyled mb-0">
            {polygons.map((polygon) => (
              <li
                key={polygon.id}
                className="d-flex align-items-center justify-content-between mb-2"
              >
                <span className="text-truncate small">
                  {polygon.id.replace("polygon-", "Area ")}
                </span>
                <div className="d-flex align-items-center gap-1">
                  <Button
                    onClick={() => startEditing(polygon.id)}
                    variant="link"
                    size="sm"
                    className="p-1"
                    disabled={isEditing}
                  >
                    <Edit size={14} />
                  </Button>
                  <Button
                    onClick={() => deletePolygon(polygon.id)}
                    variant="link"
                    size="sm"
                    className="p-1 text-danger"
                    disabled={isEditing && selectedPolygon === polygon.id}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
