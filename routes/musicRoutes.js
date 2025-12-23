import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

/**
 * Normalize category values
 * pop, " rock ", null → Pop, Rock, Pop
 */
function normalizeCategory(category) {
  if (!category) return "Pop"; // default category

  return category
    .toString()
    .trim()
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

router.get("/tracks", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tracks")
      .select("*");

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    // 🔥 Normalize category before sending to frontend
    const normalizedData = (data || []).map((track) => ({
      ...track,
      category: normalizeCategory(track.category),
    }));

    res.json(normalizedData);
  } catch (err) {
    console.error("Music fetch error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
