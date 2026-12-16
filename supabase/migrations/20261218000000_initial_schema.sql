create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  full_name text not null default '',
  phone text not null default '',
  avatar_url text,
  role text not null default 'USER' check (role in ('USER', 'ADMIN')),
  status text not null default 'ACTIVE' check (status in ('ACTIVE', 'SUSPENDED')),
  email_notifications boolean not null default true,
  sound_notifications boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  subject text not null default 'Accompagnement permis de conduire',
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  sender_role text not null check (sender_role in ('USER', 'ADMIN')),
  type text not null check (type in ('TEXT', 'AUDIO', 'IMAGE')),
  content text,
  file_url text,
  file_name text,
  file_size bigint,
  mime_type text,
  duration_sec integer,
  is_read boolean not null default false,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.permit_applications (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  user_id uuid not null references public.profiles (id) on delete cascade,
  permit_type text not null,
  status text not null default 'DEMANDE_RECUE'
    check (status in ('DEMANDE_RECUE', 'EN_COURS_TRAITEMENT', 'DOCUMENTS_A_COMPLETER', 'DEMARCHE_EN_COURS', 'DOSSIER_TERMINE')),
  applicant_notes text not null default '',
  admin_observations text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  body text not null,
  type text not null check (type in ('MESSAGE', 'DOSSIER', 'SYSTEM')),
  link text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.site_contents (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  phone text not null,
  subject text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists conversations_user_last_message_idx
  on public.conversations (user_id, last_message_at desc);
create index if not exists messages_conversation_created_idx
  on public.messages (conversation_id, created_at);
create index if not exists messages_unread_sender_idx
  on public.messages (sender_role, is_read);
create index if not exists permit_applications_user_updated_idx
  on public.permit_applications (user_id, updated_at desc);
create index if not exists permit_applications_status_updated_idx
  on public.permit_applications (status, updated_at desc);
create index if not exists notifications_user_created_idx
  on public.notifications (user_id, created_at desc);
create index if not exists contact_inquiries_created_idx
  on public.contact_inquiries (created_at desc);

create or replace function public.is_active_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'ADMIN'
      and status = 'ACTIVE'
  );
$$;

revoke all on function public.is_active_admin() from public;
grant execute on function public.is_active_admin() to authenticated;

create or replace function public.is_active_user()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and status = 'ACTIVE'
  );
$$;

revoke all on function public.is_active_user() from public;
grant execute on function public.is_active_user() to authenticated;

grant select, insert, update, delete on
  public.profiles,
  public.conversations,
  public.messages,
  public.permit_applications,
  public.notifications,
  public.site_contents,
  public.contact_inquiries
to authenticated;
grant select on public.site_contents to anon;
grant insert on public.contact_inquiries to anon;

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  first_conversation_id uuid;
  first_admin_id uuid;
begin
  insert into public.profiles (id, email, full_name, phone)
  values (
    new.id,
    lower(new.email),
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'phone', '')
  )
  on conflict (id) do update
    set email = excluded.email,
        full_name = excluded.full_name,
        phone = excluded.phone,
        updated_at = now();

  insert into public.conversations (user_id)
  values (new.id)
  returning id into first_conversation_id;

  insert into public.notifications (user_id, title, body, type, link)
  values (
    new.id,
    'Bienvenue sur PermisPro',
    'Votre espace personnel est prêt. Démarrez une demande de permis ou écrivez à un conseiller.',
    'SYSTEM',
    '/dashboard/messagerie'
  );

  select id into first_admin_id
  from public.profiles
  where role = 'ADMIN' and status = 'ACTIVE' and id <> new.id
  order by created_at
  limit 1;

  if first_admin_id is not null then
    insert into public.messages (
      conversation_id,
      sender_id,
      sender_role,
      type,
      content
    )
    values (
      first_conversation_id,
      first_admin_id,
      'ADMIN',
      'TEXT',
      'Bonjour ' || coalesce(new.raw_user_meta_data ->> 'full_name', '') ||
        ', bienvenue sur PermisPro ! Vous pouvez nous écrire, envoyer un message vocal ou partager vos documents en photo directement depuis cette messagerie.'
    );
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_auth_user();

create or replace function public.sync_auth_user_email()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.profiles
  set email = lower(new.email), updated_at = now()
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists on_auth_user_email_updated on auth.users;
create trigger on_auth_user_email_updated
  after update of email on auth.users
  for each row execute function public.sync_auth_user_email();

create or replace function public.protect_profile_fields()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if auth.uid() = old.id and not public.is_active_admin() then
    if new.role is distinct from old.role
      or new.status is distinct from old.status
      or new.id is distinct from old.id
    then
      raise exception 'Profile role, status and id cannot be changed here';
    end if;
    if new.email is distinct from old.email
      and not exists (
        select 1
        from auth.users u
        where u.id = new.id and lower(u.email) = lower(new.email)
      )
    then
      raise exception 'Profile email must match the authenticated email';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_fields_trigger on public.profiles;
create trigger protect_profile_fields_trigger
  before update on public.profiles
  for each row execute function public.protect_profile_fields();

