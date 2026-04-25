import Link from "next/link";
import { ArrowRight, BarChart3, Sparkles, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl border bg-card p-8 card-shadow">
        <p className="mb-2 inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          Beginner-friendly full-stack starter
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">AI Receipt Manager</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Upload a receipt, let AI extract line items and totals, review edits, and track spending in a clean dashboard.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/upload">1
            <Button className="gap-2">
              Start Upload <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline">Open Dashboard</Button>
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Upload className="h-4 w-4" />
              Upload
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Drag-and-drop image/PDF receipts with instant preview and local file persistence.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4" />
              AI Extract
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            OpenAI Vision turns receipt images into structured JSON for quick manual review.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Track totals, monthly spending, and category split in a responsive dashboard.
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
