import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { getCookie } from "../../../services/UserService";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { saveSimCard } from "../../../services/AssetsService";

interface CreateSimCardProps {
  isModalOpen: boolean;
  onClose: () => void;
}

const formSchema = z.object({
  simCardNumber: z.string().min(1, "Simcard number is required"),
  telecom: z.string().min(1, "Telecom is required"),
  simCardOwner: z.string().min(1, "Simcard owner is required"),
  simCardOwnerParent: z.string().min(1, "Simcard owner parent is required"),
});

type FormData = z.infer<typeof formSchema>;
export default function createSimCard({
  isModalOpen,
  onClose,
}: CreateSimCardProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      simCardNumber: "",
      telecom: "",
      simCardOwner: getCookie("_stl_ggl_ctp") || "",
      simCardOwnerParent: getCookie("_stl_ggl_ctp") || "",
    },
  });

  const promptSimCardCreation = async (data: FormData) => {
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
      const response = await saveSimCard(
        data.telecom,
        data.simCardNumber,
        data.simCardOwner,
        data.simCardOwnerParent
      );

      if (response) {
        toast("successfuly created asset", { type: "success" });
        onClose();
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
      simCardNumber: "",
      telecom: "",
      simCardOwner: "",
      simCardOwnerParent: "",
    });
  };

  return (
    <Modal show={isModalOpen} onHide={onClose} centered size="lg">
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#4b98a0", color: "white" }}
      >
        <Modal.Title>Create Simcard</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="mb-3">
          <Form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit(promptSimCardCreation)(e);
            }}
          >
            <Row md={12} className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Simcard Number</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Simcard Number"
                    required
                    isInvalid={!!errors.simCardNumber}
                    {...register("simCardNumber")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.simCardNumber?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Telecom</Form.Label>
                  <Form.Select
                    aria-label="Select Telecom"
                    required
                    isInvalid={!!errors.telecom}
                    {...register("telecom")}
                  >
                    <option value="">Select Telecom</option>
                    <option value="MTN">MTN</option>
                    <option value="Airtel">Airtel</option>
                    <option value="Glo">Glo</option>
                    <option value="9mobile">9mobile</option>
                    <option value="Other">Other</option>
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.telecom?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row md={12} className="">
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>SimCard Owner</Form.Label>
                  <Form.Control
                    disabled
                    type="text"
                    placeholder="Simcard Owner"
                    required
                    isInvalid={!!errors.simCardOwner}
                    {...register("simCardOwner")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.simCardOwner?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group controlId="formDeviceName">
                  <Form.Label>Simcard Owner Parent</Form.Label>
                  <Form.Control
                    disabled
                    type="text"
                    placeholder="Simcard Owner Parent"
                    required
                    isInvalid={!!errors.simCardOwnerParent}
                    {...register("simCardOwnerParent")}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.simCardOwnerParent?.message}
                  </Form.Control.Feedback>
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col className="d-flex justify-content-end">
                <Button className="m-2 p-2" onClick={onClose}>
                  {" "}
                  {/* Added onClick handler */}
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
