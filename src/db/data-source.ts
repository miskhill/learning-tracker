import "reflect-metadata";
import { DataSource } from "typeorm";
import dns from "dns";
import * as dotenv from "dotenv";
import { Topic } from "../entities/Topic";
import { Flashcard } from "../entities/Flashcard";

if (typeof dns.setDefaultResultOrder === "function") {
  dns.setDefaultResultOrder("ipv4first");
}

dotenv.config();

const toBoolean = (value: string | undefined, defaultValue: boolean) => {
  if (value === undefined) {
    return defaultValue;
  }
  return value.trim().toLowerCase() === "true";
};

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "postgres",
  database: process.env.DB_NAME || "learning_tracker",
  synchronize: toBoolean(process.env.DB_SYNCHRONIZE, false),
  logging: toBoolean(process.env.DB_LOGGING, process.env.NODE_ENV === "development"),
  entities: [Topic, Flashcard],
  ssl: { rejectUnauthorized: false },
  migrations: ["src/migrations/**/*.ts"],
  subscribers: [],
});

// Supabase code - moved to Render now but just in case.
if (process.env.DATABASE_URL) {
  Object.assign(AppDataSource.options, {
    url: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false,
    },
  });
}
