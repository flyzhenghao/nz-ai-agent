import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import AgentDashboard from './pages/AgentDashboard';
import AgentAuth from './pages/AgentAuth';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const localAuth = localStorage.getItem('agentAuth');
    const sessionAuth = sessionStorage.getItem('agentAuth');
    const auth = localAuth || sessionAuth;

    if (auth) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(auth));
    }
  }, []);

  const handleLogin = (data, rememberMe) => {
    if (rememberMe) {
      localStorage.setItem('agentAuth', JSON.stringify(data));
    } else {
      sessionStorage.setItem('agentAuth', JSON.stringify(data));
    }
    setCurrentUser(data);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('agentAuth');
    sessionStorage.removeItem('agentAuth');
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const handleUpdateUser = (updatedData) => {
    const newUser = { ...currentUser, ...updatedData };
    setCurrentUser(newUser);

    // Update storage
    if (localStorage.getItem('agentAuth')) {
      localStorage.setItem('agentAuth', JSON.stringify(newUser));
    } else {
      sessionStorage.setItem('agentAuth', JSON.stringify(newUser));
    }

    // Update in agentUsers list (mock DB)
    const users = JSON.parse(localStorage.getItem('agentUsers') || '[]');
    const updatedUsers = users.map(u => u.email === currentUser.email ? newUser : u);
    localStorage.setItem('agentUsers', JSON.stringify(updatedUsers));
  };

  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route
            path="/agent"
            element={isAuthenticated ? <AgentDashboard user={currentUser} onLogout={handleLogout} onUpdateUser={handleUpdateUser} /> : <AgentAuth onLogin={handleLogin} />}
          />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
