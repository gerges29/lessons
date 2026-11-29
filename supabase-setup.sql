-- ============================================================
-- إعداد قاعدة البيانات للموقع
-- الصقه كله في Supabase -> SQL Editor -> اضغط Run
-- ممكن تشغّله أكتر من مرة من غير مشاكل
-- ============================================================

-- 1) الجداول -------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  answer text,
  file_path text,
  file_name text,
  created_at timestamptz not null default now(),
  constraint submissions_has_content
    check (coalesce(length(trim(answer)), 0) > 0 or file_path is not null),
  constraint submissions_answer_len
    check (answer is null or char_length(answer) <= 10000)
);

create index if not exists submissions_user_idx on public.submissions (user_id, created_at desc);

-- 2) إنشاء بروفايل تلقائي لما طالب يسجّل حساب ------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data->>'full_name', 'بدون اسم'), 60));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3) دالة بتقول لو المستخدم الحالي معلم -----------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((select is_admin from public.profiles where id = auth.uid()), false);
$$;

-- 4) الصلاحيات (RLS) -----------------------------------------
-- الطالب يشوف بياناته وواجباته بس. المعلم يشوف الكل.
-- مفيش أي صلاحية تعديل على profiles، فمحدش يقدر يخلّي نفسه معلم.
alter table public.profiles enable row level security;
alter table public.submissions enable row level security;

drop policy if exists "profiles_select" on public.profiles;
create policy "profiles_select" on public.profiles
  for select to authenticated
  using (id = auth.uid() or public.is_admin());

drop policy if exists "submissions_select" on public.submissions;
create policy "submissions_select" on public.submissions
  for select to authenticated
  using (user_id = auth.uid() or public.is_admin());

drop policy if exists "submissions_insert" on public.submissions;
create policy "submissions_insert" on public.submissions
  for insert to authenticated
  with check (user_id = auth.uid());

-- 5) مخزن الملفات (خاص، 20 ميجا للملف) -----------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'homework', 'homework', false, 20971520,
  array[
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
on conflict (id) do update
  set file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types,
      public = false;

drop policy if exists "homework_upload_own_folder" on storage.objects;
create policy "homework_upload_own_folder" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'homework'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "homework_read_own_or_admin" on storage.objects;
create policy "homework_read_own_or_admin" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'homework'
    and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin())
  );

-- ============================================================
-- بعد ما تخلّص: اعمل حسابك من الموقع الأول بالاسم اللي عايزه،
-- وبعدين شغّل السطر ده لوحده (غيّر الاسم لاسمك بالظبط):
--
--   update public.profiles set is_admin = true where full_name = 'اسمك هنا';
--
-- ============================================================
