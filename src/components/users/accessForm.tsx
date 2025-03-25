import { useState } from "react";
import { createUser } from "../../services/UserService";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import Input from "../global/Input";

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

export default function AccessForm() {
  const [email, setEmail] = useState("");
  const [accountName, setAccountName] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [assignedRole, setAssignedRole] = useState("");
  const [rootAccount, setRootAccount] = useState("");
  const [accountType, setAccountType] = useState("");
  const [author, setAuthor] = useState("");
  const [billingType, setBillingType] = useState("");
  const [validated, setValidated] = useState(false);

  

  const handleSubmit = async (event: any) => {
    // toast()
    const form = event.currentTarget;
    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    
    const response = await createUser(
      accountName,
      userName,
      accountType,
      assignedRole,
      email,
      confirmPassword,
      rootAccount,
      author,
      billingType
    );
    if (response) {
      console.log(response);
    }
    setValidated(true);
  };
  const toast = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#fcba03",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes,Continue creating account!",
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Added",
          text: "User has been created.",
          icon: "success",
        });
      }
      
    });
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
            <Form.Control
              placeholder="Email Addres"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={accountName}
              required
              onChange={(e) => setAccountName(e.target.value)}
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
              value={userName}
              required
              onChange={(e) => setUserName(e.target.value)}
            />
          </FloatingLabel>
        </Col>
      </Row>

      <Row className="mb-3">
        <Col>
          <Input
            value={password}
            placeholder="Password"
            type="password"
            onChange={(e: any) => setPassword(e.target.value)}
          />
        </Col>
        <Col>
          <Input
            value={confirmPassword}
            placeholder="Confirm Password"
            type="password"
            onChange={(e: any) => setConfirmPassword(e.target.value)}
          />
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
              onChange={(e) => setAccountType(e.target.value)}
            >
              {Object.entries(accountTypeLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Form.Select>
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
              onChange={(e) => {
                setAssignedRole(e.target.value);
              }}
            >
              {Object.entries(accountRoleLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </Form.Select>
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
              required
              value={rootAccount}
              onChange={(e) => setRootAccount(e.target.value)}
            />
          </FloatingLabel>
        </Col>

        <Col>
          <FloatingLabel controlId="author" label="Author" className="mb-1">
            <Form.Control
              placeholder="Author"
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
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
              onChange={(e) => setBillingType(e.target.value)}
            >
              <option value="per_month">Per Month</option>
            </Form.Select>
          </FloatingLabel>
        </Col>
      </Row>

      <Row>
        <Col className="d-flex justify-content-end">
          <Button type="submit" className="m-2 p-2">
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