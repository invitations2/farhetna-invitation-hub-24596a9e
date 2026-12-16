create table public.memories_albums (
  id uuid primary key default gen_random_uuid(),
  order_no bigint generated always as identity,
  slug text not null unique,
  code text not null unique,
  groom text not null,
  bride text not null,
  groom_en text,
  bride_en text,
  event_date date not null,
  welcome text,
  style text not null default 'sage',
  name text,
  phone text not null,
  receipt text not null,
  src jsonb,
  status text not null default 'pending',
  uploads_open boolean not null default true,
  quota_bytes bigint not null default 524288000,
  ip text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.memories_albums to authenticated;
grant all on public.memories_albums to service_role;
alter table public.memories_albums enable row level security;
create policy "Admins read albums" on public.memories_albums for select to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

create table public.memories_items (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.memories_albums(id) on delete cascade,
  kind text not null,
  path text unique,
  guest_name text,
  body text,
  size bigint not null default 0,
  done boolean not null default false,
  ip text,
  created_at timestamptz not null default now()
);
create index memories_items_album_idx on public.memories_items (album_id, created_at desc);
grant select on public.memories_items to authenticated;
grant all on public.memories_items to service_role;
alter table public.memories_items enable row level security;
create policy "Admins read album items" on public.memories_items for select to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

-- album found by its secret code (internal)
create or replace function public.memories_by_code(p_code text)
returns public.memories_albums language plpgsql stable security definer set search_path = public as $$
declare a public.memories_albums;
begin
  select * into a from public.memories_albums where code = upper(trim(coalesce(p_code, '')));
  if a.id is null then raise exception 'bad_code'; end if;
  return a;
end $$;
revoke execute on function public.memories_by_code(text) from public, anon, authenticated;

create or replace function public.memories_create_order(p_groom text, p_bride text, p_groom_en text, p_bride_en text, p_date text,
  p_welcome text, p_style text, p_name text, p_phone text, p_receipt text, p_src jsonb default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_code text; v_slug text; v_date date; v_ip text := public.roza_client_ip(); v_no bigint;
begin
  if length(trim(coalesce(p_groom, ''))) < 2 or length(trim(coalesce(p_bride, ''))) < 2 then raise exception 'bad_names'; end if;
  begin v_date := p_date::date; exception when others then raise exception 'bad_date'; end;
  if v_date is null then raise exception 'bad_date'; end if;
  if p_receipt is null or p_receipt !~ '^data:image/(jpeg|jpg|png|webp);base64,' or length(p_receipt) < 2000 or length(p_receipt) > 2500000 then
    raise exception 'bad_receipt'; end if;
  if length(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g')) < 10 or length(p_phone) > 30 then raise exception 'bad_phone'; end if;
  if v_ip is not null and (select count(*) from public.memories_albums where ip = v_ip and created_at > now() - interval '1 hour') >= 6 then
    raise exception 'rate'; end if;
  loop
    v_code := public.roza_new_code();
    exit when not exists (select 1 from public.memories_albums where code = v_code);
  end loop;
  loop
    v_slug := substr(replace(gen_random_uuid()::text, '-', ''), 1, 10);
    exit when not exists (select 1 from public.memories_albums where slug = v_slug);
  end loop;
  insert into public.memories_albums (slug, code, groom, bride, groom_en, bride_en, event_date, welcome, style, name, phone, receipt, src, ip)
  values (v_slug, v_code, left(trim(p_groom), 60), left(trim(p_bride), 60), nullif(left(trim(coalesce(p_groom_en, '')), 60), ''),
    nullif(left(trim(coalesce(p_bride_en, '')), 60), ''), v_date, nullif(left(trim(coalesce(p_welcome, '')), 600), ''),
    case when p_style ~ '^[a-z]{2,20}$' then p_style else 'sage' end, nullif(left(trim(coalesce(p_name, '')), 80), ''), trim(p_phone), p_receipt,
    case when p_src is not null and length(p_src::text) < 4000 then p_src end, v_ip)
  returning order_no into v_no;
  return jsonb_build_object('code', v_code, 'order', v_no);
end $$;

create or replace function public.memories_public(p_slug text)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('groom', groom, 'bride', bride, 'groomEn', groom_en, 'brideEn', bride_en, 'date', event_date,
    'welcome', welcome, 'theme', style, 'open', uploads_open, 'maxVideoMB', 50,
    'status', case when status = 'active' and now() > event_date + interval '6 months' then 'closed' else status end)
  from public.memories_albums where slug = lower(trim(coalesce(p_slug, '')))
$$;

create or replace function public.memories_reserve(p_slug text, p_kind text, p_ext text, p_type text, p_size bigint, p_name text default null)
returns text language plpgsql security definer set search_path = public as $$
declare a public.memories_albums; v_ip text := public.roza_client_ip(); v_ext text := lower(coalesce(p_ext, '')); v_path text; v_used bigint;
begin
  select * into a from public.memories_albums where slug = lower(trim(coalesce(p_slug, '')));
  if a.id is null then raise exception 'not_found'; end if;
  if a.status <> 'active' or not a.uploads_open or now() > a.event_date + interval '6 months' then raise exception 'closed'; end if;
  if p_kind = 'photo' then
    if v_ext not in ('jpg','jpeg','png','webp','gif','heic','heif') or coalesce(p_type, '') !~ '^image/' then raise exception 'bad_type'; end if;
    if p_size is null or p_size < 1 or p_size > 26214400 then raise exception 'size'; end if;
  elsif p_kind = 'video' then
    if v_ext not in ('mp4','m4v','mov','3gp','webm','mkv') or coalesce(p_type, '') !~ '^video/' then raise exception 'bad_type'; end if;
    if p_size is null or p_size < 1 or p_size > 52428800 then raise exception 'size'; end if;
  else raise exception 'bad_type'; end if;
  if v_ip is not null and (select count(*) from public.memories_items where ip = v_ip and created_at > now() - interval '10 minutes') >= 120 then
    raise exception 'rate'; end if;
  -- finished files count at their real size; reservations still uploading count at the size the guest declared
  select coalesce(sum(size), 0) into v_used from public.memories_items
    where album_id = a.id and (done or created_at > now() - interval '1 hour');
  if v_used + p_size > a.quota_bytes then raise exception 'quota'; end if;
  v_path := a.slug || '/' || gen_random_uuid()::text || '.' || v_ext;
  insert into public.memories_items (album_id, kind, path, guest_name, size, ip)
    values (a.id, p_kind, v_path, nullif(left(trim(coalesce(p_name, '')), 60), ''), p_size, v_ip);
  return v_path;
end $$;

create or replace function public.memories_done(p_path text)
returns void language plpgsql security definer set search_path = public as $$
declare v_size bigint;
begin
  select coalesce((metadata ->> 'size')::bigint, 0) into v_size from storage.objects where bucket_id = 'memories' and name = p_path;
  if v_size is null then raise exception 'bad_path'; end if;
  update public.memories_items set done = true, size = v_size where path = p_path and not done;
end $$;

create or replace function public.memories_message(p_slug text, p_name text, p_text text)
returns void language plpgsql security definer set search_path = public as $$
declare a public.memories_albums; v_ip text := public.roza_client_ip(); v_text text := left(trim(coalesce(p_text, '')), 1000);
begin
  select * into a from public.memories_albums where slug = lower(trim(coalesce(p_slug, '')));
  if a.id is null then raise exception 'not_found'; end if;
  if a.status <> 'active' or not a.uploads_open or now() > a.event_date + interval '6 months' then raise exception 'closed'; end if;
  if length(v_text) < 1 then raise exception 'empty'; end if;
  if v_ip is not null and (select count(*) from public.memories_items where ip = v_ip and kind = 'message' and created_at > now() - interval '10 minutes') >= 10 then
    raise exception 'rate'; end if;
  insert into public.memories_items (album_id, kind, guest_name, body, done, ip)
    values (a.id, 'message', nullif(left(trim(coalesce(p_name, '')), 60), ''), v_text, true, v_ip);
end $$;

-- the couple's dashboard, opened with the secret code
create or replace function public.memories_claim(p_code text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare a public.memories_albums := public.memories_by_code(p_code);
begin
  return jsonb_build_object('slug', a.slug, 'groom', a.groom, 'bride', a.bride, 'date', a.event_date, 'style', a.style,
    'status', case when a.status = 'active' and now() > a.event_date + interval '6 months' then 'closed' else a.status end,
    'uploadsOpen', a.uploads_open, 'expires', (a.event_date + interval '6 months')::date, 'quotaBytes', a.quota_bytes,
    'photos', (select count(*) from public.memories_items where album_id = a.id and done and kind = 'photo'),
    'videos', (select count(*) from public.memories_items where album_id = a.id and done and kind = 'video'),
    'messages', (select count(*) from public.memories_items where album_id = a.id and kind = 'message'),
    'usedBytes', (select coalesce(sum(size), 0) from public.memories_items where album_id = a.id and done));
end $$;

create or replace function public.memories_list(p_code text)
returns table(id uuid, kind text, path text, guest_name text, body text, size bigint, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
declare a public.memories_albums := public.memories_by_code(p_code);
begin
  if a.status = 'pending' then return; end if;
  return query select i.id, i.kind, i.path, i.guest_name, i.body, i.size, i.created_at
    from public.memories_items i where i.album_id = a.id and i.done order by i.created_at desc limit 5000;
end $$;

create or replace function public.memories_set_open(p_code text, p_open boolean)
returns void language plpgsql security definer set search_path = public as $$
declare a public.memories_albums := public.memories_by_code(p_code);
begin
  update public.memories_albums set uploads_open = coalesce(p_open, false), updated_at = now() where id = a.id;
end $$;

create or replace function public.memories_set_style(p_code text, p_style text)
returns void language plpgsql security definer set search_path = public as $$
declare a public.memories_albums := public.memories_by_code(p_code);
begin
  if p_style !~ '^[a-z]{2,20}$' then raise exception 'bad_style'; end if;
  update public.memories_albums set style = p_style, updated_at = now() where id = a.id;
end $$;

-- removes the entry and hands back the file path so the file itself can be deleted
create or replace function public.memories_forget(p_code text, p_id uuid)
returns text language plpgsql security definer set search_path = public as $$
declare a public.memories_albums := public.memories_by_code(p_code); v_path text;
begin
  delete from public.memories_items where id = p_id and album_id = a.id returning path into v_path;
  return v_path;
end $$;

create or replace function public.admin_set_album(p_id uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null or not public.has_role(auth.uid(), 'admin') then raise exception 'denied'; end if;
  if p_status not in ('pending', 'active', 'closed') then raise exception 'bad_status'; end if;
  update public.memories_albums set status = p_status, updated_at = now() where id = p_id;
  if not found then raise exception 'not_found'; end if;
end $$;
revoke execute on function public.admin_set_album(uuid, text) from public, anon;
grant execute on function public.admin_set_album(uuid, text) to authenticated;

-- a guest may upload only the exact file that was just reserved for an open album
create or replace function public.memories_can_upload(p_name text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.memories_items where path = p_name and not done and created_at > now() - interval '1 hour')
$$;
create policy "roza guests add reserved album files" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'memories' and public.memories_can_upload(name));