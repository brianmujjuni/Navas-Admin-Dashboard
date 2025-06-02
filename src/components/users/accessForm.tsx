<<<<<<< HEAD
import { useState } from "react";

import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import  InputGroup  from "react-bootstrap";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";
import { FaSearch } from "react-icons/fa";

export default function AccessForm() {
  const [validated, setValidated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event: any) => {
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }

    setValidated(true);
  };
  return (
    <Form noValidate validated={validated} onSubmit={handleSubmit}>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="floatingInput"
            label="Email address"
            className="mb-1"
          >
            <Form.Control placeholder="First name" type="text" required />
=======

import { blockAccount, createUser, getCookie } from "../../services/UserService";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";
import Input from "../global/Input";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const AccountType = {
  CLIENT: "client",
  SERVICE_PROVIDER: "service_provider",
  INHOUSE: "inhouse",
};

const AccountRoles = {
  user: "User",
  admin: "Admin",
  bo1_user: "Bo1 User",
  bo1_admin: "Bo1 Admin",
  bo_level_support: "Bo Level Support",
  super_admin: "Super Admin",
};

// Map enum values to labels
const accountTypeLabels = {
  [AccountType.CLIENT]: "Client Account",
  [AccountType.SERVICE_PROVIDER]: "Service Provider",
  [AccountType.INHOUSE]: "In House Account",
};

const accountRoleLabels = {
  [AccountRoles.user]: "User",
  [AccountRoles.admin]: "Admin",
  [AccountRoles.bo1_user]: "Bo1 User",
  [AccountRoles.bo1_admin]: "Bo1 Admin",
  [AccountRoles.bo_level_support]: "Bo Level Support",
  [AccountRoles.super_admin]: "Super Admin",
};

// Define Zod schema
const formSchema = z.object({
  email: z.string().email("Invalid email address"),
  accountName: z.string().min(1, "Account name is required"),
  userName: z.string().min(1, "Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Confirm password must be at least 8 characters"),
  assignedRole: z.string().min(1, "Role is required"),
  rootAccount: z.string().min(1, "Root account is required"),
  accountType: z.string().min(1, "Account type is required"),
  author: z.string().min(1, "Author is required"),
  billingType: z.string().min(1, "Billing type is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof formSchema>;

export default function AccessForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const promptUserCreation = async (data: FormData)=>{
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
        await onSubmit(data);
      }
    });
  }
  const onSubmit = async (data: FormData) => {
    try {
      
      const response = await createUser(
        data.accountName,
        data.userName,
        data.accountType,
        data.assignedRole,
        data.email,
        data.confirmPassword,
        data.rootAccount,
        data.author,
        data.billingType
      );
      toast("successfuly created user", { type: "success" })
      clearForm(data)
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `${(error as Error).message || "An unknown error occurred"}`,
        icon: "error",
      });
    }
  };

  const clearForm = (data: any)=>{
    data.accountName ="",
        data.userName ="",
        data.accountType ="",
        data.assignedRole ="",
        data.email = "",
        data.confirmPassword = "",
        data.rootAccount ="",
        data.author = "",
        data.billingType = ""
  }

 
  return (
    <Form noValidate onSubmit={(e) => { e.preventDefault(); handleSubmit((data) => promptUserCreation(data))(e); }}>
      <Row className="mb-3">
        <Col>
          <FloatingLabel controlId="floatingInput" label="Email address" className="mb-1">
            <Form.Control
              placeholder="Email Address"
              type="email"
              isInvalid={!!errors.email}
              {...register("email")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
>>>>>>> repo-b/mvpGeofence
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
<<<<<<< HEAD
          <FloatingLabel
            controlId="floatingPassword"
            label="Password"
            className="mb-1"
          >
            <Form.Control type="password" placeholder="Password" />
           
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="floatingPasswordConfirm"
            label="Confirm Password"
            className="mb-1"
          >
            <Form.Control type="password" placeholder="Confirm Password" />
=======
          <FloatingLabel controlId="floatingPassword" label="Account Name" className="mb-1">
            <Form.Control
              type="text"
              placeholder="Account Name"
              isInvalid={!!errors.accountName}
              {...register("accountName")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.accountName?.message}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel controlId="floatingPasswordConfirm" label="User Name" className="mb-1">
            <Form.Control
              type="text"
              placeholder="User Name"
              isInvalid={!!errors.userName}
              {...register("userName")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.userName?.message}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col>
          <FloatingLabel controlId="floatingPassword" label="Password" className="mb-1">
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
          <FloatingLabel controlId="floatingConfirmPassword" label="Confirm Password" className="mb-1">
            <Form.Control
              type="password"
              placeholder="Confirm Password"
              isInvalid={!!errors.confirmPassword}
              {...register("confirmPassword")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.confirmPassword?.message}
            </Form.Control.Feedback>
>>>>>>> repo-b/mvpGeofence
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
<<<<<<< HEAD
          <FloatingLabel
            controlId="hostMask"
            label="Host Mask"
            className="mb-1"
          >
            <Form.Control placeholder="Host Mask" type="text" />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel controlId="creator" label="Creator" className="mb-1">
            <Form.Select aria-label="Creator">
              <option>Mujjuni Brian</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel controlId="acoount" label="Account" className="mb-1">
            <Form.Control placeholder="Account" type="text" />
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel
            controlId="units"
            label="Measurement Units"
            className="mb-1"
          >
            <Form.Select aria-label="Creator">
              <option>Metric</option>
              <option>U.S.</option>
              <option>Imperial</option>
              <option>Metric with gallons</option>
            </Form.Select>
=======
          <FloatingLabel controlId="account_type" label="Account Type" className="mb-1">
            <Form.Select
              aria-label="Account Type"
              isInvalid={!!errors.accountType}
              {...register("accountType")}
            >
              {Object.entries(accountTypeLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.accountType?.message}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Col>

        <Col>
          <FloatingLabel controlId="assinged_role" label="Assigned Role" className="mb-1">
            <Form.Select
              aria-label="Assigned Role"
              isInvalid={!!errors.assignedRole}
              {...register("assignedRole")}
            >
              {Object.entries(accountRoleLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.assignedRole?.message}
            </Form.Control.Feedback>
>>>>>>> repo-b/mvpGeofence
          </FloatingLabel>
        </Col>
      </Row>
      <Row className="mb-3">
        <Col>
<<<<<<< HEAD
          <Form.Check
            required
            label="Can create objects"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Can change password"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Can send sms"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Enabled"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
        <Col>
          <Form.Check
            required
            label="Can change settings"
            feedback="You must agree before submitting."
            feedbackType="invalid"
          />
        </Col>
      </Row>
      <Row>
        <Col className="d-flex justify-content-end">
          <Button type="submit" className="m-2 p-2">
=======
          <FloatingLabel controlId="root_account" label="Root Account" className="mb-1">
            <Form.Control
              placeholder="Root Account"
              type="text"
              value={getCookie("_stl_ggl_ctp") || ""}
              disabled
              isInvalid={!!errors.rootAccount}
              {...register("rootAccount")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.rootAccount?.message}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Col>

        <Col>

          <FloatingLabel controlId="author" label="Author" className="mb-1">
            <Form.Control
              placeholder="Author"
              type="text"
              hidden
              value={getCookie("_stl_ggl_ctc") || ""}
              disabled
              isInvalid={!!errors.author}
              {...register("author")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.author?.message}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Col>
        <Col>
          <FloatingLabel controlId="billing_type" label="Billing Type" className="mb-1">
            <Form.Select
              aria-label="Billing Type"
              isInvalid={!!errors.billingType}
              {...register("billingType")}
            >
              <option value="per_month">Per Month</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.billingType?.message}
            </Form.Control.Feedback>
          </FloatingLabel>
        </Col>
      </Row>

      <Row>
        <Col className="d-flex justify-content-end">
          <Button
            type="submit"
            className="m-2 p-2"
            disabled={!isValid}
          >
>>>>>>> repo-b/mvpGeofence
            Submit
          </Button>
          <Button className="m-2 p-2">Close</Button>
        </Col>
      </Row>
    </Form>
  );
}
<<<<<<< HEAD
=======
// const getCookie = (name: string) => {
//   const cookies = document.cookie.split("; ");
//   const cookie = cookies.find((row) => row.startsWith(`${name}=`));
//   return cookie ? cookie.substring(name.length + 1) : null;
// };
// let accountRoot = getCookie['_stl_ggl_ctp'];
// Eric
// 12:48 PM
// {accountRoot}
// Eric
// 12:49 PM
// let accountRoot = getCookie['_stl_ggl_ctp'];
// let authorID = getCookie['_stl_ggl_ctc'];
// {authorID}
// {accountRoot}
>>>>>>> repo-b/mvpGeofence
