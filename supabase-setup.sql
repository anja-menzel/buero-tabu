-- Büro-Tabu: gemeinsamer Kartenspeicher
-- In Supabase unter "SQL Editor" einfügen und einmal mit "Run" ausführen.

-- 1. Tabelle für die Spielerkarten
create table if not exists public.cards (
  id          uuid primary key,
  category    text not null check (char_length(category) between 1 and 40),
  term        text not null check (char_length(term)  between 1 and 40),
  tabu1       text not null check (char_length(tabu1) between 1 and 30),
  tabu2       text not null check (char_length(tabu2) between 1 and 30),
  tabu3       text not null check (char_length(tabu3) between 1 and 30),
  owner_token uuid not null,                 -- geheimer Geräteschlüssel, nur zum Löschen eigener Karten
  created_at  timestamptz not null default now()
);

-- 2. Zugriffsschutz: alle dürfen lesen und anlegen, niemand darf direkt ändern oder löschen
alter table public.cards enable row level security;

drop policy if exists "Karten lesen" on public.cards;
create policy "Karten lesen" on public.cards
  for select to anon, authenticated using (true);

drop policy if exists "Karten anlegen" on public.cards;
create policy "Karten anlegen" on public.cards
  for insert to anon, authenticated with check (true);

-- Der Geräteschlüssel (owner_token) ist von außen nicht lesbar
revoke all on public.cards from anon, authenticated;
grant select (id, category, term, tabu1, tabu2, tabu3, created_at) on public.cards to anon, authenticated;
grant insert (id, category, term, tabu1, tabu2, tabu3, owner_token) on public.cards to anon, authenticated;

-- 3. Eigene Karte löschen: nur mit dem passenden Geräteschlüssel
create or replace function public.delete_own_card(p_id uuid, p_token uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  with d as (
    delete from public.cards where id = p_id and owner_token = p_token returning 1
  )
  select exists (select 1 from d);
$$;
revoke all on function public.delete_own_card(uuid, uuid) from public;
grant execute on function public.delete_own_card(uuid, uuid) to anon, authenticated;

-- 4. Schutz vor Überflutung: höchstens 2000 Spielerkarten insgesamt
create or replace function public.cards_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.cards) >= 2000 then
    raise exception 'Kartenlimit erreicht';
  end if;
  return new;
end;
$$;
drop trigger if exists cards_limit on public.cards;
create trigger cards_limit before insert on public.cards
  for each row execute function public.cards_limit();
