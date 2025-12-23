import express from "express";
import cors from "cors";

import musicRoutes from "./routes/musicRoutes.js";
import podcastRoutes from "./routes/podcastRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/music", musicRoutes);
app.use("/api/podcasts", podcastRoutes);

// Health check
app.get("/api/test", (req, res) => {
  res.json({ status: "API working" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
