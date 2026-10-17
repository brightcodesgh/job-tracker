import mongoose from "mongoose";

const shutdown = async (signal: string) => {
  console.log(`${signal} received, shutting down...`);
  try {
    await mongoose.connection.close();
    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("Error during MongoDB disconnect:", error);
  } finally {
    process.exit(0);
  }
};

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));
