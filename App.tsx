import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Blogger from './pages/Blogger';
import Home from './pages/Home';
import Academic from './pages/Academic';
import Admissions from './pages/Admissions';
import Vision from './pages/Vision';
import AboutUs from './pages/AboutUs';
import Contacts from './pages/Contacts';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Blogger />} />
          <Route path="home" element={<Home />} />
          <Route path="academic" element={<Academic />} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="vision" element={<Vision />} />
          <Route path="about" element={<AboutUs />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
};

export default App;
