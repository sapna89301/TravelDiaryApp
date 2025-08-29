import React from "react";

const EmptyCard = ({ imgSrc, message, setOpenAddEditModal }) => {
  return (
    <div className="flex flex-col items-center justify-center mt-16 mx-auto p-8 bg-white rounded-2xl shadow-lg border border-gray-200 max-w-sm">
      <div className="bg-gray-50 p-4 rounded-full shadow-md">
        <img src={imgSrc} alt="image" className="w-32 h-32 object-contain" />
      </div>

      <p className="text-base font-medium text-gray-800 text-center mt-6">
        {message}
      </p>

      <button
        className="mt-4 px-6 py-2 text-white text-sm font-semibold rounded-full shadow-md transition-all bg-[#2563eb] hover:bg-[#1d4ed8]"
        onClick={() => {
          setOpenAddEditModal({ isShown: true, type: "add", data: null });
        }}
      >
        Create New
      </button>
    </div>
  );
};

export default EmptyCard;
