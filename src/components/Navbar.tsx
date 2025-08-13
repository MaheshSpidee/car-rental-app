import React, { useState } from 'react';
import { FaPhoneAlt, FaSearch, FaBars, FaTimes } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';

interface Profile {
  name: string;
  email: string;
  picture: string;
}

interface NavbarProps {
  profile: Profile | null;
  login: () => void;
  logOut: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ profile, login, logOut }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfilePanel, setShowProfilePanel] = useState(false); // For controlling profile panel visibility

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const toggleProfilePanel = () => {
    setShowProfilePanel(!showProfilePanel);
  };

  return (
    <nav className="bg-black text-white p-4">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-2">
          {/* Hamburger Icon for Mobile Menu */}
          <button
            className="text-2xl md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <a href="/" className="mr-4 -mt-[15px]">
            <img src="assets/logo.png" alt="Logo" className="w-14 h-14" />
          </a>
          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-4 ml-4">
            <NavLink to="/" className="font-semibold hover:text-gray-300">Home</NavLink>
            <NavLink to="/cars" className="font-semibold hover:text-gray-300">Cars</NavLink>
            <NavLink to="/about" className="font-semibold hover:text-gray-300">About us</NavLink>
            <NavLink to="/contact" className="font-semibold hover:text-gray-300">Contact</NavLink>
            <NavLink to="/add-car" className="font-semibold hover:text-gray-300">AddCars</NavLink>
            <NavLink to="/test-page" className="font-semibold hover:text-gray-300">Test Page</NavLink>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <FaPhoneAlt />
            <div className="text-sm leading-tight">
              <div>Call Anytime</div>
              <div>+91 9874563210</div>
            </div>
          </div>

          <FaSearch className="text-xl hidden sm:block" />

          {/* Profile Icon */}
          {profile ? (
            <div className="relative flex items-center">
              <img
                src={profile.picture}
                alt={profile.name}
                className="w-10 h-10 rounded-full cursor-pointer"
                onClick={toggleProfilePanel} // When clicked, open the profile panel
              />
            </div>
          ) : (
            <button
              onClick={login}
              className="bg-red-500 text-white px-3 py-1 rounded font-bold text-sm"
            >
              Login/Signup
            </button>
          )}
        </div>
      </div>

      {/* Mobile Nav Menu (Sliding from Left) */}
      <div
        className={`fixed top-0 left-0 w-64 bg-gray-100 text-black p-4 transition-all duration-300 ease-in-out z-50 h-full transform ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <button
          className="absolute top-4 right-4 text-2xl"
          onClick={() => setMenuOpen(false)}
        >
          <FaTimes />
        </button>

        <div className="flex flex-col gap-4 mt-16">
          <NavLink
            to="/"
            className="font-semibold py-2 px-4 hover:bg-gray-200 rounded"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/cars"
            className="font-semibold py-2 px-4 hover:bg-gray-200 rounded"
            onClick={() => setMenuOpen(false)}
          >
            Cars
          </NavLink>
          <NavLink
            to="/about"
            className="font-semibold py-2 px-4 hover:bg-gray-200 rounded"
            onClick={() => setMenuOpen(false)}
          >
            About us
          </NavLink>
          <NavLink
            to="/contact"
            className="font-semibold py-2 px-4 hover:bg-gray-200 rounded"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>
          <NavLink
            to="/add-car"
            className="font-semibold py-2 px-4 hover:bg-gray-200 rounded"
            onClick={() => setMenuOpen(false)}
          >
            AddCars
          </NavLink>
          <NavLink
            to="/test-page"
            className="font-semibold py-2 px-4 hover:bg-gray-200 rounded"
            onClick={() => setMenuOpen(false)}
          >
            Test Page
          </NavLink>
        </div>
      </div>

      {/* Profile Panel (Sliding from Right) */}
      {showProfilePanel && (
        <div
          className="fixed top-0 right-0 bg-white text-black w-64 h-full shadow-lg z-50 transform transition-all duration-300 ease-in-out"
        >
          <div className="flex flex-col items-center p-6">
            <img
              src={profile.picture}
              alt={profile.name}
              className="w-24 h-24 rounded-full mb-4"
            />
            <div className="text-center">
              <div className="font-bold text-lg">{profile.name}</div>
              <div className="text-sm text-gray-500">{profile.email}</div>
            </div>

            <div className="mt-4 text-center">
              <div className="font-bold">Phone Number:</div>
              <div className="text-sm">+91 9874563210</div>
            </div>

            <button
              onClick={logOut}
              className="mt-4 bg-red-500 text-white px-4 py-2 rounded w-full"
            >
              Logout
            </button>
          </div>

          {/* Close Button */}
          <button
            onClick={toggleProfilePanel}
            className="absolute top-4 left-4 text-2xl font-bold text-black"
          >
            <FaTimes />
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
