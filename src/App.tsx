import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PortalShell from "./shell/PortalShell";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PortalShell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/reports" element={<Navigate to="/sanitation/reports" replace />} />
          <Route path="*" element={<ModulePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
