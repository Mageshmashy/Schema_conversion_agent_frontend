import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage/LoginPage';
import DashboardPage from './pages/DashboardPage/DashboardPage';
import WorkflowStatusPage from './pages/WorkflowStatusPage/WorkflowStatusPage';
import ConversionResultsPage from './pages/ConversionResultsPage/ConversionResultsPage';

const App: React.FC = () => {

  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean>(false);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage setIsAuthenticated={setIsAuthenticated} />} />

        
        <Route
          path="/dashboard"
          element={isAuthenticated ? <DashboardPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/workflow"
          element={isAuthenticated ? <WorkflowStatusPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/results"
          element={isAuthenticated ? <ConversionResultsPage /> : <Navigate to="/login" />}
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
};

export default App;