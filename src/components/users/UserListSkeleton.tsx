import React from "react";
import { Card, Placeholder, Row, Table } from "react-bootstrap";

const UserListSkeleton = () => {
  // Number of skeleton rows to show
  const skeletonRows = 5;

  return (
    <Card>
      <Card.Body>
        <Row className="mt-4">
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                {[...Array(10)].map((_, i) => (
                  <th key={`header-${i}`}>
                    <Placeholder as="div" animation="glow">
                      <Placeholder xs={8} />
                    </Placeholder>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...Array(skeletonRows)].map((_, rowIndex) => (
                <tr key={`row-${rowIndex}`}>
                  <td>
                    <Placeholder as="div" animation="glow">
                      <Placeholder
                        xs={12}
                        style={{ width: 50, height: 50, borderRadius: "50%" }}
                      />
                    </Placeholder>
                  </td>
                  {[...Array(9)].map((_, cellIndex) => (
                    <td key={`cell-${rowIndex}-${cellIndex}`}>
                      <Placeholder as="div" animation="glow">
                        <Placeholder xs={12} />
                      </Placeholder>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </Row>
      </Card.Body>
    </Card>
  );
};

export default UserListSkeleton;