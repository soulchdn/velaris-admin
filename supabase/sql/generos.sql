-- Tabla de géneros: la lista corta que el equipo usa para clasificar los títulos.
create table public.generos (
    id bigint generated always as identity primary key,
    nombre text not null unique,
    creado_en timestamptz not null default now()
);
alter table public.generos enable row level security;
grant select,
    insert,
    update on public.generos to authenticated;
    
create policy "El equipo puede ver géneros" on public.generos for
select to authenticated using(true);

create policy "El equipo puede agregar generos" on public.generos for
insert to authenticated with check(true);

create policy "El equipo puede editar generos" on public.generos for
update to authenticated using (true) with check (true);

insert into public.generos (nombre)
values ('Romance'),
    ('Juvenil'),
    ('Infantil'),
    ('Fantasía'),
    ('Ciencia ficción'),
    ('Misterio y suspenso'),
    ('Terror'),
    ('Clásicos'),
    ('Poesía y teatro'),
    ('Autoayuda'),
    ('No ficción'),
    ('Cómics y manga');