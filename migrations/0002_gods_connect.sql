-- GODS CONNECT AI application schema. Identity lives in Better Auth's "user" / "session".

create table if not exists user_profiles (
  user_id text primary key,
  display_name text not null,
  date_of_birth date,
  gender text not null,
  bio text not null default '',
  country text not null default '',
  city text not null default '',
  intentions jsonb not null default '[]'::jsonb,
  languages jsonb not null default '[]'::jsonb,
  interests jsonb not null default '[]'::jsonb,
  looking_for jsonb not null default '[]'::jsonb,
  geo_mode text not null default 'anywhere',
  age_min int not null default 18,
  age_max int not null default 99,
  require_shared_language boolean not null default false,
  show_city boolean not null default true,
  discovery_paused boolean not null default false,
  profile_hidden boolean not null default true,
  browse_privately boolean not null default false,
  status text not null default 'draft',
  moderation_status text not null default 'pending',
  moderation_note text not null default '',
  adult_confirmed boolean not null default false,
  policies_accepted_at timestamptz,
  is_practice boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz,
  constraint gender_chk check (gender in ('woman', 'man', 'nonbinary', 'other')),
  constraint geo_chk check (geo_mode in ('anywhere', 'country', 'city')),
  constraint status_chk check (status in ('draft', 'active', 'suspended', 'deleted')),
  constraint mod_chk check (moderation_status in ('pending', 'approved', 'review', 'rejected')),
  constraint age_range_chk check (age_min >= 18 and age_max <= 99 and age_min <= age_max)
);

create index if not exists profiles_discovery_idx on user_profiles (status, moderation_status);

