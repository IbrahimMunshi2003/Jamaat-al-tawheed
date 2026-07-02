import mongoose from "mongoose";

const settingsSchema = new mongoose.Schema(
  {
    organizationName: {
      type: String,
      default: "Jama'at al-Tawheed",
    },

    slogan: {
      type: String,
      default: "Calling Towards Tawheed",
    },

    address: String,

    phone: String,

    email: String,

    website: String,

    youtube: String,

    facebook: String,

    instagram: String,

    telegram: String,

    logo: String,

    heroImage: String,

    about: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Settings", settingsSchema);