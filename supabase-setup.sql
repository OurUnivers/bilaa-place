-- RUANG CERITA: DATABASE RIWAYAT PESAN PUBLIK BERSAMA
-- Jalankan seluruh file ini di Supabase > SQL Editor.
-- Pesan yang disimpan dapat dibaca semua pengunjung website.

create table if not exists public.pesan_publik (
  id bigint generated always as identity primary key,
  message text not null check (char_length(trim(message)) >= 1),
  created_at timestamptz not null default now()
);

-- Migrasi batas lama: pesan sekarang tidak dibatasi jumlah karakternya.
alter table public.pesan_publik
  drop constraint if exists pesan_publik_message_check;
alter table public.pesan_publik
  add constraint pesan_publik_message_check check (char_length(trim(message)) >= 1);

create index if not exists pesan_publik_created_at_idx
  on public.pesan_publik (created_at desc);

alter table public.pesan_publik enable row level security;
revoke all on table public.pesan_publik from anon, authenticated;
revoke all on table public.pesan_publik from public;

-- Fungsi simpan: hanya menerima pesan, tidak ada kolom nama pembaca.
create or replace function public.publik_simpan_pesan(p_pesan text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  hasil_id bigint;
begin
  if p_pesan is null or char_length(trim(p_pesan)) < 1 then
    raise exception 'Pesan tidak valid';
  end if;

  insert into public.pesan_publik (message)
  values (trim(p_pesan))
  returning id into hasil_id;

  return hasil_id;
end;
$$;

-- Fungsi baca: semua pengunjung menerima daftar pesan terbaru yang sama.
create or replace function public.publik_ambil_pesan()
returns table(id bigint, message text, created_at timestamptz)
language sql
security definer
set search_path = public
as $$
  select p.id, p.message, p.created_at
  from public.pesan_publik p
  order by p.created_at desc
  limit 100;
$$;

revoke all on function public.publik_simpan_pesan(text) from public;
revoke all on function public.publik_ambil_pesan() from public;
grant execute on function public.publik_simpan_pesan(text) to anon, authenticated;
grant execute on function public.publik_ambil_pesan() to anon, authenticated;
