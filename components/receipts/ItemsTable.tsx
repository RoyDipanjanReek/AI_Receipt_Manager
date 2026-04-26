type ItemsTableProps = {
  items: Array<{ name: string; price: number }>;
};

export function ItemsTable({ items }: ItemsTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200">
      <div className="grid grid-cols-[1fr_auto] bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
        <p>Item Name</p>
        <p>Price</p>
      </div>
      <div className="max-h-64 overflow-y-auto">
        {items.map((item, index) => (
          <div key={`${item.name}-${index}`} className="grid grid-cols-[1fr_auto] border-t border-slate-100 px-4 py-2 text-sm text-slate-700">
            <p className="truncate pr-3">{item.name}</p>
            <p>₹{item.price.toFixed(2)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
