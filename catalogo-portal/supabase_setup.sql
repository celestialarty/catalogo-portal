-- Execute este SQL no Supabase SQL Editor
-- (vá em SQL Editor no menu lateral do seu projeto)

create table catalog (
  id           serial primary key,
  name         text not null,
  url          text not null,
  download_url text not null,
  view_url     text not null,
  updated_at   timestamptz default now(),
  version      bigint
);

-- Permitir leitura pública e escrita via anon key
alter table catalog enable row level security;

create policy "Leitura pública"
  on catalog for select
  using (true);

create policy "Inserção pública"
  on catalog for insert
  with check (true);

create policy "Deleção pública"
  on catalog for delete
  using (true);
