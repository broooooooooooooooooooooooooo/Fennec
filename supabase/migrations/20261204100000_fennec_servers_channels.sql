-- Fennec 1.3.0 · Servidores y canales (estilo Discord) para fendev://chat
-- Requiere la migración 20261204083000_fennec_devos_chat.sql.
-- Funciona con Supabase Auth (correo + contraseña o invitados anónimos) y con Auth0 Third-Party Auth.

create or replace function public.fennec_uid()
returns text
language sql
stable
set search_path = ''
as $$
  select coalesce(auth.jwt() ->> 'sub', (auth.uid())::text, '');
$$;

create table if not exists public.fennec_servers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 48),
  icon text not null default '🦊' check (char_length(icon) between 1 and 8),
  color text not null default '#7c6cff' check (color ~ '^#[0-9a-fA-F]{6}$'),
  owner_id text not null check (char_length(owner_id) between 2 and 160),
  invite_code text not null unique default upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8)),
  created_at timestamptz not null default now()
);

create table if not exists public.fennec_server_members (
  server_id uuid not null references public.fennec_servers (id) on delete cascade,
  user_id text not null check (char_length(user_id) between 2 and 160),
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  display_name text not null default 'Devos' check (char_length(display_name) between 1 and 48),
  avatar_url text check (avatar_url is null or avatar_url ~ '^https://'),
  joined_at timestamptz not null default now(),
  primary key (server_id, user_id)
);

create index if not exists idx_fennec_server_members_user on public.fennec_server_members (user_id);

create table if not exists public.fennec_channels (
  id uuid primary key default gen_random_uuid(),
  server_id uuid not null references public.fennec_servers (id) on delete cascade,
  name text not null check (name ~ '^[a-z0-9_-]{1,32}$'),
  topic text not null default '' check (char_length(topic) <= 120),
  position integer not null default 0,
  created_by text not null,
  created_at timestamptz not null default now(),
  unique (server_id, name)
);

create index if not exists idx_fennec_channels_server on public.fennec_channels (server_id, position);

alter table public.fennec_messages add column if not exists server_id uuid references public.fennec_servers (id) on delete cascade;
alter table public.fennec_messages add column if not exists channel_id uuid references public.fennec_channels (id) on delete cascade;
create index if not exists idx_fennec_messages_channel_created_at on public.fennec_messages (channel_id, created_at desc);

-- Funciones auxiliares (security definer para evitar recursión de RLS)
create or replace function public.fennec_is_member(p_server uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.fennec_server_members m
    where m.server_id = p_server and m.user_id = public.fennec_uid()
  );
$$;

create or replace function public.fennec_member_role(p_server uuid)
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select m.role from public.fennec_server_members m
  where m.server_id = p_server and m.user_id = public.fennec_uid();
$$;

create or replace function public.fennec_channel_in_server(p_channel uuid, p_server uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.fennec_channels c where c.id = p_channel and c.server_id = p_server);
$$;

-- Crear servidor: crea el servidor, te hace propietario y añade #general y #multimedia
create or replace function public.fennec_create_server(
  p_name text,
  p_icon text default '🦊',
  p_color text default '#7c6cff',
  p_display_name text default 'Devos',
  p_avatar text default null
)
returns public.fennec_servers
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid text := public.fennec_uid();
  v_server public.fennec_servers;
begin
  if v_uid = '' then
    raise exception 'Necesitas iniciar sesión para crear servidores' using errcode = '28000';
  end if;
  if (select count(*) from public.fennec_servers s where s.owner_id = v_uid) >= 25 then
    raise exception 'Has alcanzado el máximo de 25 servidores propios';
  end if;
  insert into public.fennec_servers (name, icon, color, owner_id)
  values (
    left(trim(p_name), 48),
    coalesce(nullif(left(trim(p_icon), 8), ''), '🦊'),
    case when p_color ~ '^#[0-9a-fA-F]{6}$' then p_color else '#7c6cff' end,
    v_uid
  )
  returning * into v_server;

  insert into public.fennec_server_members (server_id, user_id, role, display_name, avatar_url)
  values (
    v_server.id, v_uid, 'owner',
    left(coalesce(nullif(trim(p_display_name), ''), 'Devos'), 48),
    case when p_avatar ~ '^https://' then p_avatar else null end
  );

  insert into public.fennec_channels (server_id, name, topic, position, created_by)
  values
    (v_server.id, 'general', 'Canal principal del servidor', 0, v_uid),
    (v_server.id, 'multimedia', 'Fotos y vídeos', 1, v_uid);

  return v_server;
end;
$$;

-- Unirse con código de invitación
create or replace function public.fennec_join_server(
  p_code text,
  p_display_name text default 'Devos',
  p_avatar text default null
)
returns public.fennec_servers
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid text := public.fennec_uid();
  v_server public.fennec_servers;
begin
  if v_uid = '' then
    raise exception 'Necesitas iniciar sesión para unirte a servidores' using errcode = '28000';
  end if;
  select * into v_server from public.fennec_servers s where s.invite_code = upper(trim(p_code));
  if not found then
    raise exception 'Código de invitación no válido';
  end if;
  insert into public.fennec_server_members (server_id, user_id, role, display_name, avatar_url)
  values (
    v_server.id, v_uid, 'member',
    left(coalesce(nullif(trim(p_display_name), ''), 'Devos'), 48),
    case when p_avatar ~ '^https://' then p_avatar else null end
  )
  on conflict (server_id, user_id) do update set display_name = excluded.display_name;
  return v_server;
