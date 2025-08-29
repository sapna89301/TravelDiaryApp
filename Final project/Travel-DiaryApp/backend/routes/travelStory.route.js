import express from "express";
import { verifyToken } from "../utils/verifyUser.js";
import {
  addTravelStory,
  deleteImage,
  deleteTravelStory,
  editTravelStory,
  filterTravelStories,
  getAllTravelStory,
  imageUpload,
  searchTravelStory,
  updateIsFavourite,
} from "../controllers/travelStory.controller.js";
import upload from "../multer.js";

const router = express.Router();

// Image upload
router.post("/image-upload", upload.single("image"), imageUpload);

// Delete image
router.delete("/delete-image", deleteImage);

// Add travel story (mood & weather can be sent in body)
router.post("/add", verifyToken, addTravelStory);

// Get all travel stories
router.get("/get-all", verifyToken, getAllTravelStory);

// Edit travel story (mood & weather can be sent in body)
router.post("/edit-story/:id", verifyToken, editTravelStory);

// Delete travel story
router.delete("/delete-story/:id", verifyToken, deleteTravelStory);

// Update favorite
router.put("/update-is-favourite/:id", verifyToken, updateIsFavourite);

// Search travel story
router.get("/search", verifyToken, searchTravelStory);

// Filter travel stories by date
router.get("/filter", verifyToken, filterTravelStories);

export default router;
