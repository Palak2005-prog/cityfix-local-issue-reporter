/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Issues from './pages/Issues';
import ReportIssue from './pages/ReportIssue';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import FAQ from './pages/FAQ';
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="issues" element={<Issues />} />
            <Route path="report-issue" element={<ReportIssue />} />
            <Route path="auth" element={<Auth />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="faq" element={<FAQ />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
