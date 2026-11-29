-- Growth drafts, first-party page counts, and publish history. No social tokens live here.

create table if not exists content_drafts (
  id text primary key,
  kind text not null,
  title text not null,
  brief text not null default '',
  body text not null,
  hashtags text not null default '',
  status text not null default 'draft',
  locale text not null default 'en',
  created_by text not null,
  approved_by text,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint content_kind_chk check (kind in ('campaign', 'caption', 'article', 'telegram', 'brand', 'translation', 'hashtags')),
  constraint content_status_chk check (status in ('draft', 'approved', 'rejected', 'published'))
);
create index if not exists content_drafts_status_idx on content_drafts (status, updated_at desc);

create table if not exists content_calendar (
  id text primary key,
  draft_id text references content_drafts (id) on delete set null,
  title text not null,
  scheduled_on date not null,
  channel text not null default 'telegram',
  notes text not null default '',
  created_by text not null,
  created_at timestamptz not null default now()
);

create table if not exists publish_jobs (
  id text primary key,
  draft_id text not null references content_drafts (id),
  channel text not null,
  target text not null,
  status text not null,
  scheduled_at timestamptz,
  sent_at timestamptz,
  error text,
  created_by text not null,
  created_at timestamptz not null default now(),
  constraint publish_status_chk check (status in ('scheduled', 'sent', 'failed', 'cancelled'))
);
create index if not exists publish_jobs_due_idx on publish_jobs (status, scheduled_at);

create table if not exists page_views (
  path text not null,
  day date not null,
  views int not null default 0,
  primary key (path, day)
);

insert into feature_flags (key, value) values ('growth_automation', 'false'::jsonb)
on conflict (key) do nothing;

insert into site_settings (key, value) values ('telegram_channel', '')
on conflict (key) do nothing;
