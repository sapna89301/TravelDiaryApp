import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import axiosInstance from "../../utils/axiosInstance";
import TravelStoryCard from "../../components/TravelStoryCard";
import { ToastContainer, toast } from "react-toastify";
import { IoMdAdd } from "react-icons/io";
import Modal from "react-modal";
import AddEditTravelStory from "../../components/AddEditTravelStory";
import ViewTravelStory from "./ViewTravelStory";
import EmptyCard from "../../components/EmptyCard";
import { DayPicker } from "react-day-picker";
import moment from "moment";
import FilterInfoTitle from "../../components/FilterInfoTitle";
import { getEmptyCardMessage } from "../../utils/helper";

const Home = () => {
  const [allStories, setAllStories] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("");
  const [dateRange, setDateRange] = useState({ from: null, to: null });

  const [openAddEditModal, setOpenAddEditModal] = useState({
    isShown: false,
    type: "add",
    data: null,
  });

  const [openViewModal, setOpenViewModal] = useState({
    isShown: false,
    data: null,
  });

  const getAllTravelStories = async () => {
    try {
      const response = await axiosInstance.get("/travel-story/get-all");
      if (response.data?.stories) setAllStories(response.data.stories);
    } catch {
      toast.error("Failed to fetch stories.");
    }
  };

  const handleEdit = (data) => {
    setOpenAddEditModal({ isShown: true, type: "edit", data });
  };

  const handleViewStory = (data) => {
    setOpenViewModal({ isShown: true, data });
  };

  const updateIsFavourite = async (storyData) => {
    try {
      await axiosInstance.put(
        `/travel-story/update-is-favourite/${storyData._id}`,
        { isFavorite: !storyData.isFavorite }
      );
      toast.success("Story updated successfully!");
      getAllTravelStories();
    } catch {
      toast.error("Failed to update favourite.");
    }
  };

  const deleteTravelStory = async (data) => {
    try {
      await axiosInstance.delete(`/travel-story/delete-story/${data._id}`);
      toast.success("Story deleted successfully!");
      setOpenViewModal({ isShown: false, data: null });
      getAllTravelStories();
    } catch {
      toast.error("Failed to delete story.");
    }
  };

  const onSearchStory = async (query) => {
    try {
      const response = await axiosInstance.get("/travel-story/search", {
        params: { query },
      });
      if (response.data?.stories) {
        setFilterType("search");
        setAllStories(response.data.stories);
      }
    } catch {
      toast.error("Search failed.");
    }
  };

  const handleClearSearch = () => {
    setFilterType("");
    setSearchQuery("");
    getAllTravelStories();
  };

  const filterStoriesByDate = async (range) => {
    try {
      const startDate = range.from ? moment(range.from).valueOf() : null;
      const endDate = range.to ? moment(range.to).valueOf() : null;
      if (startDate && endDate) {
        const response = await axiosInstance.get("/travel-story/filter", {
          params: { startDate, endDate },
        });
        if (response.data?.stories) {
          setFilterType("date");
          setAllStories(response.data.stories);
        }
      }
    } catch {
      toast.error("Failed to filter stories.");
    }
  };

  const handleDayClick = (range) => {
    setDateRange(range);
    filterStoriesByDate(range);
  };

  const resetFilter = () => {
    setDateRange({ from: null, to: null });
    setFilterType("");
    getAllTravelStories();
  };

  useEffect(() => {
    getAllTravelStories();
  }, []);

  return (
    <div className="bg-[#f7c0e8] min-h-screen">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearchNote={onSearchStory}
        handleClearSearch={handleClearSearch}
      />

      <div className="container mx-auto py-10">
        <FilterInfoTitle
          filterType={filterType}
          filterDate={dateRange}
          onClear={resetFilter}
        />

        <div className="flex gap-7 flex-wrap">
          <div className="flex-1">
            {allStories.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {allStories.map((item) => (
                  <TravelStoryCard
                    key={item._id}
                    imageUrl={item.imageUrl}
                    title={item.title}
                    story={item.story}
                    date={item.visitedDate}
                    visitedLocation={item.visitedLocation}
                    mood={item.mood}
                    weather={item.weather}
                    isFavourite={item.isFavorite}
                    onClick={() => handleViewStory(item)}
                    onFavouriteClick={() => updateIsFavourite(item)}
                    onEdit={() => handleEdit(item)}
                  />
                ))}
              </div>
            ) : (
              <EmptyCard
                imgSrc="https://images.pexels.com/photos/5706021/pexels-photo-5706021.jpeg?auto=compress&cs=tinysrgb&w=600"
                message={getEmptyCardMessage(filterType)}
                setOpenAddEditModal={() =>
                  setOpenAddEditModal({
                    isShown: true,
                    type: "add",
                    data: null,
                  })
                }
              />
            )}
          </div>

          {/* Date Filter */}
          <div className="w-full lg:w-[480px]">
            <div className="bg-white shadow-lg rounded-3xl p-6 border border-gray-300 transition-all">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-2xl font-bold text-gray-800">
                  Filter by Date
                </h2>
                {dateRange.from && dateRange.to && (
                  <button
                    className="text-white bg-[#084d21] hover:bg-[#0c6b33] px-3 py-1 rounded-lg font-semibold transition"
                    onClick={resetFilter}
                  >
                    Clear
                  </button>
                )}
              </div>
              <DayPicker
                captionLayout="dropdown"
                mode="range"
                selected={dateRange}
                onSelect={handleDayClick}
                pagedNavigation
                className="text-lg md:text-xl font-semibold text-gray-800"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal
        isOpen={openAddEditModal.isShown}
        onRequestClose={() =>
          setOpenAddEditModal({ isShown: false, type: "add", data: null })
        }
        style={{ overlay: { backgroundColor: "rgba(0,0,0,0.2)", zIndex: 999 } }}
        appElement={document.getElementById("root")}
        className="w-[80vw] md:w-[40%] h-[80vh] bg-white rounded-3xl mx-auto mt-14 p-5 overflow-y-auto shadow-lg"
      >
        <AddEditTravelStory
          storyInfo={openAddEditModal.data}
          type={openAddEditModal.type}
          onClose={() =>
            setOpenAddEditModal({ isShown: false, type: "add", data: null })
          }
          getAllTravelStories={getAllTravelStories}
        />
      </Modal>

      {/* View Modal */}
      <Modal
        isOpen={openViewModal.isShown}
        onRequestClose={() =>
          setOpenViewModal((prev) => ({ ...prev, isShown: false }))
        }
        style={{ overlay: { backgroundColor: "rgba(0,0,0,0.2)", zIndex: 999 } }}
        appElement={document.getElementById("root")}
        className="w-[80vw] md:w-[40%] h-[80vh] bg-white rounded-3xl mx-auto mt-14 p-5 overflow-y-auto shadow-lg"
      >
        <ViewTravelStory
          storyInfo={openViewModal.data || null}
          onClose={() =>
            setOpenViewModal((prev) => ({ ...prev, isShown: false }))
          }
          onEditClick={() => {
            setOpenViewModal({ isShown: false, data: null });
            handleEdit(openViewModal.data || null);
          }}
          onDeleteClick={() => deleteTravelStory(openViewModal.data || null)}
        />
      </Modal>

      {/* Floating Add Button */}
      <button
        className="w-16 h-16 flex items-center justify-center rounded-full bg-[#084d21] hover:bg-[#0c6b33] fixed right-10 bottom-10 shadow-lg transition-transform hover:scale-110"
        onClick={() =>
          setOpenAddEditModal({ isShown: true, type: "add", data: null })
        }
      >
        <IoMdAdd className="text-[32px] text-white" />
      </button>

      <ToastContainer />

      {/* Custom DayPicker Styles */}
      <style>
        {`
          .DayPicker-Day { width: 3rem; height: 3rem; margin: 0.25rem; font-size: 1.2rem; }
          .DayPicker-Caption { font-size: 1.6rem; font-weight: bold; margin-bottom: 0.5rem; }
          .DayPicker-Month { margin: 1rem 0; padding: 1rem; border-radius: 1rem; }
          .DayPicker-Day--selected, .DayPicker-Day--range-start, .DayPicker-Day--range-end {
            background: #084d21 !important;
            color: white !important;
            border-radius: 0.5rem;
          }
          .DayPicker-Day--disabled { color: #ccc !important; }
        `}
      </style>
    </div>
  );
};
export default Home;
