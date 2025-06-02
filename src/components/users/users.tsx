<<<<<<< HEAD
import { useState } from "react";
import Header from "../../header";
import SearchSystem from "../../search_system";
import NavigationBar from "../../navbar";
import TheMap from "../../map";
import { Button, Form, InputGroup,Offcanvas } from "react-bootstrap";
import UserTabs from "./userTabs";

export default function Users() {
  const [showCreate,setshowCreate] = useState(false)
  const handleUserTabs = ()=>{
    setshowCreate(!showCreate)
  }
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
                    <div className="col-md-12">
                     <div className="row">

                     <div className="col-md-4">
                     <Button variant="primary" size="sm" onClick={handleUserTabs}>
                        New
                      </Button>
                     </div>
                      <div className="col-md-8">
                      <InputGroup className="mb-3">
                        <InputGroup.Text id="basic-addon1">@</InputGroup.Text>
                        <Form.Control
                          placeholder="Search ..."
                          aria-label="Search..."
                          aria-describedby="basic-addon1"
                        />
                      </InputGroup>
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <TheMap />
              <UserTabs show={showCreate} handleClose={handleUserTabs}/>
            </div>
          </div>
        </div>
=======
import { useEffect, useState } from "react";
import Header from "../../header";
import SearchSystem from "../../search_system";
import NavigationBar from "../../navbar";

import {

  Button,
  Card,
  Col,
  Container,

  Row,

  ListGroup,
} from "react-bootstrap";
import UserTabs from "./userTabs";
import { FaPlusCircle, FaSortAmountDown } from "react-icons/fa";
import FilterInput from "../global/FilterInput";
import { FaFileCsv, FaFileExport, FaFilePdf } from "react-icons/fa6";
import { RiFileExcel2Line } from "react-icons/ri";
import { getUsers } from "../../services/UserService";
import UserList from "./UserList";
import Footer from "../../footer";

export default function Users() {
  const [showCreate, setshowCreate] = useState(false);
  const [showExport, setshowExport] = useState(false);
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  const handleUserTabs = () => {
    setshowCreate(!showCreate);
  };
  const handleExport = () => {
    setshowExport(!showExport);
  };

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await getUsers();
        setUsers(response);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);
  return (
    <>
      <div className="wrapper d-flex flex-column min-vh-100">
        <Header />
        <SearchSystem />
        <NavigationBar />

        <Container
          fluid
          className="bg-body-secondary flex-grow-1 d-flex flex-column p-0"
        >
          <div className="p-4">
            <Row className="mt-4">
              <Col md={3}>
                <h5 className="fs-4">User List</h5>
              </Col>
              <Col md={9} className="d-flex justify-content-end">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleUserTabs}
                  className="d-flex align-items-center shadow"
                >
                  <FaPlusCircle className="me-2" />
                  <span>Create New User</span>
                </Button>
              </Col>
            </Row>

            <Card className="mt-1">
              <Card.Body>
                <Row className="justify-content-end">
                  <Col
                    md={9}
                    className="mb-3 mb-md-0 d-flex justify-content-end"
                  >
                    <FilterInput placeholder="Search by name, email, company" />
                  </Col>
                  <Col
                    md="auto"
                    className="d-flex flex-row flex-wrap justify-content-end"
                  >
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="m-1 shadow"
                      onClick={(e) => e.preventDefault()}
                    >
                      <FaSortAmountDown size={20} className="" />
                    </Button>
                    <div className="position-relative shadow">
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="m-1"
                        onClick={() => handleExport()}
                      >
                        <FaFileExport className="fs-18" size={20} />
                        Export
                      </Button>
                      {showExport && (
                        <ListGroup
                          className="position-absolute top-100 start-0 mt-1 rounded text-bg-secondary shadow"
                          style={{ zIndex: 1000, minWidth: "100px" }}
                        >
                          <ListGroup.Item className="list-group-item-action d-flex justify-content-center">
                            <FaFilePdf className="fs-18" size={20} />
                            PDF
                          </ListGroup.Item>
                          <ListGroup.Item className="list-group-item-action d-flex justify-content-center">
                            <RiFileExcel2Line className="fs-18" size={20} />
                            Excel
                          </ListGroup.Item>
                          <ListGroup.Item className="list-group-item-action d-flex justify-content-center">
                            <FaFileCsv className="fs-18" size={20} />
                            Csv
                          </ListGroup.Item>
                        </ListGroup>
                      )}
                    </div>
                  </Col>
                  <hr style={{ height: "9px" }} className="m-2 shadow-md" />
                </Row>
                <Row md={10} className="mt-2">
                  <Col>
                  <UserList users={users} loading={loading} />
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </div>

          <UserTabs show={showCreate} handleClose={handleUserTabs} />
        </Container>

        <Footer />
>>>>>>> repo-b/mvpGeofence
      </div>
    </>
  );
}
