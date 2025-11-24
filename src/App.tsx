import { Routes, Route, BrowserRouter } from "react-router-dom";
import Dashboard from "./Dashboard";
import Login from "./Login";
import Monitoring from "./components/monitoring/monitoring";
import Tracks from "./tracks";
import UnitsList from "./UnitsManagement";
import Reports from "./Reports";
import Geofence from "./components/geofence/geofence";
import Drivers from "./components/drivers/drivers";
import Users from "./components/users/users";
import Clients from "./components/clients/clients";
import Assets from "./components/assets/assets";
import EventsManagement from "./eventsList";

import SpartanAI from "./spartan-ai";
import PrivateRoute from "./PrivateRoute";
import { ToastContainer } from "react-toastify";
import Groups from "./components/groups/Groups";
import Token from "./components/tokens/index";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="" element={<PrivateRoute/>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/monitoring" element={<Monitoring />} />
          <Route path="/tracks" element={<Tracks />} />
          <Route path="/devices" element={<UnitsList />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/geofence" element={<Geofence />} />
          <Route path="/drivers" element={<Drivers />} />
          <Route path="/user-management" element={<Users />} />
          <Route path="/clients-management" element={<Clients />} />
          <Route path="/assets-management" element={<Assets />} />
          <Route path="/events-management" element={<EventsManagement />} />
          <Route path="/spartan-ai" element={<SpartanAI />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/tokens" element={<Token />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
