import { Routes, Route } from 'react-router-dom';
import AdminLayout from './layout/AdminLayout';
import Home from './pages/Home';
import Gerador from './pages/Gerador';
import CRM from './pages/CRM';
import Dashboard from './pages/Dashboard';

export default function App() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/gerador" element={<Gerador />} />
        <Route path="/crm" element={<CRM />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Route>
    </Routes>
  );
}
