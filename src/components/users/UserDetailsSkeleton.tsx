import Modal from "react-bootstrap/Modal";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Button from "react-bootstrap/Button";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function UserDetailsSkeleton(props: any) {
  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title-vcenter">
          <Skeleton width={150} />
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Row className="mb-3">
            <Col>
              <FloatingLabel controlId="floatingInput" label="Email address" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
          </Row>
          
          <Row className="mb-3">
            <Col>
              <FloatingLabel controlId="floatingPassword" label="Account Name" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
            <Col>
              <FloatingLabel controlId="floatingPasswordConfirm" label="User Name" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
          </Row>
          
          <Row className="mb-1">
            <Col md={12}>
              <Skeleton width={150} height={24} />
            </Col>
          </Row>
          
          <Row className="mb-3">
            <Col>
              <FloatingLabel controlId="author" label="Account Type" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
            <Col>
              <FloatingLabel controlId="AssignedRole" label="Assigned Role" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
          </Row>
          
          <Row className="mb-3">
            <Col>
              <FloatingLabel controlId="root_account" label="Root Account" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
            <Col>
              <FloatingLabel controlId="author" label="Author" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
            <Col>
              <FloatingLabel controlId="author" label="Billing Type" className="mb-1">
                <Skeleton height={58} />
              </FloatingLabel>
            </Col>
          </Row>
          
          <Modal.Footer>
            <Skeleton width={80} height={38} />
            <Skeleton width={80} height={38} />
          </Modal.Footer>
        </Form>
      </Modal.Body>
    </Modal>
  );
}