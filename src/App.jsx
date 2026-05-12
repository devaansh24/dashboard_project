import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CandidateDetails from './pages/CandidateDetails';
import Deployments from './pages/Deployments';
import TalentPool from './pages/TalentPool';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/candidate" element={<CandidateDetails />} />
        <Route path="/deployments" element={<Deployments />} />
        <Route path="/talent-pool" element={<TalentPool />} />
      </Routes>
    </BrowserRouter>
  );
}
