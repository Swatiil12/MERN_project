import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SelectCollege from "./pages/SelectCollege";
import Preferences from "./pages/Preferences";
import Accommodations from "./pages/Accommodations";

// Owner pages
import OwnerDashboard from "./pages/OwnerDashboard";
import AddProperty from "./pages/AddProperty";
import MyProperties from "./pages/MyProperties";
import Enquiries from "./pages/Enquiries";

function App() {
  return (
    <Routes>
      {/* Student Pages */}
      <Route path="/" element={<Home />} />

      <Route path="/register" element={<Register />} />

      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<Dashboard />} />

      <Route
        path="/select-college"
        element={<SelectCollege />}
      />

      <Route
        path="/preferences"
        element={<Preferences />}
      />

      <Route
        path="/accommodations"
        element={<Accommodations />}
      />

      {/* Owner Pages */}
      <Route
        path="/owner-dashboard"
        element={<OwnerDashboard />}
      />

      <Route
        path="/add-property"
        element={<AddProperty />}
      />

      <Route
        path="/my-properties"
        element={<MyProperties />}
      />

      <Route
        path="/enquiries"
        element={<Enquiries />}
      />
    </Routes>
  );
}

export default App;