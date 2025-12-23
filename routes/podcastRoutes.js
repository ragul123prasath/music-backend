import express from "express";
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: "p1",
      title: "Tech Talk",
      artist: "Podcast Host",
      category: "Podcast",
      audio_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    },
  ]);
});

export default router;
