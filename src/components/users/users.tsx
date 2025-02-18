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
      </div>
    </>
  );
}
