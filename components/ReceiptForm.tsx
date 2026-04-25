"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import type { ReceiptInput } from "@/types/receipt";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ReceiptFormProps = {
  initialData: ReceiptInput;
  onSave: (data: ReceiptInput) => Promise<{ success: boolean; message: string }>;
};

export function ReceiptForm({ initialData, onSave }: ReceiptFormProps) {
  const [formData, setFormData] = useState<ReceiptInput>(initialData);
  const [isSaving, setIsSaving] = useState(false);

  const calculatedItemsTotal = useMemo(
    () => formData.items.reduce((sum, item) => sum + Number(item.price || 0), 0),
    [formData.items],
  );

  function updateItem(index: number, key: "name" | "price", value: string) {
    const nextItems = [...formData.items];
    if (key === "price") {
      nextItems[index] = { ...nextItems[index], price: Number(value || 0) };
    } else {
      nextItems[index] = { ...nextItems[index], name: value };
    }
    setFormData({ ...formData, items: nextItems });
  }

  function addItem() {
    setFormData({
      ...formData,
      items: [...formData.items, { name: "", price: 0 }],
    });
  }

  function removeItem(index: number) {
    setFormData({
      ...formData,
      items: formData.items.filter((_, currentIndex) => currentIndex !== index),
    });
  }

  async function handleSubmit() {
    setIsSaving(true);
    try {
      const response = await onSave(formData);
      if (!response.success) {
        throw new Error(response.message);
      }
      toast.success(response.message);
      localStorage.removeItem("pendingReceipt");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Save failed.";
      toast.error(message);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card className="rounded-3xl border-slate-200 bg-white">
      <CardHeader>
        <CardTitle className="text-slate-900">3. Review and Edit</CardTitle>
        <CardDescription className="text-slate-600">Adjust any extracted values before saving.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5 text-slate-800">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="storeName">Store Name</Label>
            <Input
              id="storeName"
              value={formData.storeName}
              onChange={(event) => setFormData({ ...formData, storeName: event.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={formData.date}
              onChange={(event) => setFormData({ ...formData, date: event.target.value })}
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Items</Label>
            <Button variant="secondary" size="sm" type="button" onClick={addItem}>
              Add Item
            </Button>
          </div>
          {formData.items.map((item, index) => (
            <div key={`${item.name}-${index}`} className="grid grid-cols-12 gap-2">
              <Input
                className="col-span-7"
                value={item.name}
                onChange={(event) => updateItem(index, "name", event.target.value)}
                placeholder="Item name"
              />
              <Input
                className="col-span-3"
                type="number"
                min={0}
                step="0.01"
                value={item.price}
                onChange={(event) => updateItem(index, "price", event.target.value)}
                placeholder="Price"
              />
              <Button
                className="col-span-2"
                type="button"
                variant="outline"
                onClick={() => removeItem(index)}
                disabled={formData.items.length === 1}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <Label htmlFor="tax">Tax</Label>
            <Input
              id="tax"
              type="number"
              min={0}
              step="0.01"
              value={formData.tax ?? ""}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  tax: event.target.value ? Number(event.target.value) : null,
                })
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input
              id="category"
              value={formData.category ?? "General"}
              onChange={(event) => setFormData({ ...formData, category: event.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="total">Total</Label>
            <Input
              id="total"
              type="number"
              min={0}
              step="0.01"
              value={formData.total}
              onChange={(event) => setFormData({ ...formData, total: Number(event.target.value || 0) })}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="confidence">AI Confidence (0 to 1)</Label>
            <Input
              id="confidence"
              type="number"
              min={0}
              max={1}
              step="0.01"
              value={formData.extractionConfidence}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  extractionConfidence: Number(event.target.value || 0),
                })
              }
            />
          </div>
          <label className="mt-8 flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={formData.needsReview}
              onChange={(event) =>
                setFormData({
                  ...formData,
                  needsReview: event.target.checked,
                })
              }
            />
            Mark as needs manual review
          </label>
        </div>

        <p className="text-xs text-slate-500">
          Quick check: item subtotal = {calculatedItemsTotal.toFixed(2)} (you can still override total).
        </p>

        <div className="sticky bottom-0 z-10 -mx-6 border-t border-slate-200 bg-white/95 px-6 pb-1 pt-4 backdrop-blur">
          <Button type="button" onClick={handleSubmit} disabled={isSaving} className="w-full">
            {isSaving ? "Saving..." : "Save Receipt"}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
