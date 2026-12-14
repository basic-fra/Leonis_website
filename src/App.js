import React, { useState, useEffect } from 'react';

import { AboutUs, FindUs, Footer, Gallery, Header, Rooms, Menu, Intro } from './container';
import { Navbar, PageLoader } from './components';
import './App.css';

const App = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {loading && <PageLoader />}

      <div className={loading ? 'app-content hidden' : 'app-content'}>
        <Navbar />
        <Header />
        <AboutUs />
        <Menu />
        <Intro />
        <Rooms />
        <Gallery />
        <FindUs />
        <Footer />
      </div>
    </div>
  );
};

export default App;
