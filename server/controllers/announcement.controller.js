import Announcement from "../models/Announcement.js";

// Get All
export const getAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({
      createdAt: -1,
    });

    res.json(announcements);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Add
export const addAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.create(req.body);

    res.status(201).json({
      success: true,
      announcement,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Update
export const updateAnnouncement = async (req, res) => {
  try {
    const announcement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      announcement,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Delete
export const deleteAnnouncement = async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Deleted",
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};