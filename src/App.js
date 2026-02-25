import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Student from './pages/Student';
import Admin from './pages/Admin';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <h1>Career Assessment Tool</h1>
        <div>
          <Link to="/">Student</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Student />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
