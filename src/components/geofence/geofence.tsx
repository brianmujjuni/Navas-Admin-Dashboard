// import "./assets/dash-assets/css/map.css";
// import "../../assets/dash-assets/map.css"
import SearchSystem from "../../search_system";
import Header from "../../header";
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
import { useCallback, useState } from "react";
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
  const [isLoading, setIsLoading] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);

  const getGeofences = useCallback((polygons: any[]) => {
    // console.log("Saved polygons:", polygons[0].paths);
    const convertedData = polygons[0].paths.map(
      (point: { lat: number; lng: number }) => [point.lng, point.lat]
    );

    setGeofences(convertedData);
  }, []);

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
                    <GeofenceTable />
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
                  />
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default Geofence;
