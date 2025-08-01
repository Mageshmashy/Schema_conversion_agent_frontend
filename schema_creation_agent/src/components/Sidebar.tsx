import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css'; 

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">M</div>
        <div className="sidebar-app-name">
          Schema Agent
          <span>Legacy &rarr; Mordern</span>
        </div>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'active' : ''}>
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M4 13h6c.552 0 1-.448 1-1V4c0-.552-.448-1-1-1H4c-.552 0-1 .448-1 1v8c0 .552.448 1 1 1zm0 8h6c.552 0 1-.448 1-1v-4c0-.552-.448-1-1-1H4c-.552 0-1 .448-1 1v4c0 .552.448 1 1 1zm10 0h6c.552 0 1-.448 1-1v-8c0-.552-.448-1-1-1h-6c-.552 0-1 .448-1 1v8c0 .552.448 1 1 1zm0-15v4c0 .552.448 1 1 1h6c.552 0 1-.448 1-1V4c0-.552-.448-1-1-1h-6c-.552 0-1 .448-1 1z"></path></svg>
              Dashboard
            </Link>
          </li>
          <li>
            <Link to="/conversion-history" className={location.pathname === '/conversion-history' ? 'active' : ''}>
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path><path d="M12 11c-1.333 0-2-1-2-2s.667-2 2-2 2 1 2 2-.667 2-2 2z"></path><path d="M16 16.035c-.454-1.295-1.745-2.035-4-2.035s-3.546.74-4 2.035V17h8v-1.015z"></path></svg>
              Conversion History
            </Link>
          </li>
        </ul>
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">T</div>
          <span>test</span>
        </div>
        
        <button className="sidebar-logout-btn">Logout</button>
      </div>
    </div>
  );
};

export default Sidebar;