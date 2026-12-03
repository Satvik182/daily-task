
const express = require("express");

const requestLogger = require("./middleware/requestLogger");
const errorHandler = require("./middleware/errorHandler");
const documentRoutes = require("./routes/documents");

const app = express();

app.use(express.json());
app.use(requestLogger);
app.use("/api/documents", documentRoutes);
app.use(errorHandler);

// Start the server only when this file is run directly.
if (require.main === module) {
  const PORT = 3000;

  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
