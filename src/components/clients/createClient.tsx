import { Button, Card, Col, Form, Row } from "react-bootstrap";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import { createNewClient } from "../../services/ClientsService";
import { getCookie } from "../../services/UserService";

const formSchema = z.object({
  clientName: z.string().min(1, "Client name is required"),
  clientEmail: z.string().email("Invalid email address"),
  clientOwner: z.string().min(1, "Account name is required"),
});
type FormData = z.infer<typeof formSchema>;

export default function createClient() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: { // Add default values
      clientName: "",
      clientEmail: "",
      clientOwner: getCookie("_stl_ggl_ctp") || "",
    }
  });

  const promptClientCreation = async (data: FormData) => {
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
        // Swal.fire({
        //   title: "Added",
        //   text: "Client has been created.",
        //   icon: "success",
        // });
        await onSubmit(data);
      }
    });
  };

  const onSubmit = async (data: FormData) => {
    try {
      const response = await createNewClient(
        data.clientName,
        data.clientEmail,
        data.clientOwner
      );
      if (response) {
        toast("successfuly created client", { type: "success" });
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
      clientName: "",
      clientEmail: "",
      clientOwner: getCookie("_stl_ggl_ctp") || "",
    });
  };



  return (
    <Form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((data) => promptClientCreation(data))(e);
      }}
    >
      <Card>
        <Card.Body>
          <Card.Header>
            <Card.Title className="">Add New Client</Card.Title>
          </Card.Header>

          <Row className="mt-3">
            <Col>
              <Form.Group controlId="formDeviceName">
                <Form.Label>Client Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Client Name"
                  required
                  isInvalid={!!errors.clientName}
                  {...register("clientName")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.clientName?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col>
              <Form.Group controlId="formDeviceName">
                <Form.Label>Client Email</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Client Email"
                  required
                  isInvalid={!!errors.clientEmail}
                  {...register("clientEmail")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.clientEmail?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Row className="mt-3">
            <Col>
              <Form.Group controlId="formDeviceName">
                <Form.Label>Client Owner</Form.Label>
                <Form.Control
                disabled
                value={getCookie("_stl_ggl_ctp") || ""}
                  type="text"
                  placeholder="Client Owner"
                  required
                  isInvalid={!!errors.clientOwner}
                  {...register("clientOwner")}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.clientOwner?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Card.Footer>
            <Row>
              <Col className="d-flex justify-content-end">
                <Button className="m-2 p-2">Close</Button>
                <Button type="submit" className="m-2 p-2" disabled={!isValid}>
                  Submit
                </Button>
              </Col>
            </Row>
          </Card.Footer>
        </Card.Body>
      </Card>
    </Form>
  );
}
