import {
  blockAccount,
  createUser,
  getCookie,
} from "../../services/UserService";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";
import Swal from "sweetalert2";

import { set, z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useMemo, useState } from "react";
import { getClients } from "../../services/ClientsService";

const isClient = getCookie("_stl_ggl_lvx") === "client";

const AccountType = isClient
  ? {
      CLIENT: "client",
    }
  : {
      CLIENT: "client",
      SERVICE_PROVIDER: "service_provider",
      INHOUSE: "inhouse",
    };

const AccountRoles = {
  user: "user",
  admin: "admin",
  bo1_user: "bo1_userr",
  bo1_admin: "bo1_admin",
  bo_level_support: "bo_level_support",
  super_admin: "super_admin",
};

// Dynamically build labels only for existing account types
const labelMap: Record<string, string> = {
  client: "Client Account",
  service_provider: "Service Provider",
  inhouse: "In House Account",
};

const accountTypeLabels: Record<string, string> = Object.fromEntries(
  Object.values(AccountType).map((type) => [type, labelMap[type] || type])
);

// // Map enum values to labels
// const accountTypeLabels = {
//   [AccountType.CLIENT]: "Client Account",
//   [AccountType.SERVICE_PROVIDER]: "Service Provider",
//   [AccountType.INHOUSE]: "In House Account",
// };

const accountRoleLabels = {
  [AccountRoles.user]: "User",
  [AccountRoles.admin]: "Admin",
  [AccountRoles.bo1_user]: "Bo User",
  [AccountRoles.bo1_admin]: "Bo1 Admin",
  [AccountRoles.bo_level_support]: "Bo Level Support",
  [AccountRoles.super_admin]: "Super Admin",
};

// Define Zod schema
const formSchema = z
  .object({
    email: z.string().email("Invalid email address"),
    accountName: z.string().min(1, "Account name is required"),
    userName: z.string().min(1, "Username is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z
      .string()
      .min(8, "Confirm password must be at least 8 characters"),
    assignedRole: z.string().min(1, "Role is required"),
    rootAccount: z.string().min(1, "Root account is required"),
    accountType: z.string().min(1, "Account type is required"),
    author: z.string().min(1, "Author is required"),
    billingType: z.string().min(1, "Billing type is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type FormData = z.infer<typeof formSchema>;

export default function AccessForm() {
  const [clients, setClients] = useState([]);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
  });

  const promptUserCreation = async (data: FormData) => {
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
  };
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
      toast("successfuly created user", { type: "success" });
      clearForm(data);
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `${(error as Error).message || "An unknown error occurred"}`,
        icon: "error",
      });
    }
  };
  useMemo(() => {
    const fetchClients = async () => {
      try {
        const response = await getClients();
        if (response) {
          setClients(response.data);
        }
      } catch (error) {
        Swal.fire({
          title: "Error",
          text: `${(error as Error).message || "Failed to fetch clients"}`,
          icon: "error",
        });
      }
    };
    fetchClients();
  }, []);

  const clearForm = (data: any) => {
    (data.accountName = ""),
      (data.userName = ""),
      (data.accountType = ""),
      (data.assignedRole = ""),
      (data.email = ""),
      (data.confirmPassword = ""),
      (data.rootAccount = ""),
      (data.author = ""),
      (data.billingType = "");
  };
  const selectedType = watch("accountType");
  const isClientAccount = useMemo(() => {
    return selectedType === AccountType.CLIENT;
  }, [selectedType]);

  return (
    <Form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        handleSubmit((data) => promptUserCreation(data))(e);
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
              isInvalid={!!errors.email}
              {...register("email")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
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
              isInvalid={!!errors.accountName}
              {...register("accountName")}
            />
            <Form.Control.Feedback type="invalid">
              {errors.accountName?.message}
            </Form.Control.Feedback>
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
      </Row>
      <Row className="mb-3">
        <Col>
          <FloatingLabel
            controlId="account_type"
            label="Account Type"
            className="mb-1"
          >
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
          <FloatingLabel
            controlId="assinged_role"
            label="Assigned Role"
            className="mb-1"
          >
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
            {isClientAccount ? (
              <Form.Select
                aria-label="Root Account"
                isInvalid={!!errors.rootAccount}
                {...register("rootAccount")}
              >
                <>
                  <option value="">Select Root Account</option>

                  {clients.map((client: any) => (
                    <option key={client.id} value={client.client_uid}>
                      {client.client_name}
                    </option>
                  ))}
                </>
              </Form.Select>
            ) : (
              <Form.Control
                type="text"
                placeholder="Root Account"
                value={getCookie("_stl_ggl_ctp") || ""}
                disabled
                isInvalid={!!errors.rootAccount}
                {...register("rootAccount")}
              />
            )}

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
          <FloatingLabel
            controlId="billing_type"
            label="Billing Type"
            className="mb-1"
          >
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
          <Button type="submit" className="m-2 p-2" disabled={!isValid}>
            Submit
          </Button>
          <Button className="m-2 p-2">Close</Button>
        </Col>
      </Row>
    </Form>
  );
}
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
