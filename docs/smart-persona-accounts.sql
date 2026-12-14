-- Smart Persona cloud progress
-- Run once against the Supabase project that hosts the site's auth users.
-- Auth is handled by Supabase Auth; this table only stores the signed-in
-- user's practice record. Row Level Security makes each row visible only to
-- its owner. The public anon key cannot read or write any row.

create table if not exists public.smart_persona_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  attempt jsonb,
  client_stamp text,
  updated_at timestamptz not null default now()
);

alter table public.smart_persona_progress enable row level security;

revoke all on table public.smart_persona_progress from anon;
grant select, insert, update, delete on table public.smart_persona_progress to authenticated;

drop policy if exists smart_persona_select_own on public.smart_persona_progress;
create policy smart_persona_select_own on public.smart_persona_progress
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists smart_persona_insert_own on public.smart_persona_progress;
create policy smart_persona_insert_own on public.smart_persona_progress
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists smart_persona_update_own on public.smart_persona_progress;
create policy smart_persona_update_own on public.smart_persona_progress
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists smart_persona_delete_own on public.smart_persona_progress;
create policy smart_persona_delete_own on public.smart_persona_progress
  for delete to authenticated using (auth.uid() = user_id);

create or replace function public.smart_persona_touch()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists smart_persona_touch_trg on public.smart_persona_progress;
create trigger smart_persona_touch_trg
before update on public.smart_persona_progress
for each row execute function public.smart_persona_touch();
