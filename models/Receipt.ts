import mongoose, { Model, Schema } from "mongoose";

type ReceiptItemDb = {
  name: string;
  price: number;
};

export type ReceiptDb = {
  userId: string;
  storeName: string;
  date: Date;
  items: ReceiptItemDb[];
  total: number;
  tax: number | null;
  imageUrl: string;
  category: string;
  extractionConfidence: number;
  needsReview: boolean;
  createdAt: Date;
  updatedAt: Date;
};

const receiptItemSchema = new Schema<ReceiptItemDb>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const receiptSchema = new Schema<ReceiptDb>(
  {
    userId: { type: String, required: true, index: true },
    storeName: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    items: { type: [receiptItemSchema], default: [] },
    total: { type: Number, required: true, min: 0 },
    tax: { type: Number, default: null, min: 0 },
    imageUrl: { type: String, required: true },
    category: { type: String, default: "General" },
    extractionConfidence: { type: Number, required: true, min: 0, max: 1, default: 0.7 },
    needsReview: { type: Boolean, required: true, default: true, index: true },
  },
  {
    timestamps: true,
  },
);

// Indexes for faster production queries.
receiptSchema.index({ userId: 1, date: -1 });
receiptSchema.index({ userId: 1, category: 1, date: -1 });
receiptSchema.index({ userId: 1, needsReview: 1, date: -1 });
receiptSchema.index({ userId: 1, storeName: "text", "items.name": "text" });

const Receipt: Model<ReceiptDb> =
  mongoose.models.Receipt || mongoose.model<ReceiptDb>("Receipt", receiptSchema);

export default Receipt;