end;
$$;

revoke execute on function public.fennec_create_server(text, text, text, text, text) from public, anon;
revoke execute on function public.fennec_join_server(text, text, text) from public, anon;
grant execute on function public.fennec_create_server(text, text, text, text, text) to authenticated;
grant execute on function public.fennec_join_server(text, text, text) to authenticated;
grant execute on function public.fennec_uid() to anon, authenticated;
grant execute on function public.fennec_is_member(uuid) to anon, authenticated;
grant execute on function public.fennec_member_role(uuid) to authenticated;
grant execute on function public.fennec_channel_in_server(uuid, uuid) to anon, authenticated;

alter table public.fennec_servers enable row level security;
alter table public.fennec_server_members enable row level security;
alter table public.fennec_channels enable row level security;

grant select, update, delete on table public.fennec_servers to authenticated;
grant select, delete on table public.fennec_server_members to authenticated;
grant select, insert, update, delete on table public.fennec_channels to authenticated;

drop policy if exists fennec_servers_select_member on public.fennec_servers;
create policy fennec_servers_select_member on public.fennec_servers
  for select to authenticated using ((select public.fennec_is_member(id)));

drop policy if exists fennec_servers_update_owner on public.fennec_servers;
create policy fennec_servers_update_owner on public.fennec_servers
  for update to authenticated
  using (owner_id = (select public.fennec_uid()))
  with check (owner_id = (select public.fennec_uid()));

drop policy if exists fennec_servers_delete_owner on public.fennec_servers;
create policy fennec_servers_delete_owner on public.fennec_servers
  for delete to authenticated using (owner_id = (select public.fennec_uid()));

drop policy if exists fennec_members_select_member on public.fennec_server_members;
create policy fennec_members_select_member on public.fennec_server_members
  for select to authenticated using ((select public.fennec_is_member(server_id)));

drop policy if exists fennec_members_delete_self_or_admin on public.fennec_server_members;
create policy fennec_members_delete_self_or_admin on public.fennec_server_members
  for delete to authenticated
  using (
    (user_id = (select public.fennec_uid()) and role <> 'owner')
    or ((select public.fennec_member_role(server_id)) in ('owner', 'admin') and role <> 'owner')
  );

drop policy if exists fennec_channels_select_member on public.fennec_channels;
create policy fennec_channels_select_member on public.fennec_channels
  for select to authenticated using ((select public.fennec_is_member(server_id)));

drop policy if exists fennec_channels_insert_admin on public.fennec_channels;
create policy fennec_channels_insert_admin on public.fennec_channels
  for insert to authenticated
  with check (
    created_by = (select public.fennec_uid())
    and (select public.fennec_member_role(server_id)) in ('owner', 'admin')
  );

drop policy if exists fennec_channels_update_admin on public.fennec_channels;
create policy fennec_channels_update_admin on public.fennec_channels
  for update to authenticated
  using ((select public.fennec_member_role(server_id)) in ('owner', 'admin'))
  with check ((select public.fennec_member_role(server_id)) in ('owner', 'admin'));

drop policy if exists fennec_channels_delete_admin on public.fennec_channels;
create policy fennec_channels_delete_admin on public.fennec_channels
  for delete to authenticated
  using ((select public.fennec_member_role(server_id)) in ('owner', 'admin'));

-- Mensajes: las salas públicas (channel_id nulo) siguen abiertas; los canales de servidor solo para miembros
drop policy if exists fennec_messages_select_all on public.fennec_messages;
create policy fennec_messages_select_all on public.fennec_messages
  for select to anon, authenticated
  using (channel_id is null or (select public.fennec_is_member(server_id)));

drop policy if exists fennec_messages_insert_authenticated on public.fennec_messages;
create policy fennec_messages_insert_authenticated on public.fennec_messages
  for insert to authenticated
  with check (
    (select public.fennec_uid()) = user_id
    and (char_length(trim(body)) > 0 or media_url is not null)
    and (
      (channel_id is null and server_id is null)
      or (
        (select public.fennec_is_member(server_id))
        and (select public.fennec_channel_in_server(channel_id, server_id))
      )
    )
  );

drop policy if exists fennec_messages_insert_anon_devos on public.fennec_messages;
create policy fennec_messages_insert_anon_devos on public.fennec_messages
  for insert to anon
  with check (
    auth_provider = 'devos-local'
    and channel_id is null and server_id is null
    and char_length(user_id) between 4 and 128
    and (char_length(trim(body)) > 0 or media_url is not null)
  );

drop policy if exists fennec_messages_delete_own on public.fennec_messages;
create policy fennec_messages_delete_own on public.fennec_messages
  for delete to authenticated
  using (
    (select public.fennec_uid()) = user_id
    or (server_id is not null and (select public.fennec_member_role(server_id)) in ('owner', 'admin'))
  );

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'fennec_channels'
  ) then
    alter publication supabase_realtime add table public.fennec_channels;
  end if;
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'fennec_server_members'
  ) then
    alter publication supabase_realtime add table public.fennec_server_members;
  end if;
end $$;
