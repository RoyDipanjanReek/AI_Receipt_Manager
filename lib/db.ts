import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

// Keep global cache during dev hot-reload so we do not open many connections.
declare global {
  var mongooseConnection:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

const cached = global.mongooseConnection || { conn: null, promise: null };
global.mongooseConnection = cached;

export async function connectDb() {
  if (!MONGODB_URI) {
    throw new Error("Missing MONGODB_URI. Add it in your .env.local file.");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: "ai_receipt_manager",
      bufferCommands: false,
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
