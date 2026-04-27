import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import LandingPage from './pages/Landing/LandingPage';
import ElectionsPage from './pages/Elections/ElectionsPage';
import CreateElectionPage from './pages/CreateElection/CreateElectionPage';
import CandidatesPage from './pages/Candidates/CandidatesPage';
import UploadApprenticesPage from './pages/UploadApprentices/UploadApprenticesPage';
import ResultsPage from './pages/Results/ResultsPage';
import FilesPage from './pages/Files/FilesPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public route — Landing / Login */}
        <Route path="/" element={<LandingPage />} />

        {/* Dashboard routes with sidebar layout */}
        <Route element={<DashboardLayout />}>
          <Route path="/elections" element={<ElectionsPage />} />
          <Route path="/elections/list" element={<ElectionsPage />} />
          <Route path="/elections/create" element={<CreateElectionPage />} />
          <Route path="/elections/:id/results" element={<ResultsPage />} />
          <Route path="/candidates" element={<CandidatesPage />} />
          <Route path="/upload" element={<UploadApprenticesPage />} />
          <Route path="/files" element={<FilesPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
