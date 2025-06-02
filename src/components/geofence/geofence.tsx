// import "./assets/dash-assets/css/map.css";
// import "../../assets/dash-assets/map.css"
import SearchSystem from "../../search_system";
import Header from "../../header";
<<<<<<< HEAD
import NavigationBar from "../../navbar"
import TheMap from "../../map";
import { useState } from "react";
import GeofenceTable from "./geofence_table";
import Footer from "../../footer";
import GeofenceGroup from "./geofence_group";



const Geofence = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <div className="page-content">
          <div className="page-container">
            <br />
            <div className="row">
              <div className="col-md-5">
                <div className="card">
                  <div className="card-body">
                    <div className="row">
                      {/* tabs start here */}
                      <div className="col-md-12 gap-2">
                        <div className="d-flex flex-row mb-3 justify-content-around">
                          <div className="btn-group btn-group-lg">
                            <a
                              href="#"
                              className={`btn btn-primary aria-current="page" ${
                                activeTab === "tab1" ? "active" : ""
                              }`}
                              onClick={() => setActiveTab("tab1")}
                            >
                              Geofence
                            </a>
                            <a
                              href="#"
                              className={`btn btn-primary aria-current="page" ${
                                activeTab === "tab2" ? "active" : ""
                              }`}
                              onClick={() => setActiveTab("tab2")}
                            >
                              Group
                            </a>
                          </div>
                        </div>
                      </div>
                      {/* tabs end here */}
                      { activeTab === "tab1" ? (
                      
                      <div className="row">
                        <div className="col-md-12">
                          <form className="row gy-2 gx-3 align-items-center ">
                            <div className="col-md-1">
                              <div className="form-check">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  id="autoSizingCheck"
                                ></input>
                              </div>
                            </div>
                            <div className="col-md-2">
                              <button type="button" className="btn btn-light">
                                New
                              </button>
                            </div>
                            <div className="col-md-1 pm-1">
                              <button type="button" className="btn btn-light">
                                A
                              </button>
                            </div>
                            <div className="col-md-4">
                              <label
                                className="visually-hidden"
                                htmlFor="autoSizingSelect"
                              >
                                Preference
                              </label>
                              <select
                                className="form-select"
                                id="autoSizingSelect"
                              >
                                <option selected>Choose...</option>
                                <option value="1">One</option>
                                <option value="2">Two</option>
                                <option value="3">Three</option>
                              </select>
                            </div>
                            <div className="col-md-4">
                              <label className="visually-hidden">Name</label>
                              <input
                                type="text"
                                className="form-control"
                                id="autoSizingInput"
                                placeholder="search"
                              ></input>
                            </div>
                          </form>
                        </div>
                        {/* geofence list */}
                        <div className="col-md-12">
                          <div className="card">
                            <div className="card-body">
                              <GeofenceTable />
                            </div>
                          </div>
                        </div>
                      </div>
                   
                    ): (<GeofenceGroup/>)}
                    </div>
                  </div>
                </div>
              </div>

              <TheMap></TheMap>
            </div>
          </div>
          <Footer />
        </div>
=======
import NavigationBar from "../../navbar";
import GeofenceTable from "./geofence_table";
import Footer from "../../footer";

