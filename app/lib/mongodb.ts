"use server";

import { MongoClient } from "mongodb";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set.");
}

const globalForMongo = globalThis as unknown as {
  mongoClient?: MongoClient;
  mongoClientPromise?: Promise<MongoClient>;
};

const mongoClient = globalForMongo.mongoClient ?? new MongoClient(databaseUrl);
const mongoClientPromise =
  globalForMongo.mongoClientPromise ?? mongoClient.connect();

if (process.env.NODE_ENV !== "production") {
  globalForMongo.mongoClient = mongoClient;
  globalForMongo.mongoClientPromise = mongoClientPromise;
}

export async function getMongoClient() {
  return mongoClientPromise;
}
