
import { Container, Row } from 'react-bootstrap'
import Header from '../../header'
import NavigationBar from '../../navbar'
import SearchSystem from '../../search_system'

export default function Groups() {
  return (
    <div className="wrapper d-flex flex-column min-vh-100">
      <Header/>
       <SearchSystem />
       <NavigationBar/>
      <Container fluid>
        <h1 className="mt-4">Groups Management</h1>
        <p>Manage your groups here.</p>
       <Row>
          <div className="col-md-6">
            <div className="card">
              <div className="card-body">
                <p>Groups management content goes here.</p>
                {/* Add your groups management components or content here */}
              </div>
            </div>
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
  )
}
