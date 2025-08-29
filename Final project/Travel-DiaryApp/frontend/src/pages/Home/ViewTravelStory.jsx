import React from "react";
import { IoMdClose } from "react-icons/io";
import { MdOutlineDelete, MdOutlineUpdate } from "react-icons/md";
import moment from "moment";
import { FaLocationDot } from "react-icons/fa6";

const ViewTravelStory = ({
  storyInfo,
  onClose,
  onEditClick,
  onDeleteClick,
}) => {
  if (!storyInfo) return null;

  return (
    <div className="relative bg-white rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-thumb-[#5AA5B9] scrollbar-track-[#FFC6C6]/20">
      {/* Header Buttons */}
      <div className="flex items-center justify-end mb-6 gap-3">
        <button
          className="flex items-center gap-1 px-4 py-2 bg-[#5AA5B9] text-white text-sm font-medium rounded-2xl shadow-md hover:bg-[#4a8c9e] hover:shadow-lg transition"
          onClick={onEditClick}
        >
          <MdOutlineUpdate className="text-lg" /> Update
        </button>
        <button
          className="flex items-center gap-1 px-4 py-2 bg-[#FFC6C6] text-[#B23A48] text-sm font-medium rounded-2xl shadow-md hover:bg-[#ffadad] hover:shadow-lg transition"
          onClick={onDeleteClick}
        >
          <MdOutlineDelete className="text-lg" /> Delete
        </button>
        <button
          className="p-2 bg-gray-100 rounded-full shadow hover:bg-gray-200 transition"
          onClick={onClose}
        >
          <IoMdClose className="text-lg text-gray-600" />
        </button>
      </div>

      {/* Title */}
      <h1 className="text-3xl font-extrabold text-gray-800 mb-5">
        {storyInfo.title}
      </h1>

      {/* Info Section */}
      <div className="flex flex-wrap items-center gap-3 mb-6 text-sm">
        {/* Date */}
        <span className="px-3 py-1 bg-[#5AA5B9]/10 text-[#2C5966] rounded-full font-medium">
          📅 {moment(storyInfo.visitedDate).format("Do MMM YYYY")}
        </span>

        {/* Locations */}
        {storyInfo.visitedLocation?.length > 0 && (
          <div className="inline-flex items-center gap-1 bg-[#5AA5B9]/20 text-[#2C5966] px-3 py-1 rounded-full font-medium shadow-sm">
            <FaLocationDot className="text-sm" />
            {storyInfo.visitedLocation.join(", ")}
          </div>
        )}

        {/* Mood */}
        {storyInfo.mood && (
          <span className="px-3 py-1 bg-[#FFC6C6]/30 text-[#B23A48] rounded-full font-medium shadow-sm">
            {storyInfo.mood}
          </span>
        )}

        {/* Weather */}
        {storyInfo.weather && (
          <span className="px-3 py-1 bg-[#5AA5B9]/20 text-[#2C5966] rounded-full font-medium shadow-sm">
            {storyInfo.weather}
          </span>
        )}
      </div>

      {/* Image */}
      {storyInfo.imageUrl && (
        <img
          src={storyInfo.imageUrl}
          alt={storyInfo.title}
          className="w-full h-72 md:h-96 object-cover rounded-2xl mb-6 shadow-lg"
        />
      )}

      {/* Story Content */}
      <div className="text-gray-700 text-base leading-7 text-justify whitespace-pre-line">
        {storyInfo.story}
      </div>
    </div>
  );
};

export default ViewTravelStory;
