-- Mission Control Supabase schema
-- Apply in Supabase SQL editor after creating/reactivating the project.

create extension if not exists pgcrypto;

create table if not exists mc_kanban_boards (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  owner text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists mc_kanban_columns (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references mc_kanban_boards(id) on delete cascade,
  name text not null,
  position integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists mc_kanban_cards (
  id uuid primary key default gen_random_uuid(),
  board_id uuid not null references mc_kanban_boards(id) on delete cascade,
  column_id uuid references mc_kanban_columns(id) on delete set null,
  title text not null,
  description text,
  status text not null default 'backlog',
  assignee text,
  labels text[] not null default '{}',
  checklist jsonb not null default '[]'::jsonb,
  position integer not null default 0,
  due_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists mc_kanban_comments (
  id uuid primary key default gen_random_uuid(),
  card_id uuid not null references mc_kanban_cards(id) on delete cascade,
  author text,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists mc_content_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  channel text not null,
  content_type text not null default 'post',
  status text not null default 'idea',
  hook text,
  draft text,
  source_url text,
  scheduled_for timestamptz,
  published_at timestamptz,
  owner text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists mc_research_items (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  source text not null,
  source_url text,
  summary text not null,
  signal_type text not null default 'market',
  priority text not null default 'medium',
  captured_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb
);

create table if not exists mc_metric_snapshots (
  id uuid primary key default gen_random_uuid(),
  metric_key text not null,
  metric_label text not null,
  metric_group text not null,
  value numeric not null,
  unit text,
  captured_at timestamptz not null default now(),
  source text,
  metadata jsonb not null default '{}'::jsonb
);

create table if not exists mc_feedback_events (
  id uuid primary key default gen_random_uuid(),
  event_date date not null default current_date,
  source text not null,
  summary text not null,
  decision_needed boolean not null default false,
  decision_owner text,
  status text not null default 'open',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists mc_kanban_cards_board_status_idx
  on mc_kanban_cards(board_id, status, position);

create index if not exists mc_content_items_channel_status_idx
  on mc_content_items(channel, status, scheduled_for);

create index if not exists mc_research_items_captured_idx
  on mc_research_items(captured_at desc);

create index if not exists mc_metric_snapshots_key_captured_idx
  on mc_metric_snapshots(metric_key, captured_at desc);

create index if not exists mc_feedback_events_date_status_idx
  on mc_feedback_events(event_date desc, status);

create or replace function set_mc_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_mc_kanban_boards_updated_at on mc_kanban_boards;
create trigger set_mc_kanban_boards_updated_at
before update on mc_kanban_boards
for each row execute function set_mc_updated_at();

drop trigger if exists set_mc_kanban_columns_updated_at on mc_kanban_columns;
create trigger set_mc_kanban_columns_updated_at
before update on mc_kanban_columns
for each row execute function set_mc_updated_at();

drop trigger if exists set_mc_kanban_cards_updated_at on mc_kanban_cards;
create trigger set_mc_kanban_cards_updated_at
before update on mc_kanban_cards
for each row execute function set_mc_updated_at();

drop trigger if exists set_mc_content_items_updated_at on mc_content_items;
create trigger set_mc_content_items_updated_at
before update on mc_content_items
for each row execute function set_mc_updated_at();

drop trigger if exists set_mc_feedback_events_updated_at on mc_feedback_events;
create trigger set_mc_feedback_events_updated_at
before update on mc_feedback_events
for each row execute function set_mc_updated_at();
