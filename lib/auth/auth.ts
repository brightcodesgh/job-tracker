import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import type { Db, MongoClient } from "mongodb";
import { getMongoClient } from "@/lib/db/db";

// Top-level await: resolved once per process. Every importer of `auth`
// gets the finished object — no function call, no re-await, anywhere.
const client = await getMongoClient();
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db as unknown as Db, {
    client: client as unknown as MongoClient,
  }),
  emailAndPassword: { enabled: true },
});
