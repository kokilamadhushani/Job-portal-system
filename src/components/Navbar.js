import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; 

function Navbar() {
  return (
    <div className="navbar">
      <div className='navbar-title'>
        <h1>JOB  PORTAL SYSTEM</h1>
      </div>
      <ul className="nav-links">
        
<Link to="/login" className="login-link">Login</Link>

        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/jobs">Jobs</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/post-job">Post a Job</Link></li>



    </ul>
  <button className="post-btn">+ Post a Job</button>

    </div>
  );
}

export default Navbar;
