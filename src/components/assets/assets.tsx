import { Container } from "react-bootstrap";
import Header from "../../header";
import NavigationBar from "../../navbar";
import SearchSystem from "../../search_system";

export default function assets() {
  return <div className="wrapper d-flex flex-column min-vh-100" >
    <Header/>
    <SearchSystem/>
    <NavigationBar/>
    <Container fluid></Container>
  </div>;
}
