
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import OurStoryPage from './pages/OurStoryPage';
import EventsPage from './pages/EventsPage';
import GalleryPage from './pages/GalleryPage';
import JoinUsPage from './pages/JoinUsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

const App: React.FC = () => {
  return (
    <AuthProvider>
        <HashRouter>
            <div className="flex flex-col min-h-screen bg-background">
                <Header />
                <main className="flex-grow pt-20">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/historia" element={<OurStoryPage />} />
                        <Route path="/eventos" element={<EventsPage />} />
                        <Route path="/galeria" element={<GalleryPage />} />
                        <Route path="/junte-se" element={<JoinUsPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/perfil" element={<ProfilePage />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    </AuthProvider>
  );
};

export default App;
