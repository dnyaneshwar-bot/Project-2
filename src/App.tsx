import { useState, useEffect } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DonorPage } from './pages/DonorPage';
import { ReceiverPage } from './pages/ReceiverPage';
import { VolunteerPage } from './pages/VolunteerPage';
import { AdminPage } from './pages/AdminPage';
import { ImpactPage } from './pages/ImpactPage';
import { LoginPage } from './pages/LoginPage';
import { initializeMockData } from './data/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    initializeMockData();
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'donor':
        return <DonorPage onNavigate={handleNavigate} />;
      case 'receiver':
        return <ReceiverPage onNavigate={handleNavigate} />;
      case 'volunteer':
        return <VolunteerPage onNavigate={handleNavigate} />;
      case 'admin':
        return <AdminPage onNavigate={handleNavigate} />;
      case 'impact':
        return <ImpactPage />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AuthProvider>
      <div className="flex flex-col min-h-screen">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
        <main className="flex-grow">{renderPage()}</main>
        <Footer />
      </div>
    </AuthProvider>
  );
}

export default App;