import { GoogleMapPolygonDrawer } from "./geofenceMap";
import {
  Button,
  Card,
  Col,
  Container,
  FloatingLabel,
  Row,
} from "react-bootstrap";
import Form from "react-bootstrap/Form";
import { useCallback, useEffect, useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createGeofence } from "../../services/GeofenceServices";
import { getCookie } from "../../services/UserService";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
const Geofence = () => {
  const defaultCenter = { lat: 0.3152, lng: 32.5816 };
  const defaultZoom = 12;
  // const [geofenceName, setGeofenceName] = useState("");
  // const [geofenceDescription, setGeofenceDescription] = useState("");
  const [geofences, setGeofences] = useState<any[]>([]);
  const [fetchedGeofences, setFetchedGeofences] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [geofencesToDraw, setGeofencesToDraw] = useState<any[]>([]);

  ///
  interface GeoZone {
    date_created: string;
    geozone_description: string;
    geozone_name: string;
    geozone_owner: string;
    geozone_owner_name: string;
    geozone_points: string; // Raw string from server
    geozone_uid: string;
  }
  interface ParsedGeoZone extends Omit<GeoZone, "geozone_points"> {
    geozone_points: [number, number][]; // Parsed array of coordinates
  }
  ////
  const apiPolygonData: [number, number][] = [
    [32.566226751393096, 0.2651857928114611],
    [32.594722539967314, 0.2850982828396551],
    [32.56142023283841, 0.31084714095645505],
    [32.54494074065091, 0.27273881017109947],
    [32.568973333424346, 0.2662157499984231],
  ];

  const getGeofences = useCallback((polygons: any[]) => {
    // console.log("Saved polygons:", polygons[0].paths);
    const convertedData = polygons[0].paths.map(
      (point: { lat: number; lng: number }) => [point.lng, point.lat]
    );

    setGeofences(convertedData);
  }, []);

  ////
  const handleIsDrawing = useCallback((isDrawing: boolean) => {
    console.log("Drawing state changed:", isDrawing);
    setIsDrawing(isDrawing);
  }, []);

  const formSchema = z.object({
    geofenceName: z.string().min(1, "Geofence name is required"),
    geofenceDescription: z.string().min(1, "Description is required"),
  });
  type FormData = z.infer<typeof formSchema>;
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });
  /////

  const saveGeofence = async (data: FormData) => {
    setIsLoading(true);
    try {
      const geofenceOwner = getCookie("_stl_ggl_ctc");
      const response = await createGeofence(
        data.geofenceName,
        data.geofenceDescription,
        geofences,
        String(geofenceOwner ?? "")
      );
      if (response) {
        console.log("Geofence created successfully", response);
        toast("Geofence created successfully", { type: "success" });
      }
    } catch (error) {
      console.error("Error creating geofence:", error);
      Swal.fire({
        title: "Error",
        text: `${(error as Error).message || "An unknown error occurred"}`,
        icon: "error",
      });
    } finally {
      setGeofences([]);
      setIsLoading(false);
      setIsDrawing(false);
    }
  };
  ////
  const handleServerGeofences = useCallback(async (geofences: GeoZone[]) => {
    const parseGeoPoints = (pointsString: string): [number, number][] => {
      try {
        const parsed = JSON.parse(pointsString);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    };

    const parsedGeofences: ParsedGeoZone[] = geofences.map((zone) => ({
      ...zone,
      geozone_points: parseGeoPoints(zone.geozone_points || "[]"),
    }));

    setFetchedGeofences(parsedGeofences);
  }, []);

  useEffect(() => {
    setGeofencesToDraw(
      fetchedGeofences.map((geofence) => geofence.geozone_points)
    );
    console.log("....", geofencesToDraw[0]);
  }, [fetchedGeofences]);

  // console.log("Fetched:", fetchedGeofences);

  // useCallback(() => {
  //   fetchedGeofences.map((geofence) => {
  //   console.log("Fetched geofence:", geofence.geozone_name);
  //   console.log("Fetched geofence points:", geofence.geozone_points);
  //   const convertedData = geofence.geozone_points.map(
  //     (point: [number, number]) => [point[1], point[0]]
  //   );
  //   setGeofences(convertedData);
  //   console.log("Converted geofence points:", convertedData);
  //   return convertedData;
  // });

  // },[fetchedGeofences]);

  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid>
          <Row md={12} className="justify-content-center mt-2">
            {isDrawing ? (
              <Col md={5}>
                <Card>
                  <Card.Body>
                    <Row className="mb-3">
                      <Form
                        noValidate
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSubmit((data) => saveGeofence(data))(e);
                        }}
                      >
                        <FloatingLabel
                          controlId="floatingInput"
                          label="Geofence Name"
                          className="mb-3"
                        >
                          <Form.Control
                            placeholder="Email Address"
                            type="text"
                            isInvalid={!!errors.geofenceName}
                            {...register("geofenceName")}
                          />
                          <Form.Control.Feedback type="invalid">
                            {errors.geofenceName?.message}
                          </Form.Control.Feedback>
                        </FloatingLabel>
                        <div className="mb-3">
                          <FloatingLabel
                            controlId="floatingPasswordConfirm"
                            label="Geofence Description"
                            className="mb-1"
                          >
                            <Form.Control
                              as="textarea" // This converts it to a textarea
                              placeholder="Geofence Description"
                              isInvalid={!!errors.geofenceDescription}
                              {...register("geofenceDescription")}
                              style={{ height: "60px" }} // Optional: set a fixed height
                            />
                            <Form.Control.Feedback type="invalid">
                              {errors.geofenceDescription?.message}
                            </Form.Control.Feedback>
                          </FloatingLabel>
                        </div>
                        <Button
                          type="submit"
                          className="m-2 p-2 float-end"
                          disabled={!isValid}
                        >
                          {isLoading ? "Saving..." : "Save Geofence"}
                        </Button>
                      </Form>
                    </Row>
                  </Card.Body>
                </Card>
              </Col>
            ) : (
              <Col md={5}>
                <Card>
                  <Card.Body>
                    <GeofenceTable
                      handleServerGeofences={handleServerGeofences}
                    />
                  </Card.Body>
                </Card>
              </Col>
            )}

            <Col md={7}>
              <Card style={{ height: "100vh", position: "relative" }}>
                <Card.Body>
                  <GoogleMapPolygonDrawer
                    apiKey="AIzaSyC9YFU43z_0g_v_Qc29ulCWpsRdBUK2XAU"
                    defaultCenter={defaultCenter}
                    defaultZoom={defaultZoom}
                    onPolygonsChange={getGeofences}
                    handleIsDrawing={handleIsDrawing}
                    initialPolygonData={geofencesToDraw[0]}
                  />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
        <Footer />
>>>>>>> repo-b/mvpGeofence
      </div>
    </>
  );
};

export default Geofence;
