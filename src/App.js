import React from 'react';

import { AboutUs, FindUs, Footer, Gallery, Header, Rooms, SpecialMenu, Intro } from './container';
import { Navbar } from './components';
import './App.css';

const App = () => (
  <div>
    <Navbar />
    <Header />
    <AboutUs />
    <SpecialMenu />
    <Intro />
    <Rooms />
    <Gallery />
    <FindUs />
    <Footer />
  </div>
);

export default App;
