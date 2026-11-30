create table public.titulos (
    id bigint generated always as identity primary key,
    titulo text not null,
    autor text,
    editorial text,
    isbn text unique,
    idioma text not null default 'es' check (idioma in ('es', 'en', 'pt', 'otro')),
    portada text,
    genero_1_id bigint references public.generos (id),
    genero_2_id bigint references public.generos (id),
    sinopsis text,
    creado_en timestamptz not null default now(),
    check (
        genero_2_id is null
        or genero_1_id is not null
    ),
    check (genero_2_id <> genero_1_id)
);
-- Bloquear la tabla: nadie ve ninguna fila sin una regla que lo permita.
alter table public.titulos enable row level security;
-- Dejar que las personas con sesión iniciada usen la tabla.
grant select,
    insert,
    update on public.titulos to authenticated;
-- Reglas: cualquier persona del equipo con sesión iniciada puede ver, agregar y editar.
create policy "El equipo puede ver títulos" on public.titulos for
select to authenticated using (true);
create policy "El equipo puede agregar títulos" on public.titulos for
insert to authenticated with check (true);
create policy "El equipo puede editar títulos" on public.titulos for
update to authenticated using (true) with check (true);