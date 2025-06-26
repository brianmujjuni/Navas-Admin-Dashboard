import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";
import { useCallback, useState } from "react";
import { createGroup } from "../../services/GroupService";
import { toast } from "react-toastify";

export default function Groups() {
  const [groupName, setGroupName] = useState("");

  const handleSaveGroup = useCallback(async () => {
    try {
      const response = await createGroup(groupName);
      if (response) {
        toast.success("Group created successfully!");
      }
    } catch (error) {
      if (typeof error === "object" && error !== null && "message" in error) {
        toast.error(`Error: ${(error as any).message}`);
      } else {
        toast.error("An unexpected error occurred while creating the group.");
      }
    }
  }, [groupName]);

  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header />
      <SearchSystem />
      <NavigationBar />
      <Container fluid>
        <h1 className="mt-4">Groups Management</h1>
        <p>Manage your groups here.</p>
        <Row>
          <div className="col-md-6">
            <Card className="shadow-sm">
              <Card.Body className="card-body">
                <Form.Group as={Row}>
                  <Form.Label column md={3}>
                    <b>Group Name</b>
                  </Form.Label>
                  <Col md={9}>
                    <Form.Control
                      type="text"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                    />
                  </Col>
                  <div className="d-flex justify-content-end">
                    <Button variant="primary" onClick={handleSaveGroup}>
                      Save Group
                    </Button>
                  </div>
                </Form.Group>
              </Card.Body>
            </Card>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <p>Groups management content goes here.</p>
                {/* Add your groups management components or content here */}
              </div>
            </div>
          </div>
        </Row>
      </Container>
    </div>
  );
}
