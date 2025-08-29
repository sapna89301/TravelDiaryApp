import React, { useState } from "react";
import { IoMdAdd, IoMdClose } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";

const TagInput = ({ tags, setTags }) => {
  const [inputValue, setInputValue] = useState("");

  const addNewTag = () => {
    if (inputValue.trim() !== "") {
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleInputChange = (e) => setInputValue(e.target.value);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addNewTag();
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div>
      {/* Display tags */}
      {tags.length > 0 && (
        <div className="flex items-center gap-3 flex-wrap mt-3">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="flex items-center gap-2 text-sm md:text-base font-medium text-white bg-gradient-to-r from-green-400 via-cyan-300 to-pink-400 px-4 py-2 rounded-lg shadow-md hover:shadow-lg transition"
            >
              <FaLocationDot className="text-white text-lg" /> {tag}
              <button
                onClick={() => handleRemoveTag(tag)}
                className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-red-500 transition"
              >
                <IoMdClose className="text-white text-base" />
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input field + Add button */}
      <div className="flex items-center gap-4 mt-4">
        <input
          type="text"
          value={inputValue}
          className="flex-1 text-base md:text-lg px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-cyan-300 bg-white shadow-md"
          placeholder="Add Locations"
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />

        <button
          className="w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-pink-400 hover:from-cyan-500 hover:to-pink-500 shadow-lg transition-transform hover:scale-110"
          onClick={addNewTag}
        >
          <IoMdAdd className="text-white text-3xl" />
        </button>
      </div>
    </div>
  );
};

export default TagInput;
