
import "dotenv/config";
import http from "http";
import app from "./app";

// Server Configuration
const PORT = Number(process.env.PORT) || 5000;
const HOST = process.env.HOST || "0.0.0.0";

// Create HTTP Server
const server = http.createServer(app);

// Start Server
server.listen(PORT, HOST, () => {
  console.log("----------------------------------------");
  console.log(" Tourism Booking Platform API");
  console.log("----------------------------------------");
  console.log(` Environment : ${process.env.NODE_ENV || "development"}`);
  console.log(` Server URL  : http://localhost:${PORT}`);
  console.log(` Health API  : http://localhost:${PORT}/api/health`);
  console.log("----------------------------------------");
});

// Handle Server Errors
server.on("error", (error: NodeJS.ErrnoException) => {
  console.error("Server startup error:", error.message);
  process.exit(1);
});

// Graceful Shutdown
const shutdown = (signal: string): void => {
  console.log(`\n${signal} received. Shutting down server...`);

  server.close((error) => {
    if (error) {
      console.error("Error during server shutdown:", error);
      process.exitCode = 1;
      return;
    }

    console.log("HTTP server closed successfully.");
    process.exitCode = 0;
  });
};

// Handle Termination Signals
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

// Handle Unexpected Errors
process.on("unhandledRejection", (reason: unknown) => {
  console.error("Unhandled Promise Rejection:", reason);
  server.close(() => process.exit(1));
});

process.on("uncaughtException", (error: Error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});
