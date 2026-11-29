import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { askAssistant, deleteMyPhoto, reorderMyPhotos, saveMyProfile, uploadMyPhoto } from "@/lib/connect/api";
import { compressImage } from "@/lib/connect/images";
import { btnClass, useApp } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/profile")({ component: Profile });

function Profile() {
  const { snapshot, reload } = useApp();
  const profile = snapshot?.profile;
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [draft, setDraft] = useState<string | null>(null);
  if (!profile) return <Link to="/app/onboarding" className={btnClass()}>Create your profile</Link>;
  return (
    <div className="space-y-4">
      <h1 className="text-4xl">{profile.displayName}</h1>
      <p className="text-sm text-muted">{profile.moderationStatus === "approved" ? "Visible when discovery is on." : `Moderation: ${profile.moderationStatus}`}</p>
      <div className="grid grid-cols-2 gap-2">
        {profile.photos.map((photo, index) => (
          <div key={photo.id} className="space-y-2">
            <img src={photo.dataUrl} alt="" className="aspect-square w-full rounded-card object-cover" />
            <div className="flex gap-2 text-xs">
              <button type="button" disabled={index === 0} onClick={async () => {
                const ids = profile.photos.map((item) => item.id);
                [ids[index - 1], ids[index]] = [ids[index], ids[index - 1]];
                await reorderMyPhotos({ data: { ids } });
                reload();
              }}>Earlier</button>
              <button type="button" className="text-danger" onClick={async () => { await deleteMyPhoto({ data: { photoId: photo.id } }); reload(); }}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={async (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const dataUrl = await compressImage(file);
        const result = await uploadMyPhoto({ data: { dataUrl } });
        if (!result.ok) toast.error(result.error);
        else reload();
      }} />
      <textarea className="w-full rounded-xl border border-line bg-bg px-3 py-3" rows={5} value={bio} onChange={(event) => setBio(event.target.value)} />
      {draft ? (
        <div className="rounded-card border border-accent/40 p-3 text-sm">
          <p className="text-accent-2">Draft from Grok — nothing is published until you save.</p>
          <p className="mt-2">{draft}</p>
          <button type="button" className={btnClass("ghost")} onClick={() => { setBio(draft); setDraft(null); }}>Use this draft</button>
        </div>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={btnClass()} onClick={async () => {
          const result = await saveMyProfile({ data: { bio } });
          if (!result.ok) toast.error(result.error);
          else {
            toast.success("Saved.");
            reload();
          }
        }}>Save introduction</button>
        <button type="button" className={btnClass("ghost")} onClick={async () => {
          const result = await askAssistant({ data: { feature: "improve_intro", content: bio || profile.bio } });
          if (!result.ok) toast.error(result.error);
          else setDraft(result.data.text);
        }}>Improve with Grok</button>
      </div>
      <div className="flex flex-wrap gap-3 text-sm text-primary">
        <Link to="/app/settings">Settings</Link>
        <Link to="/app/premium">Premium</Link>
        <Link to="/app/vip">VIP</Link>
        <Link to="/app/referral">Referral</Link>
        <Link to="/app/privacy">Privacy</Link>
        <Link to="/app/support">Support</Link>
        <Link to="/app/delete">Delete account</Link>
        {snapshot?.adminRole || snapshot?.canClaimOwner ? <Link to="/admin">Admin</Link> : null}
      </div>
    </div>
  );
}
