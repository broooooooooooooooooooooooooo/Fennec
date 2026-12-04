-- Fennec Chat (fendev://chat) + Cuenta Fennec (Devos) · Supabase Realtime & Storage
-- Compatible con Supabase Realtime (Postgres Changes + Broadcast + Presence) y Auth0 Third-Party Auth

create table if not exists public.fennec_messages (
  id uuid primary key default gen_random_uuid(),
  room text not null default 'general' check (char_length(room) between 1 and 48),
  user_id text not null check (char_length(user_id) between 2 and 160),
  author_name text not null check (char_length(author_name) between 1 and 48),
  author_handle text,
  author_avatar text,
  auth_provider text not null default 'devos-local',
  body text not null default '' check (char_length(body) <= 2000),
  media_url text,
  media_type text check (media_type in ('image', 'video') or media_type is null),
  media_name text,
  media_mime text,
  media_size bigint,
  created_at timestamptz not null default now()
);

create index if not exists idx_fennec_messages_room_created_at
  on public.fennec_messages (room, created_at desc);

alter table public.fennec_messages enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert, delete on table public.fennec_messages to anon, authenticated;

drop policy if exists fennec_messages_select_all on public.fennec_messages;
create policy fennec_messages_select_all
  on public.fennec_messages
  for select
  to anon, authenticated
  using (true);

drop policy if exists fennec_messages_insert_authenticated on public.fennec_messages;
create policy fennec_messages_insert_authenticated
  on public.fennec_messages
  for insert
  to authenticated
  with check (
    (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = user_id
    and (char_length(trim(body)) > 0 or media_url is not null)
  );

drop policy if exists fennec_messages_insert_anon_devos on public.fennec_messages;
create policy fennec_messages_insert_anon_devos
  on public.fennec_messages
  for insert
  to anon
  with check (
    auth_provider = 'devos-local'
    and char_length(user_id) between 4 and 128
    and (char_length(trim(body)) > 0 or media_url is not null)
  );

drop policy if exists fennec_messages_delete_own on public.fennec_messages;
create policy fennec_messages_delete_own
  on public.fennec_messages
  for delete
  to authenticated
  using ((select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = user_id);

do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'fennec_messages'
  ) then
    alter publication supabase_realtime add table public.fennec_messages;
  end if;
end $$;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'fennec-chat-media',
  'fennec-chat-media',
  true,
  52428800,
  array[
    'image/png',
    'image/jpeg',
    'image/webp',
    'image/gif',
    'image/avif',
    'video/mp4',
    'video/webm',
    'video/ogg',
    'video/quicktime'
  ]
)
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists fennec_chat_media_select on storage.objects;
create policy fennec_chat_media_select
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'fennec-chat-media');

drop policy if exists fennec_chat_media_insert on storage.objects;
create policy fennec_chat_media_insert
  on storage.objects
  for insert
  to anon, authenticated
  with check (bucket_id = 'fennec-chat-media');

drop policy if exists fennec_chat_media_update_own on storage.objects;
create policy fennec_chat_media_update_own
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'fennec-chat-media'
    and (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = owner_id
  )
  with check (
    bucket_id = 'fennec-chat-media'
    and (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = owner_id
  );

drop policy if exists fennec_chat_media_delete_own on storage.objects;
create policy fennec_chat_media_delete_own
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'fennec-chat-media'
    and (select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text)) = owner_id
  );
