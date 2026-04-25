"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export function AuthControls() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    async function loadSession() {
      try {
        const response = await fetch("/api/auth/me", { cache: "no-store" });
        const result = (await response.json()) as { user: { email: string } | null };
        setUserEmail(result.user?.email ?? null);
      } finally {
        setIsLoading(false);
      }
    }
    void loadSession();
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUserEmail(null);
    router.push("/login");
    router.refresh();
  }

  if (isLoading) {
    return <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">Loading user...</span>;
  }

  if (!userEmail) {
    return (
      <div className="flex items-center gap-2">
        <Link href="/login">
          <Button size="sm" variant="outline" className="font-semibold">
            Login
          </Button>
        </Link>
        <Link href="/register">
          <Button size="sm" className="font-semibold">Register</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <span className="max-w-40 truncate rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
        {userEmail}
      </span>
      <Button size="sm" variant="outline" className="font-semibold" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
