import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'; 
import Home from './pages/Home';
import About from './pages/About';
import Jobs from './pages/Jobs';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import PostJob from './pages/Postjob';
import Login from './pages/Login';
import JobDetails from './pages/JobDetails';





import './App.css';



function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <Router> 

      <div className="bg">
        <header className="header">
         
          <Navbar>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/About">About</Link></li>
              <li><Link to="/jobs">Jobs</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/post-job">Post a Job</Link></li>

            </ul>
          </Navbar>

        </header>

        <div className="content">
          <h1 className="tagline">The Easiest Way To Get Your Dream Job</h1>

          <input
            type="text"
 placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <p>You searched for: {searchTerm}</p>
          <button>Search</button>


          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<Jobs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/About" element={<About/>} />
            <Route path="/post-job" element={<PostJob />} />
            <Route path="/login" element={<Login />} />
            <Route path="/jobs/:id" element={<JobDetails />} />





</Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
