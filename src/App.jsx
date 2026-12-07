import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import LiveResponse from './pages/LiveResponse.jsx';
import MonitoringDashboard from './pages/MonitoringDashboard.jsx';
import DataAnalyst from './pages/DataAnalyst.jsx';
import { useSheetData } from './hooks/useSheetData.js';
import { exportLiveResponses } from './services/exportService.js';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';

// Data hanya diambil setelah login (komponen ini baru dirender saat user ada).
function Dashboard() {
  const data = useSheetData();
  const loc = useLocation();
  const live = { data: data.responses, master: data.master, loading: data.loading, error: data.error, refresh: data.refresh, skipped: data.skipped, rowsRead: data.rowsRead };
  const download = () => { try { exportLiveResponses(data.responses); } catch (e) { alert(`Ekspor gagal: ${e.message}`); } };
  return (
    <>
      <Navbar connected={!data.error && !data.loading} onDownload={download} />
      <AnimatePresence mode="wait">
        <Routes location={loc} key={loc.pathname}>
          <Route path="/" element={<Home data={data} onDownload={download} />} />
          <Route path="/live-response" element={<LiveResponse live={live} />} />
          <Route path="/monitoring" element={<MonitoringDashboard data={data} />} />
          <Route path="/data-analyst" element={<DataAnalyst data={data} />} />
          <Route path="*" element={<Home data={data} onDownload={download} />} />
        </Routes>
      </AnimatePresence>
    </>
  );
}

function Gate() { const { user } = useAuth(); return user ? <Dashboard /> : <Login />; }
export default function App() { return <AuthProvider><Gate /></AuthProvider>; }