create table if not exists profile_photos (
  id text primary key,
  user_id text not null references user_profiles (user_id) on delete cascade,
  data_url text not null,
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists profile_photos_user_idx on profile_photos (user_id, position);

create table if not exists languages (
  code text primary key,
  label text not null
);

create table if not exists user_languages (
  user_id text not null,
  code text not null,
  primary key (user_id, code)
);

create table if not exists user_interests (
  user_id text not null,
  interest text not null,
  primary key (user_id, interest)
);

create table if not exists user_preferences (
  user_id text primary key,
  discovery_reminders boolean not null default false,
  product_notices boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists likes (
  id text primary key,
  from_user_id text not null,
  to_user_id text not null,
  action text not null,
  created_at timestamptz not null default now(),
  unique (from_user_id, to_user_id),
  constraint like_action_chk check (action in ('like', 'pass')),
  constraint like_not_self check (from_user_id <> to_user_id)
);
create index if not exists likes_to_idx on likes (to_user_id, action);
create index if not exists likes_from_day_idx on likes (from_user_id, created_at);

create table if not exists matches (
  id text primary key,
  user_low text not null,
  user_high text not null,
  created_at timestamptz not null default now(),
  unmatched_at timestamptz,
  unmatched_by text,
  constraint match_order_chk check (user_low < user_high)
);
create unique index if not exists matches_active_pair on matches (user_low, user_high) where unmatched_at is null;
create index if not exists matches_low_idx on matches (user_low);
create index if not exists matches_high_idx on matches (user_high);

create table if not exists conversations (
  id text primary key,
  match_id text not null unique references matches (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists conversation_members (
  conversation_id text not null references conversations (id) on delete cascade,
  user_id text not null,
  primary key (conversation_id, user_id)
);
create index if not exists conversation_members_user_idx on conversation_members (user_id);

create table if not exists messages (
  id text primary key,
  conversation_id text not null references conversations (id) on delete cascade,
  sender_id text not null,
  body text not null,
  created_at timestamptz not null default now(),
  read_at timestamptz,
  deleted_at timestamptz
);
create index if not exists messages_conv_idx on messages (conversation_id, created_at);

create table if not exists blocks (
  blocker_id text not null,
  blocked_id text not null,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  constraint block_not_self check (blocker_id <> blocked_id)
);

create table if not exists reports (
  id text primary key,
  reporter_id text not null,
  target_user_id text not null,
  reason text not null,
  details text not null default '',
  status text not null default 'open',
  created_at timestamptz not null default now()
);
create index if not exists reports_target_idx on reports (target_user_id, created_at);

create table if not exists moderation_cases (
  id text primary key,
  report_id text,
  target_user_id text not null,
  status text not null default 'open',
  priority text not null default 'normal',
  notes text not null default '',
  assignee_id text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists moderation_status_idx on moderation_cases (status, created_at);

create table if not exists plans (
  id text primary key,
  name text not null,
  price_cents int not null,
  currency text not null default 'USD',
  stars_amount int not null default 0,
  daily_likes int not null default 0,
  bonus_likes int not null default 0,
  ai_monthly_allowance int not null default 0,
  duration_days int,
  kind text not null default 'membership',
  perks jsonb not null default '[]'::jsonb,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists invoices (
  payload text primary key,
  user_id text not null,
  product_id text not null,
  amount int not null,
  currency text not null,
  status text not null default 'open',
  created_at timestamptz not null default now()
);

create table if not exists entitlements (
  id text primary key,
  user_id text not null,
  plan_id text not null,
  source text not null,
  status text not null,
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  payment_id text,
  created_at timestamptz not null default now()
);
create index if not exists entitlements_user_idx on entitlements (user_id, status);

create table if not exists payment_transactions (
  id text primary key,
  user_id text not null,
  provider text not null,
  provider_charge_id text,
  telegram_user_id text,
  invoice_payload text not null,
  product_id text not null,
  amount int not null,
  currency text not null,
  status text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists payment_charge_uidx
  on payment_transactions (provider, provider_charge_id)
  where provider_charge_id is not null;

create table if not exists like_wallets (
  user_id text primary key,
  bonus_likes int not null default 0
);

create table if not exists referral_codes (
  user_id text primary key,
  code text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists referral_events (
  id text primary key,
  code text not null,
  referred_user_id text,
  event text not null,
  created_at timestamptz not null default now()
);
create unique index if not exists referral_once
  on referral_events (code, referred_user_id, event)
  where referred_user_id is not null;
create index if not exists referral_events_code_idx on referral_events (code, created_at);

create table if not exists ai_requests (
  id text primary key,
  user_id text not null,
  feature text not null,
  provider text not null,
  model text not null,
  status text not null,
  input_tokens int not null default 0,
  output_tokens int not null default 0,
  error text,
  created_at timestamptz not null default now()
);
create index if not exists ai_requests_user_idx on ai_requests (user_id, created_at);

create table if not exists ai_cache (
  cache_key text primary key,
  user_id text not null,
  feature text not null,
  result text not null,
  created_at timestamptz not null default now()
);

create table if not exists notifications (
  id text primary key,
  user_id text not null,
  kind text not null,
  title text not null,
  body text not null,
  href text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on notifications (user_id, created_at desc);

create table if not exists support_tickets (
  id text primary key,
  user_id text not null,
  subject text not null,
  body text not null,
  status text not null default 'open',
  staff_note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists admin_roles (
  user_id text primary key,
  role text not null,
  created_at timestamptz not null default now(),
  constraint admin_role_chk check (role in ('owner', 'super_admin', 'moderator', 'support', 'analyst'))
);

create table if not exists audit_logs (
  id text primary key,
  actor_id text not null,
  action text not null,
  target text,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists audit_logs_created_idx on audit_logs (created_at desc);

create table if not exists feature_flags (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists user_identities (
  id text primary key,
  user_id text not null,
  provider text not null,
  provider_user_id text not null,
  label text,
  created_at timestamptz not null default now(),
  unique (provider, provider_user_id)
);
create index if not exists user_identities_user_idx on user_identities (user_id);

create table if not exists link_tokens (
  token text primary key,
  user_id text not null,
  purpose text not null,
  expires_at timestamptz not null,
  used_at timestamptz
);

create table if not exists telegram_updates (
  update_id text primary key,
  status text not null,
  error text,
  processed_at timestamptz not null default now()
);

create table if not exists used_init_hashes (
  hash text primary key,
  created_at timestamptz not null default now()
);

create table if not exists site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

create table if not exists account_deletions (
  user_id text primary key,
  requested_at timestamptz not null default now(),
  completed_at timestamptz
);

insert into plans (id, name, price_cents, currency, stars_amount, daily_likes, bonus_likes, ai_monthly_allowance, duration_days, kind, perks)
values
  ('free', 'Free', 0, 'USD', 0, 8, 0, 3, null, 'membership', '["Profile","Basic discovery","8 likes a day","Mutual matching","Messaging"]'::jsonb),
  ('premium', 'Premium', 999, 'USD', 500, 40, 0, 30, 30, 'membership', '["40 likes a day","Undo","Private browsing","AI introduction drafts","30 AI assists a month"]'::jsonb),
  ('vip', 'VIP', 1999, 'USD', 1000, 80, 0, 100, 30, 'membership', '["80 likes a day","Everything in Premium","100 AI assists a month","Priority support queue"]'::jsonb),
  ('boost_24h', '24-hour boost', 499, 'USD', 250, 0, 0, 0, 1, 'boost', '["Higher placement in discovery for 24 hours","Not a guaranteed match"]'::jsonb),
  ('likes_pack', 'Extra likes', 299, 'USD', 150, 0, 30, 0, null, 'credits', '["30 additional likes","Used after the daily allowance"]'::jsonb)
on conflict (id) do nothing;

insert into feature_flags (key, value) values
  ('ai_enabled', 'true'::jsonb),
  ('discovery_enabled', 'true'::jsonb),
  ('referral_reward_likes', '0'::jsonb),
  ('ai_monthly_token_cap', '200000'::jsonb),
  ('ai_model', '"grok-4.5"'::jsonb)
on conflict (key) do nothing;

insert into site_settings (key, value) values
  ('legal_entity_name', ''),
  ('support_email', ''),
  ('business_address', ''),
  ('bot_username', ''),
  ('public_app_url', '')
on conflict (key) do nothing;
