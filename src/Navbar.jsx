import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Hamburger for mobile */}
      <div className="mobile-header d-lg-none d-flex align-items-center justify-content-between p-2 bg-dark text-white">
        <h3 className="m-0">Prasanna</h3>
        <button className="btn btn-light btn-sm" onClick={toggleSidebar}>
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>Prasanna</h2>
        </div>

        <div className="sidebar-section">
          <h4>Dashboards</h4>
        </div>

        <div className="sidebar-section">
          <h4>Apps</h4>
          <ul>
            <li>Calendar</li>
            <li>Chat</li>
            <li>Email</li>
            <li>Projects</li>
            <li>Tasks</li>
            <li>File Manager</li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h4>Custom</h4>
          <ul>
            <li>Pages</li>
            <li>Layouts</li>
            <li>Landing</li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h4>UI Elements</h4>
          <ul>
            <li>Widgets</li>
            <li>Icons</li>
            <li>Forms</li>
            <li>Charts</li>
            <li>Tables</li>
            <li>Maps</li>
            <li>Multi Level</li>
          </ul>
        </div>
      </aside>
    </>
  );
}

export default Navbar;
