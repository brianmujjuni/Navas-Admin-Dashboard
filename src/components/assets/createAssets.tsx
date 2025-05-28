import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { getCookie } from "../../services/UserService";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { createAsset } from "../../services/AssetsService";

interface createAssets {
  isModalOpen: boolean;
  onClose: () => void;
}

const formSchema = z.object({
  assetModal: z.string().min(1, "Asset Modal is required"),
  unitVendor: z.string().min(1, "Unit Vendor is required"),
  unitImei: z.string().min(1, "Unit IMEI is required"),
  client: z.string().min(1, "Client name is required"),
  serviceProvider: z.string().min(1, "Service provider is required"),
});

type FormData = z.infer<typeof formSchema>;
export default function createAssets({ isModalOpen, onClose }: createAssets) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      assetModal: "",
      unitVendor: "",
      unitImei: "",
      client: "MzE1MTA0NzM2NDA3NDU5ODkx",
      serviceProvider: getCookie("_stl_ggl_ctp") || "",
    },
  });

  const promptAssetCreation = async (data: FormData) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
    }).then(async (result) => {
      if (result.isConfirmed) {
        await onSubmit(data);
      }
    });
  };

  const onSubmit = async (data: FormData) => {
    try {
      const response = await createAsset(
        data.assetModal,
        data.unitVendor,
        data.unitImei,
        data.client,
        data.serviceProvider
      );
      if (response) {
        toast("successfuly created asset", { type: "success" });
        clearForm();
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `${(error as Error).message || "An unknown error occurred"}`,
        icon: "error",
      });
    }
  };
  
  const clearForm = () => {
    reset({
      assetModal: "",
      unitVendor: "",
      unitImei: "",
      client: "MzE1MTA0NzM2NDA3NDU5ODkx",
      serviceProvider: getCookie("_stl_ggl_ctp") || "",
    });
  };

  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Create Asset</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="mb-3">
          <Form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(promptAssetCreation)(e);
            }}
          >
            <Row md={12}>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Asset Modal</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Asset Modal"
                    required
                    isInvalid={!!errors.assetModal}
                    {...register("assetModal")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.assetModal?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Unit Vendor</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Unit Vendor"
                    required
                    isInvalid={!!errors.unitVendor}
                    {...register("unitVendor")} 
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.unitVendor?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Unit IMEI</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Unit IMEI"
                    required
                    isInvalid={!!errors.unitImei}
                    {...register("unitImei")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.unitImei?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Client</Form.Label>
                  <Form.Control
                  
                    type="text"
                    placeholder="Client"
                    required
                    isInvalid={!!errors.client}
                    {...register("client")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.client?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="mt-3">
              <Col md={12}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Service Provider</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Service Provider"
                    disabled
                    required
                    value={getCookie("_stl_ggl_ctp") || ""}
                    isInvalid={!!errors.serviceProvider}
                    {...register("serviceProvider")}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col className="d-flex justify-content-end">
                <Button className="m-2 p-2" onClick={onClose}>  {/* Added onClick handler */}
                  Close
                </Button>
                <Button type="submit" className="m-2 p-2" disabled={!isValid}>
                  Submit
                </Button>
              </Col>
            </Row>
          </Form>
        </div>
      </Modal.Body>
    </Modal>
  );
}