create or replace function public.update_conversation_last_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.conversations
  set last_message_at = new.created_at
  where id = new.conversation_id;
  return new;
end;
$$;

drop trigger if exists update_conversation_last_message_trigger on public.messages;
create trigger update_conversation_last_message_trigger
  after insert on public.messages
  for each row execute function public.update_conversation_last_message();

create or replace function public.notify_new_permit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  applicant_name text;
begin
  select full_name into applicant_name
  from public.profiles
  where id = new.user_id;

  insert into public.notifications (user_id, title, body, type, link)
  select id,
    'Nouveau dossier ' || new.reference,
    coalesce(applicant_name, 'Un utilisateur') || ' a déposé une demande : ' || new.permit_type || '.',
    'DOSSIER',
    '/admin/demandes'
  from public.profiles
  where role = 'ADMIN' and status = 'ACTIVE';

  return new;
end;
$$;

drop trigger if exists notify_new_permit_trigger on public.permit_applications;
create trigger notify_new_permit_trigger
  after insert on public.permit_applications
  for each row execute function public.notify_new_permit();

create or replace function public.notify_new_message()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_user_id uuid;
  sender_name text;
  notification_title text;
  notification_body text;
begin
  select user_id into target_user_id
  from public.conversations
  where id = new.conversation_id;

  select full_name into sender_name
  from public.profiles
  where id = new.sender_id;

  if new.sender_role = 'ADMIN' then
    notification_title := 'Nouveau message de l''administration';
    notification_body := case new.type
      when 'TEXT' then left(coalesce(new.content, ''), 120)
      when 'AUDIO' then 'Vous avez reçu un message vocal de votre conseiller.'
      else 'Votre conseiller vous a envoyé une photo.'
    end;
    insert into public.notifications (user_id, title, body, type, link)
    values (target_user_id, notification_title, notification_body, 'MESSAGE', '/dashboard/messagerie');
  else
    notification_title := 'Message de ' || coalesce(sender_name, 'un utilisateur');
    notification_body := case new.type
      when 'TEXT' then left(coalesce(new.content, ''), 120)
      when 'AUDIO' then coalesce(sender_name, 'Un utilisateur') || ' a envoyé un message vocal.'
      else coalesce(sender_name, 'Un utilisateur') || ' a envoyé une photo.'
    end;
    insert into public.notifications (user_id, title, body, type, link)
    select id,
      notification_title,
      notification_body,
      'MESSAGE',
      '/admin/messagerie?conversation=' || new.conversation_id::text
    from public.profiles
    where role = 'ADMIN' and status = 'ACTIVE';
  end if;

  return new;
end;
$$;

drop trigger if exists notify_new_message_trigger on public.messages;
create trigger notify_new_message_trigger
  after insert on public.messages
  for each row execute function public.notify_new_message();

create or replace function public.protect_message_updates()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.is_active_admin() then
    if old.sender_id = auth.uid()
      or new.id is distinct from old.id
      or new.conversation_id is distinct from old.conversation_id
      or new.sender_id is distinct from old.sender_id
      or new.sender_role is distinct from old.sender_role
      or new.type is distinct from old.type
      or new.content is distinct from old.content
      or new.file_url is distinct from old.file_url
      or new.file_name is distinct from old.file_name
      or new.file_size is distinct from old.file_size
      or new.mime_type is distinct from old.mime_type
      or new.duration_sec is distinct from old.duration_sec
      or new.created_at is distinct from old.created_at
    then
      raise exception 'Only message read status can be changed';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_message_updates_trigger on public.messages;
create trigger protect_message_updates_trigger
  before update on public.messages
  for each row execute function public.protect_message_updates();

create or replace function public.protect_notification_updates()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.is_active_admin() then
    if new.id is distinct from old.id
      or new.user_id is distinct from old.user_id
      or new.title is distinct from old.title
      or new.body is distinct from old.body
      or new.type is distinct from old.type
      or new.link is distinct from old.link
      or new.created_at is distinct from old.created_at
    then
      raise exception 'Only notification read status can be changed';
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists protect_notification_updates_trigger on public.notifications;
create trigger protect_notification_updates_trigger
  before update on public.notifications
  for each row execute function public.protect_notification_updates();

create or replace function public.delete_user_account(target_user_id uuid)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_active_admin() or target_user_id = auth.uid() then
    raise exception 'Not authorized';
  end if;

  delete from auth.users where id = target_user_id;
  return found;
end;
$$;

revoke all on function public.delete_user_account(uuid) from public;
grant execute on function public.delete_user_account(uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.permit_applications enable row level security;
alter table public.notifications enable row level security;
alter table public.site_contents enable row level security;
alter table public.contact_inquiries enable row level security;

create policy "Profiles are visible to their owner and admins"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_active_admin()));
create policy "Profiles can be updated by their owner and admins"
  on public.profiles for update to authenticated
  using ((id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()))
  with check ((id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()));
create policy "Admins can delete profiles"
  on public.profiles for delete to authenticated
  using ((select public.is_active_admin()));

create policy "Conversation members and admins can read conversations"
  on public.conversations for select to authenticated
  using ((user_id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()));
