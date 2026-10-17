export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    console.log("Pre-warming database connections...");
    try {
      const { default: connectDB } = await import("@/lib/db/db");
      await import("@/appShutdown");
      await connectDB();
      await import("@/lib/auth/auth"); // resolves TLA, warms shared client
      console.log("Database connections ready!");
    } catch (error) {
      console.error("Failed to pre-warm database connections:", error);
    }
  }
}
