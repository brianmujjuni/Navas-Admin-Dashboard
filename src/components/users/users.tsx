import { useState } from "react";
import Header from "../../header";
import SearchSystem from "../../search_system";
import NavigationBar from "../../navbar";

import {
  Badge,
  Button,
  Card,
  Col,
  Container,
  Image,
  Form,
  InputGroup,
  Offcanvas,
  Row,
  Table,
} from "react-bootstrap";
import UserTabs from "./userTabs";
import { FaPlus, FaPlusCircle, FaSortAmountDown } from "react-icons/fa";
import FilterInput from "../global/FilterInput";
import { FaFileExport } from "react-icons/fa6";

// Sample employee data
const employees = [
  {
    id: 1,
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    name: 'John Doe',
    email: 'john.doe@example.com',
    status: 'Active',
    phone: '(555) 123-4567'
  },
  {
    id: 2,
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    status: 'Inactive',
    phone: '(555) 234-5678'
  },
  {
    id: 3,
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    name: 'Mike Johnson',
    email: 'mike.j@example.com',
    status: 'Active',
    phone: '(555) 345-6789'
  }
];
export default function Users() {
  const [showCreate, setshowCreate] = useState(false);
  const handleUserTabs = () => {
    setshowCreate(!showCreate);
  };
  return (
    <>
      <div className="wrapper">
        <Header />
        <SearchSystem />
        <NavigationBar />
        <Container fluid className="">
          <Row className="mt-4">
            <Col md={3}>
              <h5 className="fs-4">User List</h5>
            </Col>
            <Col md={9} className="d-flex justify-content-end">
              <Button
                variant="primary"
                size="lg"
                onClick={handleUserTabs}
                className="d-flex align-items-center"
              >
                <FaPlusCircle className="me-2" />
                <span>Create New User</span>
              </Button>
            </Col>
          </Row>

          <Card className="mt-1">
            <Card.Body>
              <Row className="mt-4 justify-content-end">
                <Col md={4} className="mb-3 mb-md-0 d-flex justify-content-end">
                  <FilterInput placeholder="Search by name, email, company" />
                </Col>
                <Col
                  md="auto"
                  className="d-flex flex-row flex-wrap justify-content-end"
                >
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="m-1"
                    onClick={(e) => e.preventDefault()}
                  >
                    <FaSortAmountDown size={20} />
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    className="m-1"
                    onClick={(e) => e.preventDefault()}
                  >
                    <FaFileExport size={20} />
                  </Button>
                </Col>
              </Row>
            </Card.Body>
          </Card>
          <Card>
            <Card.Body>
            <Row className="mt-4">
            <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Avatar</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>
                <Image 
                  src={employee.avatar} 
                  roundedCircle 
                  width={50} 
                  height={50}
                  alt={`${employee.name}'s avatar`}
                />
              </td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>
                <Badge
                  bg={employee.status === 'Active' ? 'success' : 'secondary'}
                >
                  {employee.status}
                </Badge>
              </td>
              <td>{employee.phone}</td>
            </tr>
          ))}
        </tbody>
      </Table>
            </Row>
            </Card.Body>
          </Card>
         

          <UserTabs show={showCreate} handleClose={handleUserTabs} />
        </Container>
      </div>
    </>
  );
}
