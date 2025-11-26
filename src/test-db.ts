import { AppDataSource } from "./db/data-source";

async function testConnection() {
  try {
    if (!AppDataSource.isInitialized) {
      await AppDataSource.initialize();
    }

    console.log("Database connection successful!");
    await AppDataSource.destroy();
    process.exit(0);
  } catch (error) {
    console.error("Failed to connect to the database:", error);
    process.exit(1);
  }
}

void testConnection();
