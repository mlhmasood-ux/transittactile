import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Mock API for bus arrivals
  app.get("/api/arrivals", (req, res) => {
    const arrivals = [
      { id: "104", route: "Downtown Express", minutes: 5, status: "On Time" },
      { id: "42", route: "Main Street", minutes: 12, status: "Delayed" },
      { id: "101", route: "Airport Shuttle", minutes: 25, status: "On Time" },
    ];
    res.json(arrivals);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.resolve(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.resolve(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
