
const express = require("express");
const pool = require("./db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Application and database health check
app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      status: "healthy",
      database: "connected",
      service: "transport-api"
    });
  } catch (error) {
    res.status(503).json({
      status: "unhealthy",
      database: "disconnected"
    });
  }
});

// Get all transport routes
app.get("/api/routes", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM routes ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch routes" });
  }
});

// Add a transport route
app.post("/api/routes", async (req, res) => {
  try {
    const { route_name, source, destination, transport_type } = req.body;

    if (!route_name || !source || !destination || !transport_type) {
      return res.status(400).json({ error: "All route fields are required" });
    }

    const result = await pool.query(
      `INSERT INTO routes (route_name, source, destination, transport_type)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [route_name, source, destination, transport_type]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: "Could not create route" });
  }
});

// Get all service disruption notices
app.get("/api/disruptions", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT d.*, r.route_name
       FROM disruptions d
       LEFT JOIN routes r ON d.route_id = r.id
       ORDER BY d.id`
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: "Could not fetch disruptions" });
  }
});

// Add a disruption notice
app.post("/api/disruptions", async (req, res) => {
  try {
    const { route_id, description, severity, status = "active" } = req.body;

    if (!route_id || !description || !severity) {
      return res.status(400).json({
        error: "route_id, description and severity are required"
      });
    }

    const result = await pool.query(
      `INSERT INTO disruptions (route_id, description, severity, status)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [route_id, description, severity, status]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === "23503") {
      return res.status(400).json({ error: "Route does not exist" });
    }

    res.status(500).json({ error: "Could not create disruption" });
  }
});

app.get("/", (req, res) => {
  res.json({ message: "Public Transport Companion API is running" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Transport API running on port ${PORT}`);
});
