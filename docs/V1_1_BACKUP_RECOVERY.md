# V1.1 backup and recovery

`productionReady = false`. No backup was taken or restored in this workspace. `DATABASE_URL` is unset, so there is no production database here to snapshot.

## What to rely on

- When the host injects `DATABASE_URL`, use that Postgres provider's automated backups and a tested restore. The application does not ship its own backup worker.
- PGLite in preview is disposable. Do not treat it as the system of record.
- Migrations are forward-only and applied once by filename: `0001_auth.sql`, `0002_gods_connect.sql`, `0003_bot_identity.sql`. V1.1 did not add a migration. Do not edit an applied file. Add `0004_*.sql` if a later change needs schema.
- `npm run build` runs migrations only when `DATABASE_URL` is set. A failed migration stops that step. Do not hand-delete `_migrations` rows to force a replay.

## Restore

1. Restore the database to a new instance or to the provider's documented point in time.
2. Point `DATABASE_URL` at the restored instance.
3. Deploy the same application build. Migrations that are already recorded will not run again.
4. Confirm `/api/v1/ready`, an owner row, and that `site_settings.bot_username` is still `AiConnectsBot`.
5. If the webhook secret was rotated, press Register again. If it was not, `getWebhookInfo` should still match.

## Rollback of a bad release

- Roll the deployment back to the previous build. Do not drop tables to "undo" a release.
- If a new migration has already been applied, restore the database from the backup taken before that migration, then deploy the previous build. Writing a reverse SQL script without a backup is not a tested rollback.
- Payment and match rows should not be edited by hand to fake a refund or a match. Use the admin refund path or the product unmatch path so the audit log stays true.

## Deletion

Account deletion is not a backup. It anonymizes the member and keeps the payment ledger. A database restore can bring that profile back, which the operator must account for in the privacy policy before launch.
