import React from "react";
import moment from "moment";
import { FaLocationDot } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";

const TravelStoryCard = ({
  imageUrl,
  title,
  story,
  date,
  visitedLocation = [],
  isFavourite,
  onClick,
  onFavouriteClick,
  onAddLocationClick,
  mood,
  weather,
}) => {
  return (
    <div className="border border-gray-100 rounded-3xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-300 relative cursor-pointer transform hover:-translate-y-1 hover:scale-105">
      {/* Story Image */}
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-64 object-cover"
        onClick={onClick}
      />

      {/* Favourite Button */}
      <button
        className="w-11 h-11 flex items-center justify-center bg-white rounded-full border border-gray-200 absolute top-4 right-4 shadow-md hover:shadow-lg transition-transform hover:scale-110"
        onClick={onFavouriteClick}
      >
        <FaHeart
          className={`text-xl ${
            isFavourite ? "text-pink-400" : "text-gray-300"
          } hover:text-pink-500 transition-colors`}
        />
      </button>

      {/* Card Content */}
      <div className="p-5" onClick={onClick}>
        {/* Title & Date */}
        <div className="flex items-center justify-between mb-3">
          <h6 className="text-lg md:text-xl font-bold text-gray-800">
            {title}
          </h6>
          <span className="text-xs md:text-sm text-gray-500">
            {date ? moment(date).format("Do MMM YYYY") : "-"}
          </span>
        </div>

        {/* Mood & Weather */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          {mood && (
            <span
              title={mood}
              className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
            >
              {mood}
            </span>
          )}
          {weather && (
            <span
              title={weather}
              className="bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
            >
              {weather}
            </span>
          )}
        </div>

        {/* Story Snippet */}
        <p className="text-sm md:text-base text-gray-600 mb-4 line-clamp-3">
          {story}
        </p>

        {/* Visited Locations */}
        {visitedLocation.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 bg-gradient-to-r from-green-100 via-cyan-100 to-pink-100 text-gray-700 px-4 py-2 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
            <FaLocationDot className="text-base text-cyan-600" />
            {visitedLocation.map((item, index) =>
              index === visitedLocation.length - 1 ? item : `${item}, `
            )}
            {/* Add Location Button */}
            <button
              className="ml-3 flex items-center justify-center w-7 h-7 rounded-full bg-cyan-200 text-cyan-700 font-bold text-lg hover:bg-cyan-300 hover:text-cyan-900 transition-all duration-300"
              onClick={(e) => {
                e.stopPropagation();
                onAddLocationClick && onAddLocationClick();
              }}
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TravelStoryCard;
