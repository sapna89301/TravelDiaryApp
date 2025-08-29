// Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import Profile from "./Profile";
import SearchBar from "./SearchBar";

const Navbar = ({
  searchQuery,
  setSearchQuery,
  onSearchNote,
  handleClearSearch,
}) => {
  const handleSearch = () => {
    if (searchQuery) onSearchNote(searchQuery);
  };

  const onClearSearch = () => {
    handleClearSearch();
    setSearchQuery("");
  };

  return (
    <div
      className="flex flex-wrap md:flex-nowrap items-center justify-between px-6 md:px-12 py-4 shadow-lg sticky top-0 z-50 border-b border-gray-200"
      style={{ backgroundColor: "#f3e6ff" }} // 💜 lighter pastel lavender
    >
      {/* Logo */}
      <Link
        to={"/"}
        className="flex items-center space-x-2 md:space-x-3 mb-2 md:mb-0"
      >
        <span className="text-3xl md:text-5xl font-bold text-teal-800 tracking-tight">
          Travel
        </span>
        <span className="text-3xl md:text-5xl font-bold text-cyan-800 tracking-tight">
          Diary
        </span>
      </Link>

      {/* Search */}
      <div className="flex-1 max-w-full md:max-w-2xl mx-2 md:mx-10">
        <SearchBar
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          handleSearch={handleSearch}
          onClearSearch={onClearSearch}
          className="w-full px-4 py-2 rounded-xl text-base border border-cyan-300 focus:ring-2 focus:ring-cyan-400 focus:outline-none shadow-sm transition duration-200"
        />
      </div>

      {/* Profile + Logout */}
      <div className="flex items-center justify-end gap-5 md:gap-7">
        <Profile avatarSize="16" usernameSize="xl" buttonSize="lg" />
      </div>
    </div>
  );
};

export default Navbar;
