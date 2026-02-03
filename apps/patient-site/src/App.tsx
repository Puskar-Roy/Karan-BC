import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { ThemeProvider } from "./components/theme-provider";
import { PatientProvider } from "./context/PatientContext";
import Layout from "./components/layout/Layout";
import Dashboard from "./components/pages/Dashboard";
import Prescription from "./components/pages/Prescription";
import Schedule from "./components/pages/Schedule";
import History from "./components/pages/History";
import TestResult from "./components/pages/TestResult";
import TalkDoctor from "./components/pages/TalkDoctor";
import Settings from "./components/pages/Settings";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import Meeting from "./components/meet/Meeting";
import { useAuthContext } from "./components/hooks/useAuthContext";
function App() {
  const { state } = useAuthContext();
  return (
    <ThemeProvider defaultTheme="light">
      <PatientProvider>
        <Router>
          <Routes>
            <Route
              path="/login"
              element={
                !state.user?.data.token ? <Login /> : <Navigate to="/" />
              }
            />
            <Route
              path="/register"
              element={
                !state.user?.data.token ? <Register /> : <Navigate to="/" />
              }
            />
            <Route path="/meets" element={<Meeting />} />
            <Route
              path="/"
              element={
                state.user?.data.token ? <Layout /> : <Navigate to="/login" />
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="prescription" element={<Prescription />} />
              <Route path="schedule" element={<Schedule />} />
              <Route path="history" element={<History />} />
              <Route path="test-result" element={<TestResult />} />
              <Route path="talk" element={<TalkDoctor />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
          <Toaster />
        </Router>
      </PatientProvider>
    </ThemeProvider>
  );
}

export default App;
