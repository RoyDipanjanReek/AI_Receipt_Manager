import mongoose from "mongoose";

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  console.error("Missing MONGODB_URI.");
  process.exit(1);
}

async function run() {
  await mongoose.connect(mongoUri, { dbName: "ai_receipt_manager", bufferCommands: false });

  const receipts = mongoose.connection.collection("receipts");
  await receipts.createIndex({ userId: 1, date: -1 }, { name: "user_date_desc" });
  await receipts.createIndex({ userId: 1, category: 1, date: -1 }, { name: "user_category_date" });
  await receipts.createIndex({ userId: 1, needsReview: 1, date: -1 }, { name: "user_review_date" });
  await receipts.createIndex({ userId: 1, storeName: "text", "items.name": "text" }, { name: "user_text_search" });

  const users = mongoose.connection.collection("users");
  await users.createIndex({ email: 1 }, { name: "unique_email", unique: true });

  console.log("Migration complete: indexes ensured.");
  await mongoose.disconnect();
}

run().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
