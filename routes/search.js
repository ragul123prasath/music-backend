import express from "express";
import supabase from "../config/supabase.js";

const router = express.Router();

router.get("/search", async (req, res) => {
  try {
    const q = req.query.q;

    if (!q) return res.json([]);

    const { data, error } = await supabase
      .from("tracks")
      .select("*")
      .or(`title.ilike.%${q}%,artist.ilike.%${q}%,category.ilike.%${q}%`);

    if (error) throw error;

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
