import moment from "moment";
import React, { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { MdDateRange } from "react-icons/md";
import { DayPicker } from "react-day-picker";

const DateSelector = ({ date, setDate }) => {
  const [openDatePicker, setOpenDatePicker] = useState(false);

  return (
    <div className="relative">
      {/* Button */}
      <button
        className="flex items-center gap-2 text-sm md:text-base font-medium text-white 
        bg-gradient-to-r from-cyan-500 to-green-500 
        shadow-md rounded-lg px-4 py-2 
        hover:shadow-lg hover:scale-105 transition-all duration-300"
        onClick={() => setOpenDatePicker(true)}
      >
        <MdDateRange className="text-lg md:text-xl" />
        {date
          ? moment(date).format("Do MMM YYYY")
          : moment().format("Do MMM YYYY")}
      </button>

      {/* DatePicker Popup */}
      {openDatePicker && (
        <div
          className="absolute z-50 mt-3 p-5 bg-white shadow-xl rounded-xl border border-gray-200 
        w-[300px] md:w-[340px] animate-fadeIn"
        >
          {/* Close button */}
          <button
            className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center 
            rounded-full hover:bg-gray-200 transition cursor-pointer"
            onClick={() => setOpenDatePicker(false)}
          >
            <IoMdClose className="text-gray-600 text-lg" />
          </button>

          {/* Calendar */}
          <DayPicker
            captionLayout="dropdown"
            mode="single"
            selected={date}
            onSelect={(selectedDate) => {
              setDate(selectedDate);
              setOpenDatePicker(false); // Close after selection
            }}
            pagedNavigation
            className="rounded-lg p-2"
          />
        </div>
      )}

      {/* Animation CSS */}
      <style>
        {`
          @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-8px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fadeIn {
            animation: fadeIn 0.25s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default DateSelector;
