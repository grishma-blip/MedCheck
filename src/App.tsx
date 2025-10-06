import { useState } from 'react';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import HomePage from './components/HomePage';
import DrugsAZPage from './components/DrugsAZPage';
import SideEffectsPage from './components/SideEffectsPage';
import EmergencyPage from './components/EmergencyPage';
import NewsPage from './components/NewsPage';
import PillIdentifierPage from './components/PillIdentifierPage';
import AuthPage from './components/AuthPage';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [showAuth, setShowAuth] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
  };

  const handleGetStarted = () => {
    setShowAuth(true);
  };

  const handleSignIn = () => {
    setShowAuth(true);
  };

  const renderPage = () => {
    if (currentPage === 'landing') {
      return (
        <LandingPage
          onGetStarted={handleGetStarted}
          onSignIn={handleSignIn}
        />
      );
    }

    return (
      <>
        <Navbar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          isAuthenticated={isAuthenticated}
          onAuthClick={() => setShowAuth(true)}
        />
        {(() => {
          switch (currentPage) {
            case 'home':
              return <HomePage onNavigate={setCurrentPage} />;
            case 'drugs-az':
              return <DrugsAZPage />;
            case 'side-effects':
              return <SideEffectsPage />;
            case 'emergency':
              return <EmergencyPage />;
            case 'news':
              return <NewsPage />;
            case 'pill-identifier':
              return <PillIdentifierPage />;
            default:
              return <HomePage onNavigate={setCurrentPage} />;
          }
        })()}
      </>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <>
        {renderPage()}
        {showAuth && (
          <AuthPage onClose={() => setShowAuth(false)} onLogin={handleLogin} />
        )}
      </>
    </div>
  );
}

export default App;
