"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { sendJson } from "@/lib/send-json";

export default function DeleteRecipeButton({ id }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleDelete() {
    setPending(true);
    setFailed(false);
    const res = await sendJson(`/api/recipes/${id}`, "DELETE");
    // 404 means it's already gone, which is the outcome the user asked for.
    if (res.ok || res.status === 404) {
      router.push("/recipes");
      router.refresh();
      return;
    }
    setPending(false);
    setFailed(true);
  }

  if (!confirming) {
    return (
      <Button variant="outline" onClick={() => setConfirming(true)}>
        Delete
      </Button>
    );
  }

  return (
    <div role="group" aria-label="Confirm delete" className="flex items-center gap-2">
      <span className="text-sm font-medium" aria-live="polite">
        {failed ? "Couldn't delete. Try again?" : "Delete for good?"}
      </span>
      {/* Focus the safe choice so a double Enter can't delete by accident. */}
      <Button variant="outline" onClick={() => setConfirming(false)} disabled={pending} autoFocus>
        Keep it
      </Button>
      <Button variant="ink" onClick={handleDelete} disabled={pending}>
        {pending ? "Deleting…" : "Yes, delete"}
      </Button>
    </div>
  );
}
