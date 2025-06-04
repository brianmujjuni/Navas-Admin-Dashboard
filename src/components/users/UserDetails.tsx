import Modal from "react-bootstrap/Modal";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  fetchSingleUser,
  updateUserPassword,
} from "../../services/UserService";
import { toast } from "react-toastify";
import UserDetailsSkeleton from "./UserDetailsSkeleton";
import { Spinner } from "react-bootstrap";

const formSchema = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters long"),
    confirmPassword: z
      .string()
      .min(8, "Confirm Password must be at least 8 characters long"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
  });
type FormData = z.infer<typeof formSchema>;

export default function UserDetails(props: any) {
  const [enablePassword, setEnablePassword] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });
  const promptPasswordUpdate = async (data: FormData) => {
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
        Swal.fire({
          title: "Added",
          text: "User has been created.",
          icon: "success",
        });
        await handlePasswordUpdate(data);
      }
      if (result.isDismissed) {
        Swal.fire({
          title: "Cancelled",
          text: "User creation has been cancelled.",
          icon: "error",
        });
      }
    });
  };
  const handlePasswordUpdate = async (data: FormData) => {
    try {
      setUpdating(true);
      const response = await updateUserPassword(
        props?.userId,
        data.confirmPassword
      );
      if (response) {
        Swal.fire({
          title: "Success",
          text: "Password updated successfully",
          icon: "success",
        });
        reset(); // Reset form fields
        setEnablePassword(false); // Disable password fields
        props.onHide();
      }
      props.onHide();
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `${(error as Error).message}`,
        icon: "error",
      });
    } finally {
      setUpdating(false);
    }
  };
  useEffect(() => {
    const response = async () => {
      try {
        setLoading(true); //
        const data = await fetchSingleUser(props?.userId);
        if (data) {
          setUser(data);
        }
      } catch (error) {
        toast(`${(error as Error).message}`, {
          type: "error",
          position: "top-right",
          autoClose: 2000,
        });
      } finally {
        setLoading(false);
      }
    };
    response();
  }, [props.account_uid]);

  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          User Details
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit((data) => promptPasswordUpdate(data))(e);
          }}
        >
          <Row className="mb-3">
            <Col>
              <FloatingLabel
                controlId="floatingInput"
                label="Email address"
                className="mb-1"
              >
                <Form.Control
                  placeholder="Email Address"
                  type="email"
                  value={user?.email}
                  disabled
                />
              </FloatingLabel>
            </Col>
          </Row>
          <Row className="mb-3">
            <Col>
              <FloatingLabel
                controlId="floatingPassword"
                label="Account Name"
                className="mb-1"
              >
                <Form.Control
                  type="text"
                  placeholder="Account Name"
                  value={user?.account_name}
                  disabled
                />
              </FloatingLabel>
            </Col>
            <Col>
              <FloatingLabel
                controlId="floatingPasswordConfirm"
                label="User Name"
                className="mb-1"
              >
                <Form.Control
                  type="text"
                  placeholder="User Name"
                  value={user?.username}
                  disabled
                />
              </FloatingLabel>
            </Col>
          </Row>
          <Row className="mb-1">
            <Col md={12}>
              <Form.Check // prettier-ignore
                type="switch"
                id="custom-switch"
                label="Change Password"
                onClick={() => {
                  setEnablePassword(!enablePassword);
                }}
                checked={enablePassword}
              />
            </Col>
          </Row>
          <Row className="mb-3">
            {enablePassword ? (
              <>
                <Col>
                  <FloatingLabel
                    controlId="floatingPassword"
                    label="Password"
                    className="mb-1"
                  >
                    <Form.Control
                      type="password"
                      placeholder="Password"
                      isInvalid={!!errors.password}
                      {...register("password")}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.password?.message}
                    </Form.Control.Feedback>
                  </FloatingLabel>
                </Col>
                <Col>
                  <FloatingLabel
                    controlId="floatingConfirmPassword"
                    label="Confirm Password"
                    className="mb-1"
                  >
                    <Form.Control
                      type="password"
                      placeholder="Confirm Password"
                      isInvalid={!!errors.confirmPassword}
                      {...register("confirmPassword")}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.confirmPassword?.message}
                    </Form.Control.Feedback>
                  </FloatingLabel>
                </Col>
              </>
            ) : (
              ""
            )}
          </Row>
          <Row className="mb-3">
            <Col>
              <FloatingLabel
                controlId="author"
                label="Account Type"
                className="mb-1"
              >
                <Form.Control
                  placeholder="Accont Type"
                  type="text"
                  value={user?.account_type}
                  disabled
                />
              </FloatingLabel>
            </Col>

            <Col>
              <FloatingLabel
                controlId="AssignedRole"
                label="Assigned Role"
                className="mb-1"
              >
                <Form.Control
                  placeholder="Assigned Role"
                  type="text"
                  value={user?.account_role}
                  disabled
                />
              </FloatingLabel>
            </Col>
          </Row>
          <Row className="mb-3">
            <Col>
              <FloatingLabel
                controlId="root_account"
                label="Root Account"
                className="mb-1"
              >
                <Form.Control
                  placeholder="Root Account"
                  type="text"
                  value={user?.primary_account}
                  disabled
                />
              </FloatingLabel>
            </Col>

            <Col>
              <FloatingLabel controlId="author" label="Author" className="mb-1">
                <Form.Control
                  placeholder="Author"
                  type="text"
                  value={user?.account_creator}
                  disabled
                />
              </FloatingLabel>
            </Col>
            <Col>
              <FloatingLabel
                controlId="author"
                label="Billing Type"
                className="mb-1"
              >
                <Form.Control
                  placeholder="Author"
                  type="text"
                  value={user?.billing_type}
                  disabled
                />
              </FloatingLabel>
            </Col>
          </Row>

          <Modal.Footer>
            {loading ? (
              <Button variant="primary" disabled>
                <Spinner
                  as="span"
                  animation="grow"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                />
                Loading...
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={enablePassword ? !isValid : false || updating}
              >
                {updating ? (
                  <>
                    <Spinner
                      as="span"
                      animation="grow"
                      size="sm"
                      role="status"
                      aria-hidden="true"
                    />
                    Updating...
                  </>
                ) : (
                  "Save"
                )}
              </Button>
            )}

            <Button onClick={props.onHide}>Close</Button>
          </Modal.Footer>
        </Form>
      </Modal.Body>
    </Modal>
  );
}
