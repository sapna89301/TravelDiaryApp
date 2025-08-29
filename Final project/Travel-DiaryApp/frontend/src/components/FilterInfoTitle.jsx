import moment from "moment";
import React from "react";
import { IoMdClose } from "react-icons/io";

const FilterInfoTitle = ({ filterType, filterDate, onClear }) => {
  const DateRangeChip = ({ date }) => {
    const startDate = date?.from
      ? moment(date?.from).format("Do MMM YYYY")
      : "N/A";

    const endDate = date?.to ? moment(date?.to).format("Do MMM YYYY") : "N/A";

    return (
      <div className="flex items-center gap-3 bg-gradient-to-r from-green-100 via-cyan-100 to-pink-100 px-5 py-2 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
        <p className="text-sm md:text-base font-medium text-gray-700">
          📅 {startDate} → {endDate}
        </p>

        <button
          onClick={onClear}
          className="flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-500 hover:bg-red-200 hover:text-red-700 transition-all duration-300"
        >
          <IoMdClose className="text-base" />
        </button>
      </div>
    );
  };

  return (
    filterType && (
      <div className="mb-6">
        {filterType === "search" ? (
          <h3 className="inline-flex items-center text-lg md:text-xl font-semibold text-gray-800 bg-yellow-100 px-4 py-2 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300">
            🔍 Search Results
          </h3>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            <h3 className="text-lg md:text-xl font-semibold text-gray-800">
              🌟 Travel Stories from
            </h3>

            <DateRangeChip date={filterDate} />
          </div>
        )}
      </div>
    )
  );
};

export default FilterInfoTitle;
