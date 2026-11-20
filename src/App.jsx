import { Route, Routes } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

//
import LoginPage from "./pages/LoginPage";
import CreateAccountPage from "./pages/CreateAccountPage";

//
import Overview from "./pages/Dashboard/Overview";
import Usage from "./pages/Dashboard/Usage";
import Bills from "./pages/Dashboard/Bills";
import Profile from "./pages/Dashboard/Profile";

//
import GetHelp from "./pages/GetHelp";

//
import PayBill from "./pages/PayBill";

//
import ManagePlan from "./pages/ManagePlan";

//
import ActivePlan from "./pages/ActivePlan";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/create-account" element={<CreateAccountPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Overview />} />
          <Route path="/overview" element={<Overview />} />
          <Route path="/usage" element={<Usage />} />
          <Route path="/bills" element={<Bills />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/get-help" element={<GetHelp />} />
          <Route path="/payments" element={<PayBill />} />
          <Route path="/manage" element={<ManagePlan />} />
          <Route path="/active-plan" element={<ActivePlan />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;
