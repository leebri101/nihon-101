-- Run in the Supabase SQL editor.
create extension if not exists postgis;

create table places (
  id uuid primary key default gen_random_uuid(),
  name_en text not null,
  name_ja text,
  category text not null,
  location geography(point, 4326) not null,
  source text not null,
  verified_at timestamptz
);
create table lists (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  name text not null,
  colour text,
  icon text
);
create table list_items (
  list_id uuid references lists on delete cascade,
  place_id uuid references places on delete cascade,
  note text,
  position int not null default 0,
  primary key (list_id, place_id)
);

alter table places enable row level security;
alter table lists enable row level security;
alter table list_items enable row level security;

create policy "anyone reads places" on places for select using (true);
create policy "own lists" on lists for all using (owner = auth.uid()) with check (owner = auth.uid());
create policy "own list items" on list_items for all
  using (exists (select 1 from lists l where l.id = list_id and l.owner = auth.uid()))
  with check (exists (select 1 from lists l where l.id = list_id and l.owner = auth.uid()));
