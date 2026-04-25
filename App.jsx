import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Calendar from './pages/Calendar';
import CheckInOut from './pages/CheckInOut';
import Clients from './pages/Clients';
import Incidents from './pages/Incidents';
import Layout from './components/Layout';

function App() {
  const [isAuth, setAuth] = useState(false);
  const [role, setRole] = useState('admin');

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={!isAuth ? <Login setAuth={setAuth} setRole={setRole} /> : <Navigate to="/dashboard" />} 
        />
        
        <Route 
          path="/" 
          element={isAuth ? <Layout role={role} /> : <Navigate to="/login" />}
        >
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<Dashboard role={role} />} />
          <Route path="users" element={<Users role={role} />} />
          <Route path="calendar" element={<Calendar role={role} />} />
          <Route path="checkin" element={<CheckInOut role={role} />} />
          <Route path="clients" element={<Clients role={role} />} />
          <Route path="incidents" element={<Incidents role={role} />} />
        </Route>
        
        <Route path="*" element={<Navigate to={isAuth ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;