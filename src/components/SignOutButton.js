"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { serverErrorMessage, signOut } from "@/lib/auth-client";
import Button from "@/components/ui/Button";

export default function SignOutButton() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function handleSignOut() {
    setError("");
    setPending(true);
    const { error } = await signOut();
    // The session may still be live, so don't show the sign-in page as if it had ended.
    if (error) {
      setError(serverErrorMessage(error) ?? "Try again in a moment.");
      setPending(false);
      return;
    }
    router.replace("/login");
    router.refresh();
  }

  return (
    <>
      <Button variant="bar" onClick={handleSignOut} disabled={pending}>
        {pending ? "Signing out…" : "Sign out"}
      </Button>
      {/* Hangs below the sticky top bar, so the bar keeps its height. */}
      {error && (
        <p
          role="alert"
          className="absolute top-full right-4 mt-2 max-w-xs rounded-lg bg-terracotta-dark px-4 py-3 text-sm text-cream sm:right-6"
        >
          You may still be signed in. {error}
        </p>
      )}
    </>
  );
}
