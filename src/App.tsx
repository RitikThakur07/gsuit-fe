import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Dashboard } from './pages/Dashboard';
import { EmailManagement } from './pages/EmailManagement';
import { CalendarMeetings } from './pages/CalendarMeetings';
import { DomainManagement } from './pages/DomainManagement';
import { UserManagement } from './pages/UserManagement';
import { StorageDrive } from './pages/StorageDrive';
import { SecuritySettings } from './pages/SecuritySettings';
import { ReportsAnalytics } from './pages/ReportsAnalytics';
import { BillingSubscriptions } from './pages/BillingSubscriptions';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/email" element={<EmailManagement />} />
          <Route path="/calendar" element={<CalendarMeetings />} />
          <Route path="/domains" element={<DomainManagement />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/drive" element={<StorageDrive />} />
          <Route path="/security" element={<SecuritySettings />} />
          <Route path="/reports" element={<ReportsAnalytics />} />
          <Route path="/billing" element={<BillingSubscriptions />} />
          <Route path="/settings" element={<div className="p-6"><h1 className="text-2xl font-bold">Settings</h1><p>Settings page coming soon...</p></div>} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;