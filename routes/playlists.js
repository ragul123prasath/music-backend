import express from "express";

const router = express.Router();

let playlists = [
  {
    id: 1,
    name: "My Favorites",
    tracks: []
  }
];

// Get all playlists
router.get("/", (req, res) => {
  res.json(playlists);
});

// Create playlist
router.post("/", (req, res) => {
  const { name } = req.body;

  const newPlaylist = {
    id: Date.now(),
    name,
    tracks: []
  };

  playlists.push(newPlaylist);
  res.json(newPlaylist);
});

// Get playlist by id
router.get("/:id", (req, res) => {
  const playlist = playlists.find(p => p.id == req.params.id);
  res.json(playlist);
});

// Add track to playlist
router.post("/:id/add", (req, res) => {
  const playlist = playlists.find(p => p.id == req.params.id);
  playlist.tracks.push(req.body.track);
  res.json(playlist);
});

// Remove track
router.post("/:id/remove", (req, res) => {
  const playlist = playlists.find(p => p.id == req.params.id);
  playlist.tracks = playlist.tracks.filter(
    t => t.id !== req.body.trackId
  );
  res.json(playlist);
});

export default router;
