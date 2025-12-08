import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import LandingPage from './pages/LandingPage';
import ChatPage from './pages/ChatPage';
import AgentDashboard from './pages/AgentDashboard';
import AgentAuth from './pages/AgentAuth';
import UserAuth from './pages/UserAuth';

function App() {
  // Agent Auth State
  const [isAgentAuthenticated, setIsAgentAuthenticated] = useState(false);
  const [currentAgent, setCurrentAgent] = useState(null);

  // User Auth State
  const [isUserAuthenticated, setIsUserAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check Agent Auth
    const localAgentAuth = localStorage.getItem('agentAuth');
    const sessionAgentAuth = sessionStorage.getItem('agentAuth');
    const agentAuth = localAgentAuth || sessionAgentAuth;

    if (agentAuth) {
      setIsAgentAuthenticated(true);
      setCurrentAgent(JSON.parse(agentAuth));
    }

    // Check User Auth
    const localUserAuth = localStorage.getItem('clientAuth');
    const sessionUserAuth = sessionStorage.getItem('clientAuth');
    const userAuth = localUserAuth || sessionUserAuth;

    if (userAuth) {
      setIsUserAuthenticated(true);
      setCurrentUser(JSON.parse(userAuth));
    }
  }, []);

  // --- Agent Handlers ---
  const handleAgentLogin = (data, rememberMe) => {
    if (rememberMe) {
      localStorage.setItem('agentAuth', JSON.stringify(data));
    } else {
      sessionStorage.setItem('agentAuth', JSON.stringify(data));
    }
    setCurrentAgent(data);
    setIsAgentAuthenticated(true);
  };

  const handleAgentLogout = () => {
    localStorage.removeItem('agentAuth');
    sessionStorage.removeItem('agentAuth');
    setIsAgentAuthenticated(false);
    setCurrentAgent(null);
  };

  const handleUpdateAgent = (updatedData) => {
    const newAgent = { ...currentAgent, ...updatedData };
    setCurrentAgent(newAgent);

    if (localStorage.getItem('agentAuth')) {
      localStorage.setItem('agentAuth', JSON.stringify(newAgent));
    } else {
      sessionStorage.setItem('agentAuth', JSON.stringify(newAgent));
    }

    const users = JSON.parse(localStorage.getItem('agentUsers') || '[]');
    const updatedUsers = users.map(u => u.email === currentAgent.email ? newAgent : u);
    localStorage.setItem('agentUsers', JSON.stringify(updatedUsers));
  };

  // --- User Handlers ---
  const handleUserLogin = (data, rememberMe) => {
    if (rememberMe) {
      localStorage.setItem('clientAuth', JSON.stringify(data));
    } else {
      sessionStorage.setItem('clientAuth', JSON.stringify(data));
    }
    setCurrentUser(data);
    setIsUserAuthenticated(true);
  };

  const handleUserLogout = () => {
    localStorage.removeItem('clientAuth');
    sessionStorage.removeItem('clientAuth');
    setIsUserAuthenticated(false);
    setCurrentUser(null);
  };

  return (
    <LanguageProvider>
      <Router basename="/nz-ai-agent">
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* User Auth Route */}
          <Route
            path="/auth"
            element={isUserAuthenticated ? <Navigate to="/chat" /> : <UserAuth onLogin={handleUserLogin} />}
          />

          {/* Protected Chat Route */}
          <Route
            path="/chat"
            element={isUserAuthenticated ? <ChatPage user={currentUser} onLogout={handleUserLogout} /> : <Navigate to="/auth" />}
          />

          {/* Agent Routes */}
          <Route
            path="/agent"
            element={isAgentAuthenticated ? <AgentDashboard user={currentAgent} onLogout={handleAgentLogout} onUpdateUser={handleUpdateAgent} /> : <AgentAuth onLogin={handleAgentLogin} />}
          />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}

export default App;
