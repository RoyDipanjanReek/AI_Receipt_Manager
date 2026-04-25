import { Bell, Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

type NavbarProps = {
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: () => void;
  onOpenUpload: () => void;
  userLabel: string;
};

export function Navbar({ searchValue, onSearchChange, onSearchSubmit, onOpenUpload, userLabel }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="flex flex-wrap items-center justify-end gap-2">
        <div className="flex h-10 min-w-[220px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 sm:min-w-[300px]">
          <Search className="h-4 w-4 text-slate-500" aria-hidden="true" />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") onSearchSubmit();
            }}
            placeholder="Search receipts..."
            className="w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
          />
        </div>
        <button className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-600 transition-all duration-200 hover:bg-slate-100">
          <Bell className="h-4 w-4" aria-hidden="true" />
        </button>
        <div className="inline-flex h-10 items-center rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700">
          {userLabel}
        </div>
        <Button onClick={onOpenUpload} className="h-10 rounded-xl bg-emerald-600 px-4 text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-500">
          <Upload className="mr-2 h-4 w-4" aria-hidden="true" />
          Upload
        </Button>
      </div>
    </header>
  );
}
