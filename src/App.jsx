import React from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import SelectedWorks from './sections/SelectedWorks';
import About from './sections/About';
import Connect from './sections/Connect';
import Footer from './components/Footer';

import MouseSparkles from './components/MouseSparkles';

function App() {
    return (
        <div className="bg-background min-h-screen text-white selection:bg-white selection:text-black">
            <MouseSparkles />
            <Navbar />
            <main>
                <Hero />
                <SelectedWorks />
                <About />
                <Connect />
            </main>
            <Footer />
        </div>
    );
}

export default App;
