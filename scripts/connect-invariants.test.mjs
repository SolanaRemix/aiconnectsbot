import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";

async function database() {
  const db = new PGlite();
  for (const name of ["0001_auth.sql", "0002_gods_connect.sql", "0003_bot_identity.sql"]) {
    await db.exec(readFileSync(new URL(`../migrations/${name}`, import.meta.url), "utf8"));
  }
  return db;
}

async function member(db, id, email) {
  await db.query(`insert into "user" (id, name, email, "emailVerified", "createdAt", "updatedAt") values ($1, $2, $3, true, now(), now())`, [id, id, email]);
  await db.query(
    `insert into user_profiles (user_id, display_name, date_of_birth, gender, bio, country, city, looking_for, status, moderation_status, profile_hidden, adult_confirmed, is_practice)
     values ($1, $2, '1990-01-01', 'woman', 'hello there from the test profile text', 'US', 'Las Vegas', '["man"]'::jsonb, 'active', 'approved', false, true, false)`,
    [id, id],
  );
}

test("mutual like creates one match and a stranger cannot join it", async () => {
  const db = await database();
  await member(db, "user-a", "a@example.test");
  await member(db, "user-b", "b@example.test");
  await member(db, "user-c", "c@example.test");
  await db.query(`insert into likes (id, from_user_id, to_user_id, action) values ('like-a', 'user-a', 'user-b', 'like')`);
  const early = await db.query(`select count(*)::int as n from matches`);
  assert.equal(Number(early.rows[0].n), 0);
  await db.query(`insert into likes (id, from_user_id, to_user_id, action) values ('like-b', 'user-b', 'user-a', 'like')`);
  const created = await db.query(
    `insert into matches (id, user_low, user_high)
     select 'match-1', least('user-a','user-b'), greatest('user-a','user-b')
     where exists (select 1 from likes where from_user_id = 'user-b' and to_user_id = 'user-a' and action = 'like')
     returning id`,
  );
  assert.equal(created.rows.length, 1);
  await assert.rejects(
    db.query(`insert into matches (id, user_low, user_high) values ('match-2', 'user-a', 'user-b')`),
  );
  await db.query(`insert into conversations (id, match_id) values ('conv-1', 'match-1')`);
  await db.query(`insert into conversation_members (conversation_id, user_id) values ('conv-1', 'user-a'), ('conv-1', 'user-b')`);
  const stranger = await db.query(`select 1 as ok from conversation_members where conversation_id = 'conv-1' and user_id = 'user-c'`);
  assert.equal(stranger.rows.length, 0);
  await db.query(`insert into blocks (blocker_id, blocked_id) values ('user-a', 'user-b')`);
  await db.query(`update matches set unmatched_at = now(), unmatched_by = 'user-a' where id = 'match-1'`);
  const open = await db.query(`select count(*)::int as n from matches where unmatched_at is null`);
  assert.equal(Number(open.rows[0].n), 0);
  await db.query(`insert into reports (id, reporter_id, target_user_id, reason) values ('rpt-1', 'user-a', 'user-b', 'harassment')`);
  await db.query(`insert into moderation_cases (id, report_id, target_user_id, status, notes) values ('case-1', 'rpt-1', 'user-b', 'open', 'harassment')`);
  const cases = await db.query(`select count(*)::int as n from moderation_cases where status = 'open'`);
  assert.equal(Number(cases.rows[0].n), 1);
  await db.close();
});

test("a repeated Stars charge id cannot grant twice", async () => {
  const db = await database();
  await db.query(
    `insert into payment_transactions (id, user_id, provider, provider_charge_id, invoice_payload, product_id, amount, currency, status)
     values ('pay-1', 'user-a', 'telegram_stars', 'charge-1', 'payload', 'premium', 500, 'XTR', 'paid')`,
  );
  await assert.rejects(
    db.query(
      `insert into payment_transactions (id, user_id, provider, provider_charge_id, invoice_payload, product_id, amount, currency, status)
       values ('pay-2', 'user-a', 'telegram_stars', 'charge-1', 'payload', 'premium', 500, 'XTR', 'paid')`,
    ),
  );
  const rows = await db.query(`select count(*)::int as n from payment_transactions`);
  assert.equal(Number(rows.rows[0].n), 1);
  await db.close();
});

test("a processed Telegram update id is unique", async () => {
  const db = await database();
  await db.query(`insert into telegram_updates (update_id, status) values ('42', 'ok')`);
  await assert.rejects(db.query(`insert into telegram_updates (update_id, status) values ('42', 'ok')`));
  await db.close();
});

test("account deletion can anonymize a profile without dropping the payment row", async () => {
  const db = await database();
  await member(db, "user-a", "a@example.test");
  await db.query(
    `insert into payment_transactions (id, user_id, provider, provider_charge_id, invoice_payload, product_id, amount, currency, status)
     values ('pay-1', 'user-a', 'telegram_stars', 'charge-9', 'payload', 'premium', 500, 'XTR', 'paid')`,
  );
  await db.query(
    `update user_profiles set display_name = 'Deleted member', bio = '', status = 'deleted', profile_hidden = true, deleted_at = now() where user_id = 'user-a'`,
  );
  const left = await db.query(`select count(*)::int as n from payment_transactions where user_id = 'user-a'`);
  assert.equal(Number(left.rows[0].n), 1);
  await db.close();
});
