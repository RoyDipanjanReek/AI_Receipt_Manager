export type ReceiptItem = {
  name: string;
  price: number;
};

export type ReceiptInput = {
  storeName: string;
  date: string;
  items: ReceiptItem[];
  total: number;
  tax: number | null;
  imageUrl: string;
  category?: string;
  extractionConfidence: number;
  needsReview: boolean;
};

export type ExtractedReceipt = {
  store_name: string | null;
  date: string | null;
  items: Array<{ name: string | null; price: number | null }> | null;
  total: number | null;
  tax: number | null;
};

export type ReceiptDocument = {
  _id: string;
  userId: string;
  storeName: string;
  date: string;
  items: ReceiptItem[];
  total: number;
  tax: number | null;
  imageUrl: string;
  category: string;
  extractionConfidence: number;
  needsReview: boolean;
  createdAt: string;
  updatedAt: string;
};
