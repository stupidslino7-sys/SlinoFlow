
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { TodoHub } from './components/Planner/TodoHub';
import { JournalHub } from './components/Memory/JournalHub';
import { NotesHub } from './components/Memory/NotesHub';
import { VaultHub } from './components/Vault/VaultHub';
import { UtilityHub } from './components/Utility/UtilityHub';
import { SettingsHub } from './components/Settings/SettingsHub';
import { LockScreen } from './components/Auth/LockScreen';
import { HubType } from './types';

import { DialogProvider } from './components/Shared/DialogContext';

const App: React.FC = () => {
  const [activeHub, setActiveHub] = useState<HubType>(HubType.DASHBOARD);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [displayName, setDisplayName] = useState(localStorage.getItem('lifeos_display_name') || 'Admin');
  const [location, setLocation] = useState(localStorage.getItem('lifeos_location') || 'New Delhi, India');

  // Core system initialization
  useEffect(() => {
    // Reset or ensure default password
    if (!localStorage.getItem('lifeos_password')) {
      localStorage.setItem('lifeos_password', '1234'); 
    }
    
    // Apply saved appearance settings
    const theme = localStorage.getItem('lifeos_theme') || 'light';
    const font = localStorage.getItem('lifeos_font') || 'inter';
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-font', font);
  }, []);

  // Listen for storage changes (for multi-tab or just local updates if needed)
  useEffect(() => {
    const handleStorage = () => {
      setDisplayName(localStorage.getItem('lifeos_display_name') || 'Admin');
      setLocation(localStorage.getItem('lifeos_location') || 'New Delhi, India');
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const handleLogin = (password: string) => {
    const storedPassword = localStorage.getItem('lifeos_password');
    if (password === storedPassword) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LockScreen onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeHub) {
      case HubType.DASHBOARD:
        return <Dashboard displayName={displayName} location={location} />;
      case HubType.PLANNER:
        return <TodoHub />;
      case HubType.MEMORY:
        return <JournalHub />;
      case HubType.NOTES:
        return <NotesHub />;
      case HubType.VAULT:
        return <VaultHub />;
      case HubType.UTILITY:
        return <UtilityHub location={location} />;
      case HubType.SETTINGS:
        return (
          <SettingsHub 
            onLogout={handleLogout} 
            displayName={displayName} 
            setDisplayName={setDisplayName}
            location={location}
            setLocation={setLocation}
          />
        );
      default:
        return <Dashboard displayName={displayName} location={location} />;
    }
  };

  return (
    <DialogProvider>
      <Layout activeHub={activeHub} setActiveHub={setActiveHub} displayName={displayName}>
        {renderContent()}
      </Layout>
    </DialogProvider>
  );
};

export default App;
