import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation , Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import SettingsPage from "./pages/Settings";
import Payment from "./pages/Payments";
import AppointmentHistory from "./pages/AppointmentHistory";
import Appointments from "./pages/Appointments";
import Prescription from "./pages/Prescription";
import Login from "./auth/Login";
import Upcomingmeets from "./pages/Upcomingmeets";
import Meeting from "./pages/Meeting";
import { useAuthContext } from "./hooks/useAuthContext";
// Add PropsWithChildren type for the Layout component
const Layout: React.FC<React.PropsWithChildren<object>> = ({ children }) => {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const isMeetingPage = location.pathname === "/meets";


  return (
    <div className="w-screen h-screen overflow-hidden flex bg-gray-100 text-gray-800">
      {/* Sidebar */}
      {!isLoginPage && !isMeetingPage &&(
        <div className="w-64 flex min-h-screen shadow-md bg-white">
          <Sidebar />
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6">{children}</main>
    </div>
  );
};

const App: React.FC = () => {
  const { state } = useAuthContext();

  return (
    <Router>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              !state.user?.data.token ? <Navigate to={"/login"} /> : <Dashboard />
            }
          />
          <Route
            path="/history"
            element={
              !state.user?.data.token ? (
                <Navigate to={"/login"} />
              ) : (
                <AppointmentHistory />
              )
            }
          />
          <Route
            path="/settings"
            element={
              !state.user?.data.token ? <Navigate to={"/login"} /> : <SettingsPage />
            }
          />
          <Route
            path="/payment"
            element={
              !state.user?.data.token ? <Navigate to={"/login"} /> : <Payment />
            }
          />
          <Route
            path="/prescription"
            element={
              !state.user?.data.token ? <Navigate to={"/login"} /> : <Prescription />
            }
          />
          <Route
            path="/appointment"
            element={
              !state.user?.data.token ? <Navigate to={"/login"} /> : <Appointments />
            }
          />
          <Route
            path="/login"
            element={state.user?.data.token ? <Navigate to={"/"} /> : <Login />}
          />
          <Route path="/upcoming-meets" element={<Upcomingmeets />} />
          <Route path="/meets" element={<Meeting />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
