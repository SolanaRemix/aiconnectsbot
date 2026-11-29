import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { removeAccount } from "@/lib/connect/api";
import { signOut } from "@/lib/auth/client";
import { btnClass } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/delete")({ component: DeleteAccount });

function DeleteAccount() {
  const [confirm, setConfirm] = useState("");
  return (
    <form className="space-y-3" onSubmit={async (event) => {
      event.preventDefault();
      const result = await removeAccount({ data: { confirm } });
      if (!result.ok) toast.error(result.error);
      else {
        toast.success("Account deleted.");
        await signOut("/");
      }
    }}>
      <h1 className="text-4xl">Delete account</h1>
      <p className="text-sm text-muted">Photos, introduction, location, and the text of your messages are removed. Payment records stay. Type DELETE to confirm.</p>
      <input className="w-full rounded-xl border border-line bg-bg px-3 py-3" value={confirm} onChange={(event) => setConfirm(event.target.value)} />
      <button className={btnClass("danger")} type="submit">Delete my account</button>
    </form>
  );
}
