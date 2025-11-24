import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import MouseSparkles from './components/MouseSparkles';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectPage from './pages/ProjectPage';

function App() {
    const location = useLocation();

    return (
        <div className="bg-background min-h-screen text-white selection:bg-white selection:text-black">
            <MouseSparkles />
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<Home />} />
                    <Route path="/project/:id" element={<ProjectPage />} />
                </Routes>
            </AnimatePresence>
            <Footer />
        </div>
    );
}

export default App;
