import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { ReceiptDocument } from "@/types/receipt";

type ReceiptCardProps = {
  receipt: ReceiptDocument;
  selected?: boolean;
  onSelect?: (checked: boolean) => void;
};

export function ReceiptCard({ receipt, selected = false, onSelect }: ReceiptCardProps) {
  return (
    <Card className="rounded-2xl border-slate-200 bg-white">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <CardTitle>{receipt.storeName}</CardTitle>
            <CardDescription>{new Date(receipt.date).toLocaleDateString()}</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            {onSelect && (
              <input
                aria-label={`Select ${receipt.storeName}`}
                type="checkbox"
                checked={selected}
                onChange={(event) => onSelect(event.target.checked)}
              />
            )}
            <Badge>{receipt.category}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-2 text-sm">
        <p className="font-medium">Total: ${receipt.total.toFixed(2)}</p>
        <p className="text-muted-foreground">Tax: ${Number(receipt.tax ?? 0).toFixed(2)}</p>
        <div className="flex items-center gap-2">
          <Badge className={receipt.needsReview ? "bg-red-100 text-red-700" : "bg-emerald-100 text-emerald-700"}>
            {receipt.needsReview ? "Needs review" : "Auto-verified"}
          </Badge>
          <span className="text-xs text-muted-foreground">Confidence: {Math.round(receipt.extractionConfidence * 100)}%</span>
        </div>
        <div className="space-y-1">
          {receipt.items.slice(0, 3).map((item, index) => (
            <p key={`${item.name}-${index}`} className="text-muted-foreground">
              {item.name}: ${item.price.toFixed(2)}
            </p>
          ))}
          {receipt.items.length > 3 && <p className="text-muted-foreground">+{receipt.items.length - 3} more items</p>}
        </div>
      </CardContent>
    </Card>
  );
}
