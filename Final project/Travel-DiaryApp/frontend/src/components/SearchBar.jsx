// SearchBar.jsx
import React from "react";
import { FaSearch } from "react-icons/fa";
import { IoMdClose } from "react-icons/io";

const SearchBar = ({ value, onChange, handleSearch, onClearSearch }) => {
  return (
    <div className="w-full max-w-2xl flex items-center px-4 py-2 bg-white rounded-full shadow-md border border-gray-200 focus-within:ring-2 focus-within:ring-green-400 transition-all duration-300">
      <input
        type="text"
        placeholder="Search notes..."
        className="flex-1 text-base md:text-lg bg-transparent px-2 outline-none placeholder:text-gray-500 text-gray-700"
        value={value}
        onChange={onChange}
      />

      {value && (
        <IoMdClose
          className="text-xl md:text-2xl text-gray-500 cursor-pointer hover:text-red-500 mr-3 transition-transform duration-200 hover:scale-110"
          onClick={onClearSearch}
        />
      )}

      <FaSearch
        className="text-xl md:text-2xl text-gray-500 cursor-pointer hover:text-green-500 transition-transform duration-200 hover:scale-110"
        onClick={handleSearch}
      />
    </div>
  );
};

export default SearchBar;
