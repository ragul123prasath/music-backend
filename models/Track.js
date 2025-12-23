import mongoose from "mongoose";

const trackSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    artist: {
      type: String,
      required: true,
    },
    category: {
      type: String, // Music / Podcast
      required: true,
    },
    audioUrl: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Track", trackSchema);
