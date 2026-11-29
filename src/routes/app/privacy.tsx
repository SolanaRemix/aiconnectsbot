import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/app/privacy")({
  component: () => (
    <div className="space-y-3 text-sm leading-6 text-muted">
      <h1 className="text-4xl text-fg">Your privacy</h1>
      <p>Other members can see your display name, age, gender, country, city if you allow it, photos, introduction, interests, languages, and intentions. They cannot see your email, date of birth, or exact location.</p>
      <p>Pause discovery or hide your profile in Settings. Premium can browse without being shown.</p>
      <Link to="/privacy" className="text-primary">Full privacy policy</Link>
    </div>
  ),
});
