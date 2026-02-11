import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import ProtectedRoute from "./components/ProtectedRoute";

import { ROUTES } from "./constants/routes";

export default function App() {
  return (
      <BrowserRouter>
        <Routes>
          <Route
            path={ROUTES.clientURL.HOME}
            element={
              <Navigate to={ROUTES.clientURL.LOGIN} />
            }
          />

          <Route
            path={ROUTES.clientURL.LOGIN}
            element={<Login />}
          />
          <Route
            path={ROUTES.clientURL.SIGNUP}
            element={<Register />}
          />

          <Route
            path={ROUTES.clientURL.DASHBOARD}
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path={ROUTES.clientURL.TASKS}
            element={
              <ProtectedRoute>
                <Tasks />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
  );
}
