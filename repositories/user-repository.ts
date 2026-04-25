import { connectDb } from "@/lib/db";
import User from "@/models/User";

export async function findUserByEmail(email: string) {
  await connectDb();
  return User.findOne({ email }).lean();
}

export async function createUserRecord(input: { name: string; email: string; passwordHash: string }) {
  await connectDb();
  return User.create(input);
}
