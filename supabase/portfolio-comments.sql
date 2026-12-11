create table if not exists public.portfolio_comments (
  id bigint generated always as identity primary key,
  name text not null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint portfolio_comments_name_length check (char_length(btrim(name)) between 1 and 60),
  constraint portfolio_comments_message_length check (char_length(btrim(message)) between 1 and 1000)
);

alter table public.portfolio_comments enable row level security;

revoke all on table public.portfolio_comments from anon, authenticated;
grant usage on schema public to anon;
grant select on table public.portfolio_comments to anon;
grant insert (name, message) on table public.portfolio_comments to anon;

drop policy if exists "Anyone can read portfolio comments" on public.portfolio_comments;
create policy "Anyone can read portfolio comments"
  on public.portfolio_comments
  for select
  to anon
  using (true);

drop policy if exists "Anyone can publish valid portfolio comments" on public.portfolio_comments;
create policy "Anyone can publish valid portfolio comments"
  on public.portfolio_comments
  for insert
  to anon
  with check (
    char_length(btrim(name)) between 1 and 60
    and char_length(btrim(message)) between 1 and 1000
  );

create index if not exists portfolio_comments_created_at_idx
  on public.portfolio_comments (created_at desc);