create policy "Users can create their conversations and admins can create any"
  on public.conversations for insert to authenticated
  with check ((user_id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()));
create policy "Admins can update conversations"
  on public.conversations for update to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));
create policy "Admins can delete conversations"
  on public.conversations for delete to authenticated
  using ((select public.is_active_admin()));

create policy "Conversation members and admins can read messages"
  on public.messages for select to authenticated
  using (
    (select public.is_active_admin())
    or exists (
      select 1 from public.conversations c
      where c.id = conversation_id and c.user_id = (select auth.uid())
    )
    and (select public.is_active_user())
  );
create policy "Users can send messages in their conversations"
  on public.messages for insert to authenticated
  with check (
    sender_id = (select auth.uid())
    and (select public.is_active_user())
    and (
      ((sender_role = 'ADMIN') and (select public.is_active_admin()))
      or (
        sender_role = 'USER'
        and not (select public.is_active_admin())
        and exists (
          select 1 from public.conversations c
          where c.id = conversation_id and c.user_id = (select auth.uid())
        )
      )
    )
  );
create policy "Recipients and admins can mark messages read"
  on public.messages for update to authenticated
  using (
    (select public.is_active_admin())
    or (
      sender_role = 'ADMIN'
      and exists (
        select 1 from public.conversations c
        where c.id = conversation_id and c.user_id = (select auth.uid())
      )
        and (select public.is_active_user())
    )
  )
  with check (
    (select public.is_active_admin())
    or (
      sender_role = 'ADMIN'
      and exists (
        select 1 from public.conversations c
        where c.id = conversation_id and c.user_id = (select auth.uid())
      )
        and (select public.is_active_user())
    )
  );
create policy "Admins can delete messages"
  on public.messages for delete to authenticated
  using ((select public.is_active_admin()));

create policy "Users can read their permits and admins can read all"
  on public.permit_applications for select to authenticated
  using ((user_id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()));
create policy "Users can create their own permits"
  on public.permit_applications for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and (select public.is_active_user())
    and status = 'DEMANDE_RECUE'
  );
create policy "Admins can update and delete permits"
  on public.permit_applications for update to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));
create policy "Admins can delete permits"
  on public.permit_applications for delete to authenticated
  using ((select public.is_active_admin()));

create policy "Users can read their notifications and admins can read all"
  on public.notifications for select to authenticated
  using ((user_id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()));
create policy "Authenticated users can create notifications"
  on public.notifications for insert to authenticated
  with check ((select public.is_active_admin()) or user_id = (select auth.uid()));
create policy "Users can update their notifications and admins can update all"
  on public.notifications for update to authenticated
  using ((user_id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()))
  with check ((user_id = (select auth.uid()) and (select public.is_active_user())) or (select public.is_active_admin()));

create policy "Site content is publicly readable"
  on public.site_contents for select to anon, authenticated
  using (true);
create policy "Admins can insert site content"
  on public.site_contents for insert to authenticated
  with check ((select public.is_active_admin()));
create policy "Admins can update site content"
  on public.site_contents for update to authenticated
  using ((select public.is_active_admin()))
  with check ((select public.is_active_admin()));

create policy "Anyone can submit a contact inquiry"
  on public.contact_inquiries for insert to anon, authenticated
  with check (true);
create policy "Admins can read contact inquiries"
  on public.contact_inquiries for select to authenticated
  using ((select public.is_active_admin()));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('avatars', 'avatars', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/gif']),
  ('conversation-files', 'conversation-files', false, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'audio/webm', 'audio/ogg', 'audio/mp4', 'audio/mpeg', 'audio/wav', 'audio/x-wav'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

create policy "Authenticated users can upload avatars to their own folder"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select public.is_active_user())
  );
create policy "Authenticated users can read avatars"
  on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (select public.is_active_user()));
create policy "Authenticated users can replace their own avatars"
  on storage.objects for update to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select public.is_active_user())
  )
  with check (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select public.is_active_user())
  );
create policy "Authenticated users can delete their own avatars"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'avatars'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (select public.is_active_user())
  );

create policy "Conversation participants can read attachments"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'conversation-files'
    and (
      (select public.is_active_admin())
      or exists (
        select 1
        from public.conversations c
        where c.id::text = (storage.foldername(name))[1]
          and c.user_id = (select auth.uid())
      )
      and (select public.is_active_user())
    )
  );
create policy "Conversation participants can upload attachments"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'conversation-files'
    and (
      (select public.is_active_admin())
      or exists (
        select 1
        from public.conversations c
        where c.id::text = (storage.foldername(name))[1]
          and c.user_id = (select auth.uid())
      )
      and (select public.is_active_user())
    )
  );
create policy "Admins can delete conversation attachments"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'conversation-files'
    and (select public.is_active_admin())
  );

do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages'
    ) then
      alter publication supabase_realtime add table public.messages;
    end if;
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'notifications'
    ) then
      alter publication supabase_realtime add table public.notifications;
    end if;
    if not exists (
      select 1 from pg_publication_tables
      where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'permit_applications'
    ) then
      alter publication supabase_realtime add table public.permit_applications;
    end if;
  end if;
end;
$$;
