import { createFileRoute, Link } from "@tanstack/react-router";
import { btnClass, Panel, useApp } from "@/components/connect/chrome";

export const Route = createFileRoute("/app/")({ component: AppHome });

function AppHome() {
  const { snapshot } = useApp();
  if (!snapshot) return null;
  const profile = snapshot.profile;
  return (
    <div className="space-y-4">
      <div>
        <p className="text-sm text-primary">{snapshot.planName}</p>
        <h1 className="text-4xl">{profile ? `Hello, ${profile.displayName}` : "Welcome"}</h1>
        <p className="mt-2 text-muted">{snapshot.likesRemaining} likes left today, plus {snapshot.bonusLikes} extra. AI assists left this month: {snapshot.aiRemaining === null ? "unavailable" : snapshot.aiRemaining}.</p>
      </div>
      {profile?.moderationStatus === "review" ? <p className="rounded-card border border-warning/40 p-4 text-sm text-warning">Your profile is in review, so it is hidden from discovery.</p> : null}
      {snapshot.emailVerified ? null : <p className="rounded-card border border-warning/40 p-4 text-sm text-warning">Your email is not verified. There is no verified-email badge, and a mailer is not connected.</p>}
      <Panel title="Today">
        <div className="flex flex-wrap gap-2">
          <Link to="/app/discover" className={btnClass()}>Discover</Link>
          <Link to="/app/likes" className={btnClass("ghost")}>Likes</Link>
          <Link to="/app/notifications" className={btnClass("ghost")}>Notifications ({snapshot.unreadNotifications})</Link>
        </div>
      </Panel>
      <Panel title="Practice cards">
        <p className="text-sm text-muted">The deck includes labeled practice profiles so you can try discovery before other members arrive. They are not people, they do not like you back, and they are excluded from registration counts.</p>
      </Panel>
    </div>
  );
}
