import React from "react";
import Header from "../../header";
import SearchSystem from "../../search_system";
import NavigationBar from "../../navbar";
import TheMap from "../../map";
import { Button, Form, InputGroup } from "react-bootstrap";

export default function Users() {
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
                     <Button variant="primary" size="sm">
                        New
                      </Button>
                     </div>
                      <div className="col-md-8">
                      <InputGroup className="mb-3">
                        <InputGroup.Text id="basic-addon1">@</InputGroup.Text>
                        <Form.Control
                          placeholder="Username"
                          aria-label="Username"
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
